import logoSrc from '../assets/logo.webp';
import type { ProductSpec } from '../data/productsData';

export interface DatasheetProduct {
  slug: string;
  name: string;
  category: string;
  brand: string;
  image: string;
  description: string;
  detailedDescription: string;
  specs: ProductSpec[];
  highlights: string[];
}

interface LoadedImage {
  dataUrl: string;
  width: number;
  height: number;
}

function loadImageAsDataUrl(src: string, format: 'image/png' | 'image/jpeg' = 'image/png'): Promise<LoadedImage | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 400;
        canvas.height = img.naturalHeight || 300;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        if (format === 'image/jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL(format, 0.92),
          width: canvas.width,
          height: canvas.height,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function generateDatasheetPdf(product: DatasheetProduct): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;

  const [logoImg, prodImg] = await Promise.all([
    loadImageAsDataUrl(logoSrc, 'image/png'),
    loadImageAsDataUrl(product.image, 'image/jpeg'),
  ]);

  // 1. Header Banner
  doc.setFillColor(32, 58, 150); // #203A96
  doc.rect(0, 0, pageWidth, 25, 'F');
  doc.setFillColor(241, 130, 35); // #F18223
  doc.rect(0, 25, pageWidth, 2, 'F');

  if (logoImg) {
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(margin, 5, 42, 15, 2, 2, 'F');
    const ratio = Math.min(38 / logoImg.width, 12 / logoImg.height);
    const w = logoImg.width * ratio;
    const h = logoImg.height * ratio;
    doc.addImage(logoImg.dataUrl, 'PNG', margin + (42 - w) / 2, 5 + (15 - h) / 2, w, h);
  } else {
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('AMRIT ELECTRICALS', margin, 15);
  }

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('TECHNICAL PRODUCT DATASHEET', pageWidth - margin, 11.5, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(219, 234, 254);
  doc.text('Solar EPC & Tier-1 Electrical BOS Supply', pageWidth - margin, 17.5, { align: 'right' });

  // 2. Category / Brand Badge & Product Title
  let y = 36;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(241, 130, 35);
  doc.text(`${product.category.toUpperCase()}  |  BRAND: ${product.brand.toUpperCase()}`, margin, y);

  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(product.name, contentWidth) as string[];
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7.5 + 3;

  // Divider
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.4);
  doc.line(margin, y, pageWidth - margin, y);
  y += 7;

  // 3. Product Image + Overview (2-column block)
  const imgBoxW = 54;
  const imgBoxH = 44;
  const textX = margin + imgBoxW + 7;
  const textW = contentWidth - imgBoxW - 7;

  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin, y, imgBoxW, imgBoxH, 2, 2, 'FD');

  if (prodImg) {
    const ratio = Math.min((imgBoxW - 4) / prodImg.width, (imgBoxH - 4) / prodImg.height);
    const w = prodImg.width * ratio;
    const h = prodImg.height * ratio;
    doc.addImage(
      prodImg.dataUrl,
      'JPEG',
      margin + (imgBoxW - w) / 2,
      y + (imgBoxH - h) / 2,
      w,
      h
    );
  }

  let textY = y + 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(32, 58, 150);
  doc.text('Product Overview', textX, textY);
  textY += 5.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  const overviewLines = doc.splitTextToSize(product.detailedDescription, textW) as string[];
  doc.text(overviewLines, textX, textY);
  const overviewBottom = textY + overviewLines.length * 4.6;

  y = Math.max(y + imgBoxH, overviewBottom) + 10;

  // 4. Technical Specifications Table
  doc.setFillColor(241, 130, 35);
  doc.rect(margin, y - 4, 2.5, 5.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('Technical Specifications', margin + 5, y);
  y += 5;

  const col1W = 62;
  const col2W = contentWidth - col1W;

  // Table Header
  doc.setFillColor(32, 58, 150);
  doc.rect(margin, y, contentWidth, 8.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text('Parameter', margin + 3.5, y + 5.7);
  doc.text('Specification', margin + col1W + 3.5, y + 5.7);
  y += 8.5;

  product.specs.forEach((spec, idx) => {
    const labelLines = doc.splitTextToSize(spec.label, col1W - 7) as string[];
    const valueLines = doc.splitTextToSize(spec.value, col2W - 7) as string[];
    const lineCount = Math.max(labelLines.length, valueLines.length);
    const rowH = Math.max(8, lineCount * 4.6 + 3.6);

    if (y + rowH > pageHeight - 30) {
      doc.addPage();
      y = 20;
    }

    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.setDrawColor(226, 232, 240);
    doc.rect(margin, y, contentWidth, rowH, 'FD');
    doc.line(margin + col1W, y, margin + col1W, y + rowH);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59);
    doc.text(labelLines, margin + 3.5, y + 5.2);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(valueLines, margin + col1W + 3.5, y + 5.2);

    y += rowH;
  });

  y += 10;

  // 5. Key Highlights
  if (product.highlights.length > 0) {
    if (y > pageHeight - 45) {
      doc.addPage();
      y = 20;
    }

    doc.setFillColor(241, 130, 35);
    doc.rect(margin, y - 4, 2.5, 5.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text('Key Highlights & Benefits', margin + 5, y);
    y += 6.5;

    product.highlights.forEach((item) => {
      const lines = doc.splitTextToSize(item, contentWidth - 7) as string[];
      if (y + lines.length * 5 > pageHeight - 25) {
        doc.addPage();
        y = 20;
      }
      doc.setFillColor(241, 130, 35);
      doc.circle(margin + 2, y - 1.2, 1.1, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85);
      doc.text(lines, margin + 6, y);
      y += lines.length * 4.8 + 2;
    });
  }

  // 6. Footer on last page
  const footerY = pageHeight - 16;
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.4);
  doc.line(margin, footerY - 4, pageWidth - margin, footerY - 4);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(32, 58, 150);
  doc.text('Amrit Electricals', margin, footerY);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Secunderabad, Telangana 500003', margin, footerY + 4.2);

  doc.text('+91 97007 05020  |  info@amritelectricals.com', pageWidth - margin, footerY, { align: 'right' });
  doc.text('www.amritelectricals.com', pageWidth - margin, footerY + 4.2, { align: 'right' });

  doc.save(`${product.slug}-datasheet.pdf`);
}
