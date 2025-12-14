import jsPDF from 'jspdf';
import { PassbookData } from '../types';

export const generatePassbookPDF = (data: PassbookData) => {
  // Passbook Dimensions
  const WIDTH_MM = 220;
  const HEIGHT_MM = 92;

  // Setup PDF
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: [WIDTH_MM, HEIGHT_MM],
  });

  // --- BORDER & BACKGROUND ---
  // Add a rounded border around the page (inset by 3mm)
  doc.setLineWidth(0.5);
  doc.setDrawColor(0, 0, 0); // Black border
  doc.roundedRect(3, 3, WIDTH_MM - 6, HEIGHT_MM - 6, 3, 3, 'S'); // 'S' for Stroke

  // Font Configuration
  // Using Courier for the dot-matrix look.
  doc.setFont('Courier', 'bold');
  doc.setFontSize(10.5); 
  
  const LEFT_MARGIN = 12;
  const RIGHT_COL_START = 110; 
  const LINE_HEIGHT = 4.0; // Slightly reduced to prevent overlap
  
  // Helper to print Label : Value
  // boldValue: optional boolean to force the value to be bold (for Name)
  const printRow = (label: string, value: string, x: number, y: number, labelWidth: number, boldValue: boolean = false) => {
    // Print Label (Always Bold)
    doc.setFont('Courier', 'bold');
    doc.text(label, x, y);

    // Print Value
    if (boldValue) {
      doc.setFont('Courier', 'bold');
    } else {
      doc.setFont('Courier', 'normal'); 
    }
    
    const valueX = x + labelWidth;
    // Calculate max width for wrapping
    const maxValWidth = (x < 100) ? (RIGHT_COL_START - valueX - 5) : (WIDTH_MM - valueX - 8);
    
    // Split text if it's too long
    const splitVal = doc.splitTextToSize(value, maxValWidth);
    doc.text(splitVal, valueX, y);
    
    // Return next Y position
    return y + (Math.max(1, splitVal.length) * LINE_HEIGHT);
  };

  // --- HEADER SECTION (Top Right) ---
  // Start lower to allow margin
  doc.setFont('Courier', 'normal');
  doc.setFontSize(9);
  const insuranceText = `Deposit Insurance Cover : ${data.depositInsuranceCover}`;
  const insuranceWidth = doc.getTextWidth(insuranceText);
  doc.text(insuranceText, WIDTH_MM - insuranceWidth - 8, 9); 

  doc.setFont('Courier', 'bold');
  doc.setFontSize(14);
  doc.text('Bank of India', WIDTH_MM - 45, 15);
  
  doc.setFontSize(10.5); // Reset size for main content

  // --- LEFT COLUMN CONTENT ---
  let leftY = 18;
  
  leftY = printRow('Br. Name   :', data.branchName, LEFT_MARGIN, leftY, 28);
  leftY = printRow('Br. Address:', data.branchAddress, LEFT_MARGIN, leftY, 28);
  leftY = printRow('Br. Tel    :', data.branchPhone, LEFT_MARGIN, leftY, 28);
  leftY = printRow('Br. Email  :', data.branchEmail, LEFT_MARGIN, leftY, 28);
  leftY = printRow('IFSC Code  :', data.ifscCode, LEFT_MARGIN, leftY, 28);
  leftY = printRow('MICR Code  :', data.micrCode, LEFT_MARGIN, leftY, 28);

  leftY += 3; // Reduced spacer from 6 to 3 to save vertical space

  leftY = printRow('Customer Id :', data.customerId, LEFT_MARGIN, leftY, 30);
  leftY = printRow('Account No. :', data.accountNumber, LEFT_MARGIN, leftY, 30);
  // Name is printed in Bold to be "clear"
  leftY = printRow('Name        :', data.accountHolderName, LEFT_MARGIN, leftY, 30, true);


  // --- RIGHT COLUMN CONTENT ---
  let rightY = 18; // Align top with Left Column

  rightY = printRow('Address          :', data.customerAddress, RIGHT_COL_START, rightY, 42);
  rightY = printRow('Operational Inst :', data.modeOfOperation, RIGHT_COL_START, rightY, 42);
  rightY = printRow('Nominee          :', data.nomineeName, RIGHT_COL_START, rightY, 42);

  rightY += 3; // Match left spacer

  rightY = printRow('A/C Open Dt.     :', data.accountOpenDate, RIGHT_COL_START, rightY, 42);
  rightY = printRow('Scheme Desc      :', data.schemeDescription, RIGHT_COL_START, rightY, 42);
  rightY = printRow('Scheme Code      :', data.schemeCode, RIGHT_COL_START, rightY, 42);
  rightY = printRow('Spl. Charge Code :', data.specialChargeCode, RIGHT_COL_START, rightY, 42);


  // --- FOOTER ---
  // Moved down to avoid overlap with long names/addresses
  let footerY = HEIGHT_MM - 19; 
  const FOOTER_LEFT = LEFT_MARGIN;

  doc.setFont('Courier', 'normal');
  doc.setFontSize(9);
  
  doc.text('For your queries / enquiry', FOOTER_LEFT, footerY);
  footerY += 4;
  
  doc.text(`Toll free no. of our call center:${data.tollFreeNumber}`, FOOTER_LEFT, footerY);
  footerY += 4;
  
  doc.text(`Grievance Redress Officer,Branch: ${data.grievanceOfficerBranch}`, FOOTER_LEFT, footerY);
  
  // Right aligned footer part
  doc.text(`Grievance Redress Officer, ZO: ${data.grievanceOfficerZO}`, RIGHT_COL_START, HEIGHT_MM - 14); 

  footerY += 4;
  doc.setFontSize(8); 
  doc.text('This pass book is system generated and does not require any initials', FOOTER_LEFT, footerY);

  // Save PDF
  doc.save('boi_passbook_front_page.pdf');
};
