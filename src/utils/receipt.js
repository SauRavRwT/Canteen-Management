/**
 * Builds and downloads the PDF receipt. jsPDF is loaded on demand: it is large
 * and only needed once an order has been placed.
 */
export const downloadReceipt = async ({
  lines,
  subtotal,
  tax,
  total,
  customer,
}) => {
  const { default: jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const now = new Date();
  const date = now.toLocaleDateString();
  const time = now.toLocaleTimeString();
  const right = { align: "right" };
  // The built-in PDF fonts have no rupee sign.
  const money = (value) => `Rs. ${value.toFixed(2)}`;

  doc.setFontSize(22).setFont("helvetica", "bold");
  doc.text("CANTEEN RECEIPT", pageWidth / 2, 15, { align: "center" });

  doc.setFontSize(12).setFont("helvetica", "normal");
  doc.text(`Date: ${date}`, 10, 30);
  doc.text(`Time: ${time}`, 10, 37);
  doc.text(`Customer: ${customer}`, 10, 44);
  doc.setLineWidth(0.5).line(10, 50, pageWidth - 10, 50);

  doc.setFont("helvetica", "bold");
  doc.text("Item", 10, 60);
  doc.text("Qty", 120, 60, right);
  doc.text("Price", 155, 60, right);
  doc.text("Amount", 198, 60, right);

  doc.setFont("helvetica", "normal");
  let y = 70;
  lines.forEach((line) => {
    const name = doc.splitTextToSize(line.name, 95);
    if (y + name.length * 6 > pageHeight - 60) {
      doc.addPage();
      y = 20;
    }
    doc.text(name, 10, y);
    doc.text(String(line.quantity), 120, y, right);
    doc.text(line.price.toFixed(2), 155, y, right);
    doc.text((line.quantity * line.price).toFixed(2), 198, y, right);
    y += 4 + name.length * 6;
  });

  doc.line(10, y, pageWidth - 10, y);
  doc.text("Subtotal:", 155, y + 10, right);
  doc.text(money(subtotal), 198, y + 10, right);
  doc.text("Tax (5%):", 155, y + 18, right);
  doc.text(money(tax), 198, y + 18, right);
  doc.setFont("helvetica", "bold");
  doc.text("Total:", 155, y + 28, right);
  doc.text(money(total), 198, y + 28, right);

  doc.setFontSize(14).setFont("helvetica", "italic");
  doc.text("Thank you for dining with us!", pageWidth / 2, y + 48, {
    align: "center",
  });

  doc.save(
    `Canteen-Bill-${date.replace(/\//g, "-")}-${time.replace(/[:\s]/g, "-")}.pdf`,
  );
};
