import { useState, useEffect, useCallback } from 'react';
import {
  getCompanySettings,
  saveCompanySettings,
  getDefaultCompanySettings
} from '../services/companySettingsService';

export const useCompanySettings = () => {
  const [settings, setSettings] = useState(getDefaultCompanySettings());
  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState(null); // 'idle' | 'saving' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  // Initial load from IndexedDB
  useEffect(() => {
    let isMounted = true;
    getCompanySettings()
      .then((loaded) => {
        if (isMounted) {
          setSettings(loaded);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          console.error("Failed to load company settings:", err);
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Save settings handler
  const saveSettings = useCallback(async (newSettings) => {
    setSaveStatus('saving');
    setErrorMessage('');
    try {
      const saved = await saveCompanySettings(newSettings);
      setSettings(saved);
      setSaveStatus('success');
      setTimeout(() => {
        setSaveStatus(null);
      }, 3500);
      return { success: true, data: saved };
    } catch (err) {
      console.error("Save error:", err);
      setSaveStatus('error');
      setErrorMessage(err.message || 'Failed to save settings.');
      return { success: false, error: err };
    }
  }, []);

  return {
    settings,
    setSettings,
    saveSettings,
    isLoading,
    saveStatus,
    errorMessage,
  };
};
