import React, { useRef, useState } from 'react';
import { Header } from '../../components/layout/Header';
import { DemonstrationNotice } from '../../components/layout/DemonstrationNotice';
import { Button } from '../../components/common/Button';
import officialLogo from '../../assets/logo.png';
import { OFFICIAL_COMPANY_INFO } from '../../config/companyDefaults';
import { generateInvoicePDF } from '../../services/pdfService';
import { calculatePassengerTotal, formatCurrency } from '../../utils/financialCalculator';
import { ArrowLeft, Download, FileText, Loader2, Printer } from 'lucide-react';

export const InvoicePreviewPage = ({ invoiceData, onBack }) => {
  const { customer, invoice, passengers } = invoiceData;
  const invoiceDocRef = useRef(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const handleDownloadPDF = async () => {
    if (!invoiceDocRef.current) return;
    setIsGeneratingPDF(true);
    try {
      const filename = `${invoice.invoiceNumber ? invoice.invoiceNumber.replace(/[^a-zA-Z0-9_-]/g, '_') : 'Royal_Amakal_Invoice'}.pdf`;
      await generateInvoicePDF(invoiceDocRef.current, filename);
    } catch (err) {
      alert('Failed to generate PDF. Please try again or use the Print button.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  React.useEffect(() => {
    window.__handleDownloadPDF = handleDownloadPDF;
  }, [handleDownloadPDF]);

  const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isPrintMode = urlParams?.get('mode') === 'print';
  const isMultiPage = passengers.length > 20;
  const passengerTotal = calculatePassengerTotal(passengers);

  return (
    <div>
      {!isPrintMode && (
        <div className="no-print">
          <Header
            title="Invoice Preview"
            subtitle="A4 invoice preview with PDF download and printing."
            icon={FileText}
            actions={
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" icon={ArrowLeft} onClick={onBack}>
                  Back to Form
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  icon={isGeneratingPDF ? Loader2 : Download}
                  disabled={isGeneratingPDF}
                  onClick={handleDownloadPDF}
                >
                  {isGeneratingPDF ? 'Generating PDF...' : 'Download PDF'}
                </Button>
                <Button variant="outline" size="sm" icon={Printer} onClick={() => window.print()}>
                  Print
                </Button>
              </div>
            }
          />
        </div>
      )}

      {!isPrintMode && <DemonstrationNotice />}

      <div className={`invoice-preview-stage ${isPrintMode ? 'p-0 bg-white' : 'p-2 sm:p-6 md:p-8 bg-slate-300'} flex justify-center min-h-screen`}>
        <div
          ref={invoiceDocRef}
          className={`a4-document-container ${isMultiPage ? 'multi-page' : 'single-page'} ${isPrintMode ? 'border border-slate-300' : 'shadow-2xl'} p-8 sm:p-10 text-slate-900 font-sans leading-tight text-[11px]`}
        >
          <div className="flex flex-col flex-grow">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-black">
              <div className="w-24 shrink-0 flex items-center justify-start">
                <img
                  src={officialLogo}
                  alt="Royal Amakal Travel and Tour"
                  className="h-20 w-20 object-contain rounded-md"
                />
              </div>
              <div className="flex-grow text-center px-2">
                <h1 className="text-2xl font-black text-slate-900 tracking-normal uppercase">
                  {OFFICIAL_COMPANY_INFO.name}
                </h1>
                <p className="text-[11px] text-slate-700 font-medium mt-1">
                  {OFFICIAL_COMPANY_INFO.address}
                </p>
                <p className="text-[11px] text-slate-700 font-medium mt-0.5">
                  Tel: {OFFICIAL_COMPANY_INFO.phones.join(' / ')} &nbsp; | &nbsp; Email: {OFFICIAL_COMPANY_INFO.email}
                </p>
                <p className="text-[10px] text-forest font-semibold italic mt-1">
                  "{OFFICIAL_COMPANY_INFO.tagline}"
                </p>
              </div>
              <div className="w-24 shrink-0 text-right">
                <span className="text-xl font-black tracking-wide text-slate-900">INVOICE</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pb-3 mb-3 border-b border-black text-[11px]">
              <div className="space-y-0.5 pr-2">
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">Buyer</p>
                <p className="font-extrabold text-slate-900 text-xs">{customer.buyerName || '—'}</p>
                <p className="text-slate-800 whitespace-pre-line leading-relaxed">{customer.address || '—'}</p>
                <p className="text-slate-800 pt-1 break-words">
                  <span className="font-bold">Email:</span> {customer.email || '—'}
                </p>
              </div>

              <div className="space-y-1 text-left sm:pl-8">
                <div className="grid grid-cols-12">
                  <span className="col-span-5 font-bold text-slate-800">Invoice No.</span>
                  <span className="col-span-7 font-black font-mono text-slate-950">: {invoice.invoiceNumber || '—'}</span>
                </div>
                <div className="grid grid-cols-12">
                  <span className="col-span-5 font-bold text-slate-800">Invoice Date</span>
                  <span className="col-span-7 font-medium text-slate-900">: {invoice.invoiceDate || '—'}</span>
                </div>
                <div className="grid grid-cols-12">
                  <span className="col-span-5 font-bold text-slate-800">Booked By</span>
                  <span className="col-span-7 font-medium text-slate-900">: {invoice.bookedBy || '—'}</span>
                </div>
              </div>
            </div>

            <div className="table-container flex flex-1 min-h-0 flex-col border border-black mb-3">
              <table className="passenger-table w-full flex-1 border-collapse text-[11px]">
                <thead>
                  <tr className="border-b border-black bg-slate-100 text-slate-900 font-bold text-[10px]">
                    <th className="border-r border-black p-2 text-left w-[19%]">Passenger's Name</th>
                    <th className="border-r border-black p-2 text-left w-[22%]">Travel Destination</th>
                    <th className="border-r border-black p-2 text-left w-[15%]">Airline</th>
                    <th className="border-r border-black p-2 text-center w-[14%]">From Date</th>
                    <th className="border-r border-black p-2 text-center w-[14%]">To Date</th>
                    <th className="p-2 text-right w-[16%]">Amount (GHS)</th>
                  </tr>
                </thead>
                <tbody className="passenger-table-body">
                  {passengers.map((passenger, index) => (
                    <tr key={passenger.id || index} className="passenger-row border-b border-black/10 align-top">
                      <td className="border-r border-black p-2 font-bold text-slate-900 break-words">
                        {passenger.passengerName}
                      </td>
                      <td className="border-r border-black p-2 font-medium text-slate-900 leading-snug break-words">
                        {passenger.destination}
                      </td>
                      <td className="border-r border-black p-2 font-medium text-slate-900 leading-snug break-words">
                        {passenger.airline || '—'}
                      </td>
                      <td className="border-r border-black p-2 text-center font-mono text-[10px] text-slate-800">
                        {passenger.fromDate}
                      </td>
                      <td className="border-r border-black p-2 text-center font-mono text-[10px] text-slate-800">
                        {passenger.toDate}
                      </td>
                      <td className="p-2 text-right font-mono text-slate-900">
                        {formatCurrency(passenger.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-black bg-slate-50 font-black text-slate-900">
                    <td colSpan="5" className="border-r border-black p-2 text-right uppercase tracking-wider">
                      Total
                    </td>
                    <td className="p-2 text-right font-mono">
                      GHS {formatCurrency(passengerTotal)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="invoice-bottom-block keep-together mt-auto pt-2">
            <div className="border border-black p-3.5 mb-3 bg-white">
              <div className="grid grid-cols-2 gap-8 items-end">
                <div className="text-[11px] space-y-1">
                  <p className="font-extrabold text-slate-900 text-xs border-b border-slate-300 pb-1 mb-1.5 uppercase tracking-wider">
                    Bank Details
                  </p>
                  <div className="grid grid-cols-12 text-[10px] leading-tight">
                    <span className="col-span-5 font-bold text-slate-700">Bank Name</span>
                    <span className="col-span-7 font-black text-slate-900">: {OFFICIAL_COMPANY_INFO.bankDetails.bankName}</span>
                  </div>
                  <div className="grid grid-cols-12 text-[10px] leading-tight">
                    <span className="col-span-5 font-bold text-slate-700">Account Name</span>
                    <span className="col-span-7 font-black text-slate-900">: {OFFICIAL_COMPANY_INFO.bankDetails.accountName}</span>
                  </div>
                  <div className="grid grid-cols-12 text-[10px] leading-tight">
                    <span className="col-span-5 font-bold text-slate-700">Account No.</span>
                    <span className="col-span-7 font-black font-mono text-slate-900">: {OFFICIAL_COMPANY_INFO.bankDetails.accountNumber}</span>
                  </div>
                  <div className="grid grid-cols-12 text-[10px] leading-tight">
                    <span className="col-span-5 font-bold text-slate-700">Branch</span>
                    <span className="col-span-7 font-black text-slate-900">: {OFFICIAL_COMPANY_INFO.bankDetails.branch}</span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="font-bold text-slate-900 text-xs mb-14">
                    For {OFFICIAL_COMPANY_INFO.name}
                  </p>
                  <div className="w-56 max-w-full mx-auto border-t border-black pt-1.5 text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                    Authorised Signatory
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center text-[9px] text-slate-400">
              This is a computer generated invoice issued by {OFFICIAL_COMPANY_INFO.name}.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
