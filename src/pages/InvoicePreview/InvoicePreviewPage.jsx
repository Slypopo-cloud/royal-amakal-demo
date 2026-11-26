import React, { useRef, useState } from 'react';
import { Header } from '../../components/layout/Header';
import { DemonstrationNotice } from '../../components/layout/DemonstrationNotice';
import { Button } from '../../components/common/Button';
import officialLogo from '../../assets/logo.png';
import { OFFICIAL_COMPANY_INFO } from '../../config/companyDefaults';
import { calculateInvoiceFinancials, formatCurrency } from '../../utils/financialCalculator';
import { amountToWords } from '../../utils/amountInWords';
import { generateInvoicePDF } from '../../services/pdfService';
import { ArrowLeft, Download, Printer, FileText, Loader2 } from 'lucide-react';

export const InvoicePreviewPage = ({ invoiceData, onBack }) => {
  const { customer, invoice, passenger, particulars, discount } = invoiceData;
  const invoiceDocRef = useRef(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  // Run financial calculation engine
  const financials = calculateInvoiceFinancials({
    particulars,
    discount,
  });

  const grandTotalWords = amountToWords(financials.grandTotal);

  // Trigger PDF download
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

  // Determine if single page or multi-page based on particulars count
  const isMultiPage = particulars.length > 5;

  const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isPrintMode = urlParams?.get('mode') === 'print';
  const pageParam = parseInt(urlParams?.get('page') || '1', 10);

  return (
    <div>
      {/* Interactive Screen Header (Hidden during Print or Print Mode) */}
      {!isPrintMode && (
        <div className="no-print">
          <Header
            title="Invoice Preview"
            subtitle="Full A4 page layout with reliable PDF download and high-resolution printing."
            icon={FileText}
            actions={
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  icon={ArrowLeft}
                  onClick={onBack}
                >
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
                <Button
                  variant="outline"
                  size="sm"
                  icon={Printer}
                  onClick={() => window.print()}
                >
                  Print
                </Button>
              </div>
            }
          />
        </div>
      )}

      {!isPrintMode && <DemonstrationNotice />}

      {/* Outer Preview Stage */}
      <div className={`invoice-preview-stage ${isPrintMode ? 'p-0 bg-white' : 'p-2 sm:p-6 md:p-8 bg-slate-300'} flex justify-center min-h-screen`}>
        {/* A4 Container (Target for PDF Generation and Print) */}
        <div
          ref={invoiceDocRef}
          className={`a4-document-container ${isMultiPage ? 'multi-page' : 'single-page'} ${isPrintMode ? 'border border-slate-300' : 'shadow-2xl'} p-8 sm:p-10 text-slate-900 font-sans leading-tight text-[11px]`}
        >
          {/* TOP SECTION GROUP: Header, Buyer Info, & Particulars Table */}
          <div className="flex flex-col flex-grow">

            {/* =========================================================================
                1. COMPANY HEADER / PAGE 2 CONTINUATION HEADER
               ========================================================================= */}
            {isPrintMode && isMultiPage && pageParam === 2 ? (
              /* PAGE 2 REPEATED HEADER */
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-black">
                <div className="w-16 shrink-0 flex items-center justify-start">
                  <img
                    src={officialLogo}
                    alt="Royal Amakal Travel and Tour"
                    className="h-12 w-12 object-contain rounded"
                  />
                </div>
                <div className="flex-grow text-center px-2">
                  <h1 className="text-lg font-black text-slate-900 tracking-normal uppercase">
                    {OFFICIAL_COMPANY_INFO.name}
                  </h1>
                  <p className="text-[10px] font-bold text-forest tracking-wider uppercase mt-0.5">
                    INVOICE CONTINUATION &nbsp;—&nbsp; PAGE 2 OF 2
                  </p>
                  <p className="text-[10px] text-slate-700 font-mono mt-0.5">
                    Invoice No: {invoice.invoiceNumber || '—'} &nbsp; | &nbsp; Date: {invoice.invoiceDate || '—'}
                  </p>
                </div>
                <div className="w-16 shrink-0" aria-hidden="true" />
              </div>
            ) : (
              /* STANDARD FULL CORPORATE HEADER (PAGE 1 & CONTINUOUS VIEW) */
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-black">
                {/* Top-Left Company Logo */}
                <div className="w-24 shrink-0 flex items-center justify-start">
                  <img
                    src={officialLogo}
                    alt="Royal Amakal Travel and Tour"
                    className="h-20 w-20 object-contain rounded-md"
                  />
                </div>

                {/* Centred Prominent Corporate Header */}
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

                {/* Right Balancer to guarantee exact mathematical page centering */}
                <div className="w-24 shrink-0" aria-hidden="true" />
              </div>
            )}

            {/* =========================================================================
                2. BUYER & INVOICE DETAILS (Rendered on Page 1 / Full View)
               ========================================================================= */}
            {(!isPrintMode || pageParam === 1 || !isMultiPage) && (
              <div className="grid grid-cols-2 gap-4 pb-3 mb-3 border-b border-black text-[11px]">
                {/* LEFT: Buyer Details */}
                <div className="space-y-0.5 pr-2">
                  <p className="text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                    Buyer
                  </p>
                  <p className="font-extrabold text-slate-900 text-xs">
                    {customer.buyerName || '—'}
                  </p>
                  <p className="text-slate-800 whitespace-pre-line leading-relaxed">
                    {customer.address || '—'}
                  </p>
                  {customer.taxId && (
                    <p className="text-slate-800 pt-1">
                      <span className="font-bold">TIN / Tax ID:</span> {customer.taxId}
                    </p>
                  )}
                </div>

                {/* RIGHT: Invoice Meta Grid */}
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
                  <div className="grid grid-cols-12">
                    <span className="col-span-5 font-bold text-slate-800">Booking Date</span>
                    <span className="col-span-7 font-medium text-slate-900">: {invoice.bookingDate || '—'}</span>
                  </div>
                  <div className="grid grid-cols-12">
                    <span className="col-span-5 font-bold text-slate-800">Remarks</span>
                    <span className="col-span-7 font-extrabold text-slate-900 uppercase">: {invoice.remarks || '—'}</span>
                  </div>
                </div>
              </div>
            )}

            {/* =========================================================================
                3. SIX-COLUMN PARTICULARS TABLE (Grouped in single reference style row)
                   With dynamic height flex expansion for full-page A4 filling on short invoices
               ========================================================================= */}
            <div className="table-container border border-black mb-3 flex-grow flex flex-col justify-between">
              <table className="w-full border-collapse text-[11px] h-full flex-grow">
                <thead>
                  <tr className="border-b border-black bg-slate-100 text-slate-900 font-bold text-[10px]">
                    <th className="border-r border-black p-2 text-left w-[20%]">Passenger's Name</th>
                    <th className="border-r border-black p-2 text-left w-[22%]">Remarks</th>
                    <th className="border-r border-black p-2 text-left w-[26%]">Particulars</th>
                    <th className="border-r border-black p-2 text-center w-[11%]">From Date</th>
                    <th className="border-r border-black p-2 text-center w-[11%]">To Date</th>
                    <th className="p-2 text-right w-[10%]">Amount (GHS)</th>
                  </tr>
                </thead>
                <tbody>
                  {(isPrintMode && isMultiPage ? (pageParam === 1 ? particulars.slice(0, 9) : particulars.slice(9)) : particulars).map((item, idx) => (
                    <tr
                      key={item.id || idx}
                      className={`align-top ${idx < (isPrintMode && isMultiPage ? (pageParam === 1 ? 8 : particulars.length - 10) : particulars.length - 1) ? 'border-b border-black/10' : ''}`}
                    >
                      {/* Passenger Name - rendered on first row of page */}
                      <td className="border-r border-black p-2 font-bold text-slate-900">
                        {idx === 0 ? (passenger.passengerName || '—') : ''}
                      </td>

                      {/* Travel Remarks - rendered on first row of page */}
                      <td className="border-r border-black p-2 font-semibold text-slate-800 uppercase text-[10px]">
                        {idx === 0 ? (passenger.travelRemarks || invoice.remarks || '—') : ''}
                      </td>

                      {/* Particular Description */}
                      <td className="border-r border-black p-2 font-medium text-slate-900 leading-snug">
                        {item.description || 'Service Particular'}
                      </td>

                      {/* From Date - rendered on first row of page */}
                      <td className="border-r border-black p-2 text-center font-mono text-[10px] text-slate-800">
                        {idx === 0 ? (passenger.fromDate || '—') : ''}
                      </td>

                      {/* To Date - rendered on first row of page */}
                      <td className="border-r border-black p-2 text-center font-mono text-[10px] text-slate-800">
                        {idx === 0 ? (passenger.toDate || '—') : ''}
                      </td>

                      {/* Amount */}
                      <td className="p-2 text-right font-mono font-medium text-slate-900">
                        {formatCurrency(item.amount)}
                      </td>
                    </tr>
                  ))}

                  {/* Subtotal discount row if applied (Rendered on Page 2 or Full View) */}
                  {(!isPrintMode || pageParam === 2 || !isMultiPage) && financials.discount.amount > 0 && (
                    <tr className="align-top border-b border-black/30 bg-slate-50/50">
                      <td className="border-r border-black p-2"></td>
                      <td className="border-r border-black p-2"></td>
                      <td className="border-r border-black p-2 font-bold text-slate-700">
                        DISCOUNT {financials.discount.type === 'percentage' ? `(${financials.discount.value}%)` : ''}
                      </td>
                      <td className="border-r border-black p-2"></td>
                      <td className="border-r border-black p-2"></td>
                      <td className="p-2 text-right font-mono font-bold text-slate-900">
                        ({formatCurrency(financials.discount.amount)})
                      </td>
                    </tr>
                  )}

                  {/* Flexible spacer row for short invoices with 2-4 items to prevent compressed spacing */}
                  {!isMultiPage && particulars.length > 1 && particulars.length <= 4 && (
                    <tr className="flex-grow h-24">
                      <td className="border-r border-black"></td>
                      <td className="border-r border-black"></td>
                      <td className="border-r border-black"></td>
                      <td className="border-r border-black"></td>
                      <td className="border-r border-black"></td>
                      <td></td>
                    </tr>
                  )}
                </tbody>

                {/* Total Row (Rendered on Page 2 or Full View) */}
                {(!isPrintMode || pageParam === 2 || !isMultiPage) && (
                  <tfoot>
                    <tr className="border-t border-black bg-slate-50 font-black text-slate-900">
                      <td colSpan="5" className="border-r border-black p-2 text-right text-xs uppercase tracking-wider">
                        Total
                      </td>
                      <td className="p-2 text-right font-mono text-xs">
                        GHS {formatCurrency(financials.grandTotal)}
                      </td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>

            {/* Continuation indicator on Page 1 of multi-page invoices */}
            {isPrintMode && isMultiPage && pageParam === 1 && (
              <div className="text-center py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest border border-dashed border-slate-300 bg-slate-50">
                [ Continued on Page 2 ]
              </div>
            )}

          </div>

          {/* BOTTOM SECTION GROUP: Amount in Words, Bank Details & Signatory (Rendered on Page 2 or Full View) */}
          {(!isPrintMode || pageParam === 2 || !isMultiPage) && (
            <div className="invoice-bottom-block keep-together mt-auto pt-2">

            {/* =========================================================================
                4. AMOUNT CHARGEABLE IN WORDS
               ========================================================================= */}
            <div className="border border-black p-2.5 mb-3 bg-slate-50 text-[11px]">
              <span className="font-semibold text-slate-700">Amount Chargeable (in words): </span>
              <span className="font-black text-slate-950">{grandTotalWords}</span>
            </div>

            {/* =========================================================================
                5. BANK DETAILS (LEFT) & AUTHORISED SIGNATORY (RIGHT)
               ========================================================================= */}
            <div className="border border-black p-3.5 mb-3 bg-white">
              <div className="grid grid-cols-2 gap-8 items-end">
                {/* LEFT: Hardcoded Absa Bank Details */}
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

                {/* RIGHT: Authorised Signatory */}
                <div className="text-center">
                  <p className="font-bold text-slate-900 text-xs mb-14">
                    For {OFFICIAL_COMPANY_INFO.name}
                  </p>
                  <div className="w-56 mx-auto border-t border-black pt-1.5 text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                    Authorised Signatory
                  </div>
                </div>
              </div>
            </div>

            {/* Document Footer Note */}
            <div className="text-center text-[9px] text-slate-400">
              This is a computer generated invoice issued by {OFFICIAL_COMPANY_INFO.name}.
            </div>
          </div>
        )}

        </div>
      </div>
    </div>
  );
};
