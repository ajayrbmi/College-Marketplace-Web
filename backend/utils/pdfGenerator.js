const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const generateCertificate = (userName, courseName, score) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({
                layout: 'landscape',
                size: 'A4',
            });

            // Ensure uploads folder exists
            const uploadDir = path.join(__dirname, '..', 'uploads', 'certificates');
            if (!fs.existsSync(uploadDir)) {
                fs.mkdirSync(uploadDir, { recursive: true });
            }

            const fileName = `certificate-${Date.now()}.pdf`;
            const filePath = path.join(uploadDir, fileName);
            const stream = fs.createWriteStream(filePath);

            doc.pipe(stream);

            // Draw border
            doc.rect(20, 20, doc.page.width - 40, doc.page.height - 40).stroke();

            // Certificate Content
            doc.fontSize(40).text('Certificate of Achievement', { align: 'center' });
            doc.moveDown();
            doc.fontSize(20).text('This is to certify that', { align: 'center' });
            doc.moveDown();
            doc.fontSize(30).text(userName, { align: 'center', underline: true });
            doc.moveDown();
            doc.fontSize(20).text(`has successfully completed the quiz:`, { align: 'center' });
            doc.fontSize(25).text(courseName, { align: 'center', italic: true });
            doc.moveDown();
            doc.fontSize(20).text(`with a remarkable score of ${score}%`, { align: 'center' });

            doc.moveDown(2);
            doc.fontSize(15).text(`Date: ${new Date().toLocaleDateString()}`, { align: 'center' });

            doc.end();

            stream.on('finish', () => {
                resolve(`/uploads/certificates/${fileName}`);
            });
            stream.on('error', reject);
        } catch (error) {
            reject(error);
        }
    });
};

module.exports = generateCertificate;
