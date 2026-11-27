import React, { useState } from 'react';
import { MainLayout } from './components/layout/MainLayout';
import { CreateInvoicePage } from './pages/CreateInvoice/CreateInvoicePage';
import { InvoicePreviewPage } from './pages/InvoicePreview/InvoicePreviewPage';
import { createPassengerId, getInitialInvoiceData } from './utils/invoiceValidation';

const getScenarioInvoice = (scenario, invoiceNumber) => {
  const invoiceData = getInitialInvoiceData(invoiceNumber);
  const commonCustomer = {
    buyerName: 'KKG Consultants Ghana Limited',
    address: 'Plot 18, Block B, Commercial Area, Adum, Kumasi',
    email: 'corporate@kkgconsult.com',
  };
  const commonBooking = {
    bookedBy: 'SHRUTI',
  };

  if (scenario === 'multi') {
    const sharedTravel = {
      destination: 'Bali, Indonesia',
      fromDate: '2026-12-01',
      toDate: '2026-12-22',
    };
    return {
      ...invoiceData,
      customer: commonCustomer,
      invoice: {
        ...invoiceData.invoice,
        invoiceNumber: 'RA/INV-0002',
        invoiceDate: '2026-11-26',
        ...commonBooking,
      },
      sharedTravel,
      passengers: Array.from({ length: 18 }, (_, index) => ({
        id: `sample-passenger-${index + 1}`,
        passengerName: index === 0 ? 'K R GANDHI' : `DELEGATE ${String(index + 1).padStart(2, '0')}`,
        airline: index % 2 === 0 ? 'Emirates' : 'Qatar Airways',
        amount: (1200 + index * 75).toFixed(2),
        ...sharedTravel,
      })),
    };
  }

  const scenarioPassengers = {
    item1: [{
      passengerName: 'DR. KWAME ANSAH',
      destination: 'London, United Kingdom',
      fromDate: '2026-12-05',
      toDate: '2026-12-18',
      amount: '6800.00',
      airline: 'British Airways',
    }],
    item5: [
      { passengerName: 'MR. KOFI ADOM', destination: 'Dubai, United Arab Emirates', airline: 'Emirates', fromDate: '2026-12-10', toDate: '2026-12-17', amount: '5200.00' },
      { passengerName: 'ASSOCIATE 1', destination: 'Dubai, United Arab Emirates', airline: 'Qatar Airways', fromDate: '2026-12-10', toDate: '2026-12-17', amount: '3100.00' },
      { passengerName: 'ASSOCIATE 2', destination: 'Abu Dhabi, United Arab Emirates', airline: '', fromDate: '2026-12-11', toDate: '2026-12-17', amount: '850.00' },
      { passengerName: 'ASSOCIATE 3', destination: 'Dubai, United Arab Emirates', airline: 'Emirates', fromDate: '2026-12-10', toDate: '2026-12-17', amount: '650.00' },
      { passengerName: 'ASSOCIATE 4', destination: 'Dubai, United Arab Emirates', airline: 'Qatar Airways', fromDate: '2026-12-10', toDate: '2026-12-17', amount: '450.00' },
    ],
    short: [{
      passengerName: 'K R GANDHI',
      destination: 'Bali, Indonesia',
      fromDate: '2026-12-01',
      toDate: '2026-12-15',
      amount: '2300.00',
      airline: 'Emirates',
    }],
    item2: [{
      passengerName: 'K R GANDHI',
      destination: 'Bali, Indonesia',
      fromDate: '2026-12-01',
      toDate: '2026-12-15',
      amount: '2300.00',
      airline: '',
    }],
  };
  const passenger = scenarioPassengers[scenario]?.[0];
  if (!passenger) return invoiceData;

  const invoiceNumbers = { item1: 'RA/INV-0003', item5: 'RA/INV-0004' };
  const passengers = scenarioPassengers[scenario].map((item) => ({
    id: createPassengerId(),
    ...item,
  }));

  return {
    ...invoiceData,
    customer: {
      ...commonCustomer,
      buyerName: scenario === 'item1' ? 'Dr. Kwame Ansah' : scenario === 'item5' ? 'Adom Enterprise Ghana Ltd' : commonCustomer.buyerName,
      address: scenario === 'item1'
        ? 'Ridge Residential Area, Kumasi, Ghana'
        : scenario === 'item5'
          ? 'Plot 4, Industrial Area, Adum, Kumasi'
          : commonCustomer.address,
    },
    invoice: {
      ...invoiceData.invoice,
      invoiceNumber: invoiceNumbers[scenario] || invoiceNumber,
      invoiceDate: '2026-11-26',
      ...commonBooking,
    },
    sharedTravel: {
      destination: passenger.destination,
      fromDate: passenger.fromDate,
      toDate: passenger.toDate,
    },
    passengers,
  };
};

function App() {
  const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const requestedScreen = urlParams?.get('screen');
  const scenario = urlParams?.get('scenario');
  const [currentScreen, setCurrentScreen] = useState(requestedScreen || 'create');
  const [invoiceCounter] = useState(1);
  const formatInvoiceNo = (count) => `RA/INV-${String(count).padStart(4, '0')}`;
  const [invoiceData, setInvoiceData] = useState(() => (
    scenario
      ? getScenarioInvoice(scenario, formatInvoiceNo(invoiceCounter))
      : getInitialInvoiceData(formatInvoiceNo(invoiceCounter))
  ));

  const handleCustomerChange = (field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      customer: { ...prev.customer, [field]: value },
    }));
  };

  const handleInvoiceChange = (field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      invoice: { ...prev.invoice, [field]: value },
    }));
  };

  const handlePassengerChange = (index, field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      passengers: prev.passengers.map((passenger, passengerIndex) => (
        passengerIndex === index ? { ...passenger, [field]: value } : passenger
      )),
    }));
  };

  const handleSharedTravelChange = (field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      sharedTravel: { ...prev.sharedTravel, [field]: value },
    }));
  };

  const handleApplySharedTravel = () => {
    setInvoiceData((prev) => ({
      ...prev,
      passengers: prev.passengers.map((passenger) => ({
        ...passenger,
        ...prev.sharedTravel,
      })),
    }));
  };

  const handleAddPassenger = () => {
    setInvoiceData((prev) => ({
      ...prev,
      passengers: [
        ...prev.passengers,
        { id: createPassengerId(), passengerName: '', airline: '', amount: '', ...prev.sharedTravel },
      ],
    }));
  };

  const handleRemovePassenger = (index) => {
    setInvoiceData((prev) => ({
      ...prev,
      passengers: prev.passengers.filter((_, passengerIndex) => passengerIndex !== index),
    }));
  };

  const handleClearForm = () => {
    setInvoiceData(getInitialInvoiceData(formatInvoiceNo(invoiceCounter)));
  };

  return (
    <MainLayout currentScreen={currentScreen} onNavigate={setCurrentScreen}>
      {currentScreen === 'create' && (
        <CreateInvoicePage
          invoiceData={invoiceData}
          onChangeCustomer={handleCustomerChange}
          onChangeInvoice={handleInvoiceChange}
          onChangePassenger={handlePassengerChange}
          onChangeSharedTravel={handleSharedTravelChange}
          onApplySharedTravel={handleApplySharedTravel}
          onAddPassenger={handleAddPassenger}
          onRemovePassenger={handleRemovePassenger}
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
