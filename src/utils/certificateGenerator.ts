import { jsPDF } from 'jspdf';
import { ImpactCertificate } from '../types';

/**
 * Generates and triggers download of an official Certificate of Environmental Impact.
 * Executed 100% in-browser on the client side without paid backend services.
 */
export function generateCertificatePDF(certificate: ImpactCertificate) {
  // Create landscape A4 document (297mm x 210mm)
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 297;
  const pageHeight = 210;

  // Background subtle cream wash
  doc.setFillColor(253, 252, 248);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Outer green border
  doc.setDrawColor(22, 101, 52); // emerald-800
  doc.setLineWidth(2.5);
  doc.rect(12, 12, pageWidth - 24, pageHeight - 24);

  // Inner hairline gold/emerald border
  doc.setDrawColor(202, 138, 4); // amber-600
  doc.setLineWidth(0.6);
  doc.rect(15, 15, pageWidth - 30, pageHeight - 30);

  // Corner decorative marks
  const corners = [
    [17, 17],
    [pageWidth - 17, 17],
    [17, pageHeight - 17],
    [pageWidth - 17, pageHeight - 17],
  ];
  doc.setFillColor(22, 101, 52);
  corners.forEach(([x, y]) => {
    doc.circle(x, y, 1.2, 'F');
  });

  // Top Organization Branding
  doc.setTextColor(22, 101, 52);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('CLEAN & GREEN COMMUNITY INITIATIVE', pageWidth / 2, 28, { align: 'center' });

  doc.setTextColor(120, 113, 108);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('A People-Powered Movement for Clean Neighborhoods & Urban Greenery', pageWidth / 2, 34, { align: 'center' });

  // Certificate Header
  doc.setTextColor(28, 25, 23);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.text('CERTIFICATE OF ENVIRONMENTAL IMPACT', pageWidth / 2, 50, { align: 'center' });

  // Divider line
  doc.setDrawColor(180, 170, 150);
  doc.setLineWidth(0.4);
  doc.line(pageWidth / 2 - 45, 54, pageWidth / 2 + 45, 54);

  // Presentation text
  doc.setTextColor(87, 83, 78);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('This is proudly awarded to', pageWidth / 2, 65, { align: 'center' });

  // Volunteer Name
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(certificate.volunteerName.toUpperCase(), pageWidth / 2, 78, { align: 'center' });

  // Recognition text
  doc.setTextColor(68, 64, 60);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  const actionText = certificate.eventType === 'clean'
    ? 'for dedicated civic participation in the neighborhood cleanup drive'
    : 'for vital contribution to urban afforestation in the community tree-planting drive';
  doc.text(actionText, pageWidth / 2, 88, { align: 'center' });

  // Event Title Box
  doc.setFillColor(240, 253, 244); // emerald-50
  doc.setDrawColor(187, 247, 208); // emerald-200
  doc.setLineWidth(0.5);
  doc.roundedRect(pageWidth / 2 - 80, 94, 160, 18, 2, 2, 'FD');

  doc.setTextColor(21, 128, 61); // emerald-700
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(`"${certificate.eventTitle}"`, pageWidth / 2, 105, { align: 'center' });

  // Details Grid
  doc.setTextColor(100, 95, 90);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Location: ${certificate.areaName}, ${certificate.cityName}`, pageWidth / 2 - 60, 124);
  doc.text(`Date of Drive: ${certificate.eventDate}`, pageWidth / 2 - 60, 131);
  doc.text(`Impact Points Earned: ${certificate.pointsEarned} Pts`, pageWidth / 2 + 15, 124);
  doc.text(`Verification ID: ${certificate.verificationCode}`, pageWidth / 2 + 15, 131);

  // Environmental Stewardship Quote
  doc.setTextColor(120, 113, 108);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.text('"Clean today, green forever. A clean spot preserved with a living tree."', pageWidth / 2, 146, { align: 'center' });

  // Signatures Section
  const sigY = 172;

  // Mentor Signature Line
  doc.setDrawColor(100, 100, 100);
  doc.setLineWidth(0.4);
  doc.line(40, sigY, 105, sigY);
  doc.setTextColor(28, 25, 23);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(certificate.mentorName, 72.5, sigY + 5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(120, 113, 108);
  doc.text(`Area Mentor, ${certificate.areaName}`, 72.5, sigY + 10, { align: 'center' });

  // Official Seal in Center
  doc.setFillColor(220, 252, 231);
  doc.setDrawColor(22, 101, 52);
  doc.setLineWidth(1.2);
  doc.circle(pageWidth / 2, sigY + 2, 12, 'FD');
  doc.setTextColor(22, 101, 52);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('VERIFIED', pageWidth / 2, sigY, { align: 'center' });
  doc.text('DRIVE', pageWidth / 2, sigY + 4, { align: 'center' });

  // Municipal/Admin Officer Line
  doc.setDrawColor(100, 100, 100);
  doc.setLineWidth(0.4);
  doc.line(pageWidth - 105, sigY, pageWidth - 40, sigY);
  doc.setTextColor(28, 25, 23);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Clean & Green Foundation', pageWidth - 72.5, sigY + 5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(120, 113, 108);
  doc.text(`Civic Coordination Board, ${certificate.cityName}`, pageWidth - 72.5, sigY + 10, { align: 'center' });

  // Download PDF file
  const filename = `CleanGreen_Certificate_${certificate.volunteerName.replace(/\s+/g, '_')}_${certificate.id.slice(0, 6)}.pdf`;
  doc.save(filename);
}
