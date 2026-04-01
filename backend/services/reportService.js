import { Parser } from 'json2csv';
import PDFDocument from 'pdfkit';

export const exportToCsv = (data, fields) => {
  const json2csvParser = new Parser({ fields });
  return json2csvParser.parse(data);
};

export const exportToPdf = (res, data, title) => {
  const doc = new PDFDocument();
  
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=${title.replace(/\s+/g, '_')}.pdf`);
  
  doc.pipe(res);
  
  doc.fontSize(20).text(title, { align: 'center' });
  doc.moveDown();
  
  doc.fontSize(12);
  data.forEach((item, i) => {
    doc.text(`${i + 1}. ${JSON.stringify(item)}`);
    doc.moveDown(0.5);
  });
  
  doc.end();
};
