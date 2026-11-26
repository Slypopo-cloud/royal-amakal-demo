import { COMPANY_DEFAULTS, OFFICIAL_COMPANY_INFO } from '../config/companyDefaults';

const DB_NAME = 'RoyalAmakalDB';
const DB_VERSION = 1;
const STORE_NAME = 'company_settings';
const SETTINGS_KEY = 'current_settings';

/**
 * Normalizes initial company settings with official hardcoded details
 * and configurable settings for bank details, terms, and taxes.
 */
export const getDefaultCompanySettings = () => {
  return {
    ...OFFICIAL_COMPANY_INFO,
    bankDetails: {
      bankName: "",
      accountName: "",
      accountNumber: "",
      branch: "",
      additionalInfo: "",
    },
    terms: [], // Strictly empty by default
    taxes: [], // Strictly empty by default
    updatedAt: new Date().toISOString(),
  };
};

/**
 * Open or upgrade the IndexedDB database
 */
const openDB = () => {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error("IndexedDB is not supported in this browser."));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = (event) => {
      resolve(event.target.result);
    };

    request.onerror = (event) => {
      reject(event.target.error || new Error("Failed to open IndexedDB"));
    };
  });
};

/**
 * List of known previously seeded dummy terms to safely migrate out
 */
const SEEDED_DUMMY_TERMS = [
  "Payment terms and conditions (to be confirmed by Royal Amakal Travel and Tour).",
  "All payments subject to official company receipt.",
  "All Amount in GHS Only.",
  "Payment is to be made directly to the office.",
  "Cheques should be drawn in favour of Royal Amakal Travel and Tour.",
  "Receipts : Official receipts duly signed will be considered valid.",
  "Subject to Ghana jurisdiction only."
];

const isSeededDummyTax = (tax) => {
  if (!tax || typeof tax !== 'object') return false;
  const dummyNames = ['VAT', 'NHIL', 'GETFund', 'VAT (Provisional)'];
  const isDefaultDummyName = dummyNames.includes(tax.name);
  const isUnconfigured = (tax.rate === '' || tax.rate === undefined || tax.rate === null) && !tax.active;
  return isDefaultDummyName && isUnconfigured;
};

/**
 * Ensures official company details remain fixed while preserving user's bank details,
 * terms, and tax configurations.
 */
function sanitizeSettings(saved) {
  let cleanedTerms = Array.isArray(saved.terms) ? saved.terms : [];
  let cleanedTaxes = Array.isArray(saved.taxes) ? saved.taxes : [];

  cleanedTerms = cleanedTerms.filter((term) => {
    const text = typeof term === 'string' ? term : term.text;
    return text && !SEEDED_DUMMY_TERMS.includes(text.trim());
  });

  cleanedTaxes = cleanedTaxes.filter((tax) => {
    return !isSeededDummyTax(tax);
  });

  return {
    ...OFFICIAL_COMPANY_INFO, // Hardcoded, non-editable official company details
    bankDetails: {
      bankName: saved.bankDetails?.bankName || "",
      accountName: saved.bankDetails?.accountName || "",
      accountNumber: saved.bankDetails?.accountNumber || "",
      branch: saved.bankDetails?.branch || "",
      additionalInfo: saved.bankDetails?.additionalInfo || "",
    },
    terms: cleanedTerms.map((t, idx) => (typeof t === 'string' ? { id: `term-${idx + 1}`, text: t } : t)),
    taxes: cleanedTaxes,
    updatedAt: saved.updatedAt || new Date().toISOString(),
  };
}

/**
 * Loads company settings from IndexedDB.
 */
export const getCompanySettings = async () => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(SETTINGS_KEY);

      request.onsuccess = (event) => {
        const result = event.target.result;
        if (result) {
          const sanitized = sanitizeSettings(result);
          resolve(sanitized);
        } else {
          const defaults = getDefaultCompanySettings();
          saveCompanySettings(defaults)
            .then(() => resolve(defaults))
            .catch(() => resolve(defaults));
        }
      };

      request.onerror = (event) => {
        console.error("Error reading from IndexedDB, falling back to defaults:", event.target.error);
        resolve(getDefaultCompanySettings());
      };
    });
  } catch (error) {
    console.error("IndexedDB open error:", error);
    return getDefaultCompanySettings();
  }
};

/**
 * Saves company settings to IndexedDB
 */
export const saveCompanySettings = async (settings) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const toSave = {
      ...OFFICIAL_COMPANY_INFO, // Enforce fixed official branding
      bankDetails: settings.bankDetails || {},
      terms: settings.terms || [],
      taxes: settings.taxes || [],
      updatedAt: new Date().toISOString(),
    };

    const request = store.put(toSave, SETTINGS_KEY);

    request.onsuccess = () => {
      resolve(toSave);
    };

    request.onerror = (event) => {
      reject(event.target.error || new Error("Failed to save settings to IndexedDB"));
    };
  });
};
