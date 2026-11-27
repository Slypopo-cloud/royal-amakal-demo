import html2pdf from 'html2pdf.js';

/**
 * Service to generate and download high-quality A4 Portrait PDFs
 * matching the approved Dolphin Tours and Travels style and Royal Amakal branding.
 *
 * @param {HTMLElement} element - The DOM element containing the invoice document
 * @param {string} filename - Target file name for download
 */
export const generateInvoicePDF = async (element, filename = 'Royal_Amakal_Invoice.pdf') => {
  if (!element) {
    throw new Error('Invoice document element not found.');
  }

  const captureHeight = Math.floor(element.getBoundingClientRect().height);

  // Configuration options for html2pdf
  const opt = {
    margin: [0, 0, 0, 0], // Margins handled internally by .a4-document-container
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2, // 2x scale for sharp text and high-res vector rendering
      useCORS: true,
      letterRendering: true,
      backgroundColor: '#ffffff',
      scrollY: 0,
      scrollX: 0,
      height: captureHeight,
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
      compress: true,
    },
    pagebreak: {
      mode: ['css', 'legacy'],
      before: '.page-break-before',
      avoid: ['.keep-together', 'tr'],
    },
  };

  try {
    await html2pdf().set(opt).from(element).save();
    return true;
  } catch (error) {
    console.error('PDF Generation Error:', error);
    throw error;
  }
};
