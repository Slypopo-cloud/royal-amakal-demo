import React, { useState } from 'react';
import { MainLayout } from './components/layout/MainLayout';
import { CreateInvoicePage } from './pages/CreateInvoice/CreateInvoicePage';
import { InvoicePreviewPage } from './pages/InvoicePreview/InvoicePreviewPage';
import { getInitialInvoiceData } from './utils/invoiceValidation';

function App() {
  const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const requestedScreen = urlParams?.get('screen');
  const scenario = urlParams?.get('scenario');

  // Navigation states: 'create' | 'preview'
  // Application opens on 'create' by default
  const [currentScreen, setCurrentScreen] = useState(requestedScreen || 'create');

  // Automatic invoice numbering tracking
  const [invoiceCounter, setInvoiceCounter] = useState(1);

  // Formatted invoice number generator: RA/INV-0001
  const formatInvoiceNo = (count) => `RA/INV-${String(count).padStart(4, '0')}`;

  // Temporary in-memory state for current invoice form
  const [invoiceData, setInvoiceData] = useState(() => {
    if (scenario === 'multi') {
      return {
        customer: {
          buyerName: 'KKG Consultants Ghana Limited',
          address: 'Plot 18, Block B, Commercial Area, Adum, Kumasi\nTel: +233 24 411 2233 | Email: corporate@kkgconsult.com',
          taxId: 'GH-TIN-88990011',
        },
        invoice: {
          invoiceNumber: 'RA/INV-0002',
          invoiceDate: '2026-11-26',
          bookedBy: 'SHRUTI',
          bookingDate: '2026-11-26',
          remarks: 'EXTENDED EAST AFRICA & DUBAI CORPORATE DELEGATION',
        },
        passenger: {
          passengerName: 'K R GANDHI & CORPORATE DELEGATION',
          travelRemarks: 'VIP EXECUTIVE STUDY TOUR & BUSINESS MISSION',
          fromDate: '2026-12-01',
          toDate: '2026-12-22',
        },
        particulars: [
          { id: '1', description: 'International Roundtrip Airfares (Accra – Dubai – Bali – Singapore Business Class)', amount: '18500.00' },
          { id: '2', description: 'VIP Airport Meet, Assist & Fast-Track Protocol Services (Kotoka International Airport)', amount: '1450.00' },
          { id: '3', description: '5-Star Luxury Resort Oceanfront Suites (Nusa Dua, Bali – 7 Nights with Breakfast)', amount: '12800.00' },
          { id: '4', description: 'Full Board Executive Dining & Private Culinary Experience for Delegation', amount: '6400.00' },
          { id: '5', description: 'Ubud Cultural Heritage, Art Villages & Sacred Forest Guided Excursion', amount: '2200.00' },
          { id: '6', description: 'Mount Batur Sunrise Jeep Expedition & Natural Thermal Springs Tour', amount: '2850.00' },
          { id: '7', description: 'Private Luxury Catamaran Charter & Snorkeling Excursion at Nusa Penida Island', amount: '3750.00' },
          { id: '8', description: 'Comprehensive Worldwide Corporate Travel & Emergency Evacuation Insurance', amount: '1950.00' },
          { id: '9', description: 'Dedicated Executive Mercedes Chauffeur & VIP Coach for Entire Itinerary', amount: '4800.00' },
          { id: '10', description: 'Dubai Marina Luxury Stopover Hotel Accommodation (3 Nights with Club Lounge Access)', amount: '5900.00' },
          { id: '11', description: 'Exclusive Desert Conservation Safari & Private Bedouin VIP Gala Dinner', amount: '3100.00' },
          { id: '12', description: 'Private Yacht Cruise & Cocktails along Dubai Coastline & Palm Jumeirah', amount: '7500.00' },
          { id: '13', description: 'State-of-the-Art Conference Facility Rental & Audio-Visual Simultaneous Interpretation', amount: '6200.00' },
          { id: '14', description: 'International Protocol Officers, Translation Services & Official Coordination', amount: '2400.00' },
        ],
        discount: { type: 'percentage', value: '5' }
      };
    } else if (scenario === 'item1') {
      return {
        customer: {
          buyerName: 'Dr. Kwame Ansah',
          address: 'Ridge Residential Area, Kumasi, Ghana',
          taxId: 'GH-TIN-11223344',
        },
        invoice: {
          invoiceNumber: 'RA/INV-0003',
          invoiceDate: '2026-11-26',
          bookedBy: 'SHRUTI',
          bookingDate: '2026-11-26',
          remarks: 'LONDON MEDICAL CONFERENCE',
        },
        passenger: {
          passengerName: 'DR. KWAME ANSAH',
          travelRemarks: 'ACCRA - LONDON HEATHROW RETURN FLIGHT',
          fromDate: '2026-12-05',
          toDate: '2026-12-18',
        },
        particulars: [
          { id: '1', description: 'British Airways International Roundtrip Airfare (Accra - London Heathrow)', amount: '6800.00' }
        ],
        discount: { type: 'fixed', value: '' }
      };
    } else if (scenario === 'item5') {
      return {
        customer: {
          buyerName: 'Adom Enterprise Ghana Ltd',
          address: 'Plot 4, Industrial Area, Adum, Kumasi',
          taxId: 'GH-TIN-55667788',
        },
        invoice: {
          invoiceNumber: 'RA/INV-0004',
          invoiceDate: '2026-11-26',
          bookedBy: 'SHRUTI',
          bookingDate: '2026-11-26',
          remarks: 'DUBAI TRADE MISSION & LEISURE',
        },
        passenger: {
          passengerName: 'MR. KOFI ADOM & ASSOCIATE',
          travelRemarks: '5-ITEM CORPORATE PACKAGE',
          fromDate: '2026-12-10',
          toDate: '2026-12-17',
        },
        particulars: [
          { id: '1', description: 'Emirates Airline Economy Return Tickets (Accra – Dubai)', amount: '5200.00' },
          { id: '2', description: '4-Star Premium Hotel Accommodation (Dubai Downtown – 6 Nights)', amount: '3100.00' },
          { id: '3', description: 'Desert Safari Excursion with VIP Dune Bashing & BBQ Dinner', amount: '850.00' },
          { id: '4', description: 'Dubai City Architectural Tour with At The Top Burj Khalifa Tickets', amount: '650.00' },
          { id: '5', description: 'Comprehensive International Travel Insurance and Airport Protocol', amount: '450.00' },
        ],
        discount: { type: 'fixed', value: '250.00' }
      };
    } else if (scenario === 'short' || scenario === 'item2') {
      return {
        customer: {
          buyerName: 'KKG Consultants Ghana Limited',
          address: 'Plot 18, Block B, Commercial Area, Adum, Kumasi',
          taxId: 'GH-TIN-88990011',
        },
        invoice: {
          invoiceNumber: 'RA/INV-0001',
          invoiceDate: '2026-11-26',
          bookedBy: 'SHRUTI',
          bookingDate: '2026-11-26',
          remarks: 'BALI HOLIDAY PACKAGE',
        },
        passenger: {
          passengerName: 'K R GANDHI',
          travelRemarks: 'ALL INCLUSIVE BALI TOUR PACKAGE',
          fromDate: '2026-12-01',
          toDate: '2026-12-15',
        },
        particulars: [
          { id: '1', description: 'Package Tour (All Inclusive)', amount: '1500.00' },
          { id: '2', description: 'Hotel Accommodation & Airport Transfers', amount: '800.00' }
        ],
        discount: { type: 'fixed', value: '100.00' }
      };
    }
    return getInitialInvoiceData(formatInvoiceNo(1));
  });

  const handleNavigate = (screen) => {
    setCurrentScreen(screen);
  };

  // Customer info changes
  const handleCustomerChange = (field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      customer: {
        ...prev.customer,
        [field]: value,
      },
    }));
  };

  // Invoice & booking info changes
  const handleInvoiceChange = (field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      invoice: {
        ...prev.invoice,
        [field]: value,
      },
    }));
  };

  // Passenger details changes
  const handlePassengerChange = (field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      passenger: {
        ...prev.passenger,
        [field]: value,
      },
    }));
  };

  // Particulars handlers
  const handleAddParticular = () => {
    setInvoiceData((prev) => ({
      ...prev,
      particulars: [
        ...prev.particulars,
        {
          id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
          description: '',
          amount: '',
        },
      ],
    }));
  };

  const handleRemoveParticular = (index) => {
    setInvoiceData((prev) => {
      if (prev.particulars.length <= 1) return prev;
      const updated = prev.particulars.filter((_, i) => i !== index);
      return {
        ...prev,
        particulars: updated,
      };
    });
  };

  const handleChangeParticular = (index, field, value) => {
    setInvoiceData((prev) => {
      const updated = [...prev.particulars];
      updated[index] = {
        ...updated[index],
        [field]: value,
      };
      return {
        ...prev,
        particulars: updated,
      };
    });
  };

  // Discount changes
  const handleChangeDiscount = (field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      discount: {
        ...prev.discount,
        [field]: value,
      },
    }));
  };

  // Clear form resets form data and advances or maintains invoice numbering
  const handleClearForm = () => {
    setInvoiceData(getInitialInvoiceData(formatInvoiceNo(invoiceCounter)));
  };

  return (
    <MainLayout currentScreen={currentScreen} onNavigate={handleNavigate}>
      {currentScreen === 'create' && (
        <CreateInvoicePage
          invoiceData={invoiceData}
          onChangeCustomer={handleCustomerChange}
          onChangeInvoice={handleInvoiceChange}
          onChangePassenger={handlePassengerChange}
          onAddParticular={handleAddParticular}
          onRemoveParticular={handleRemoveParticular}
          onChangeParticular={handleChangeParticular}
          onChangeDiscount={handleChangeDiscount}
          onClearForm={handleClearForm}
          onPreview={() => setCurrentScreen('preview')}
        />
      )}
      {currentScreen === 'preview' && (
        <InvoicePreviewPage
          invoiceData={invoiceData}
          onBack={() => setCurrentScreen('create')}
        />
      )}
    </MainLayout>
  );
}

export default App;
