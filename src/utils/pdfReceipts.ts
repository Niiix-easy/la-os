import { jsPDF } from 'jspdf';

export interface TransactionReceiptItem {
  id: string;
  receiptCode: string;
  bookingId?: string;
  type: 'payment' | 'subscription' | 'refund';
  serviceName: string;
  professionalName: string;
  departmentLabel: string;
  date: string;
  time: string;
  durationHours?: number;
  baseAmount: number;
  tipAmount: number;
  totalAmount: number;
  paymentMethod: 'pix' | 'pix_recorrente' | 'credit_card';
  status: 'pago' | 'ativa' | 'estornado';
  gatewayTxId: string;
  createdAt: string;
}

export interface TransactionSummary {
  totalPaid: number;
  totalTips: number;
  settledCount: number;
  subscriptionCount: number;
  refundedAmount: number;
}

interface ReceiptUserInfo {
  name?: string;
  email?: string;
}

const PAYMENT_METHOD_LABELS: Record<TransactionReceiptItem['paymentMethod'], string> = {
  pix: 'PIX Instantâneo',
  pix_recorrente: 'Pix Automático (BCB)',
  credit_card: 'Cartão de Crédito'
};

const STATUS_LABELS: Record<TransactionReceiptItem['status'], string> = {
  pago: 'Pago e Liquidado',
  ativa: 'Assinatura Ativa',
  estornado: 'Estornado'
};

const formatBRL = (value: number) =>
  `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function downloadPaymentReceiptPDF(
  tx: TransactionReceiptItem,
  user: ReceiptUserInfo | null
): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header brand bar
  doc.setFillColor(38, 59, 50); // #263B32
  doc.rect(0, 0, pageWidth, 34, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('LAÇOS', 18, 17);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(232, 191, 167); // #E8BFA7
  doc.text('COMPROVANTE OFICIAL DE PAGAMENTO · PLATAFORMA BRASIL', 18, 24);

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(tx.receiptCode, pageWidth - 18, 17, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(STATUS_LABELS[tx.status].toUpperCase(), pageWidth - 18, 24, { align: 'right' });

  // Accent bar
  doc.setFillColor(166, 91, 69); // #A65B45
  doc.rect(0, 34, pageWidth, 2, 'F');

  // Receipt title & metadata
  let y = 50;
  doc.setTextColor(38, 59, 50);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('Recibo de Pagamento', 18, y);

  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(95, 105, 100);
  doc.text(`Emitido em ${new Date().toLocaleString('pt-BR')} · ID Transação: ${tx.gatewayTxId}`, 18, y);

  // Two-column info card
  y += 10;
  doc.setFillColor(245, 239, 230); // #F5EFE6
  doc.setDrawColor(210, 200, 188);
  doc.roundedRect(18, y, pageWidth - 36, 36, 3, 3, 'FD');

  doc.setTextColor(166, 91, 69);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('PAGADOR / CLIENTE', 24, y + 8);
  doc.text('PROFISSIONAL / ATENDIMENTO', pageWidth / 2 + 4, y + 8);

  doc.setTextColor(38, 59, 50);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(user?.name || 'Mariana Ribeiro', 24, y + 16);
  doc.text(tx.professionalName, pageWidth / 2 + 4, y + 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(80, 90, 85);
  doc.text(user?.email || 'mariana@example.com', 24, y + 23);
  doc.text(tx.departmentLabel, pageWidth / 2 + 4, y + 23);
  doc.text(`Data do evento: ${tx.date} às ${tx.time}`, 24, y + 30);
  doc.text(`Forma de pagamento: ${PAYMENT_METHOD_LABELS[tx.paymentMethod]}`, pageWidth / 2 + 4, y + 30);

  // Itemized Table
  y += 50;
  doc.setFillColor(38, 59, 50);
  doc.rect(18, y, pageWidth - 36, 9, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('DESCRIÇÃO', 24, y + 6);
  doc.text('QTD', pageWidth - 62, y + 6, { align: 'right' });
  doc.text('VALOR (BRL)', pageWidth - 24, y + 6, { align: 'right' });

  y += 16;
  doc.setTextColor(38, 59, 50);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const serviceLines = doc.splitTextToSize(tx.serviceName, 110);
  doc.text(serviceLines, 24, y);
  doc.text(tx.durationHours ? `${tx.durationHours}h` : '1 un', pageWidth - 62, y, { align: 'right' });
  doc.text(formatBRL(tx.baseAmount), pageWidth - 24, y, { align: 'right' });
  y += Math.max(8, serviceLines.length * 5.5 + 3);

  doc.setDrawColor(230, 224, 214);
  doc.line(18, y, pageWidth - 18, y);

  if (tx.tipAmount > 0) {
    y += 8;
    doc.text('Gorjeta / Bônus de cortesia (100% repassado ao profissional)', 24, y);
    doc.text('1 un', pageWidth - 62, y, { align: 'right' });
    doc.text(formatBRL(tx.tipAmount), pageWidth - 24, y, { align: 'right' });
    y += 6;
    doc.line(18, y, pageWidth - 18, y);
  }

  // Total Box
  y += 10;
  doc.setFillColor(245, 239, 230);
  doc.roundedRect(pageWidth - 96, y, 78, 18, 2.5, 2.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(80, 90, 85);
  doc.text(tx.status === 'estornado' ? 'VALOR ESTORNADO' : 'TOTAL PAGO', pageWidth - 90, y + 7);
  doc.setFontSize(14);
  doc.setTextColor(166, 91, 69);
  doc.text(formatBRL(tx.totalAmount), pageWidth - 24, y + 13.5, { align: 'right' });

  // Compliance Footer
  const footerY = 266;
  doc.setDrawColor(220, 214, 204);
  doc.line(18, footerY, pageWidth - 18, footerY);
  doc.setTextColor(110, 118, 114);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(
    'Laços Brasil Ltda. · Comprovante gerado eletronicamente em conformidade com a LGPD (Lei nº 13.709/2018).',
    18,
    footerY + 6
  );
  doc.text(
    'Este documento comprova o registro financeiro na plataforma. Em caso de dúvidas, acesse o Suporte 24/7.',
    18,
    footerY + 11
  );

  doc.save(`recibo_lacos_${tx.receiptCode}.pdf`);
}

export function downloadFullStatementPDF(
  transactions: TransactionReceiptItem[],
  summary: TransactionSummary,
  user: ReceiptUserInfo | null
): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  const drawHeader = () => {
    doc.setFillColor(38, 59, 50);
    doc.rect(0, 0, pageWidth, 28, 'F');
    doc.setFillColor(166, 91, 69);
    doc.rect(0, 28, pageWidth, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('LAÇOS', 16, 15);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(232, 191, 167);
    doc.text('EXTRATO COMPLETO DE TRANSAÇÕES E PAGAMENTOS', 16, 21.5);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(8.5);
    doc.text(new Date().toLocaleDateString('pt-BR'), pageWidth - 16, 18, { align: 'right' });
  };

  drawHeader();

  let y = 40;
  doc.setTextColor(38, 59, 50);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(`Titular: ${user?.name || 'Mariana Ribeiro'}`, 16, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(95, 105, 100);
  doc.text(`${user?.email || 'mariana@example.com'} · ${transactions.length} lançamento(s) listado(s)`, 16, y + 6);

  // Summary strip
  y += 14;
  const kpiWidth = (pageWidth - 32 - 9) / 4;
  const kpis = [
    { label: 'TOTAL PAGO', value: formatBRL(summary.totalPaid) },
    { label: 'GORJETAS (100%)', value: formatBRL(summary.totalTips) },
    { label: 'LIQUIDADOS', value: `${summary.settledCount}` },
    { label: 'ESTORNOS', value: formatBRL(summary.refundedAmount) }
  ];
  kpis.forEach((k, idx) => {
    const x = 16 + idx * (kpiWidth + 3);
    doc.setFillColor(245, 239, 230);
    doc.setDrawColor(218, 210, 198);
    doc.roundedRect(x, y, kpiWidth, 16, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(120, 110, 100);
    doc.text(k.label, x + 3.5, y + 5.5);
    doc.setFontSize(10);
    doc.setTextColor(38, 59, 50);
    doc.text(k.value, x + 3.5, y + 12);
  });

  // Table header
  y += 24;
  const drawTableHead = (topY: number) => {
    doc.setFillColor(38, 59, 50);
    doc.rect(16, topY, pageWidth - 32, 8, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text('RECIBO', 19, topY + 5.2);
    doc.text('DATA', 46, topY + 5.2);
    doc.text('SERVIÇO / PROFISSIONAL', 67, topY + 5.2);
    doc.text('MÉTODO', 129, topY + 5.2);
    doc.text('STATUS', 153, topY + 5.2);
    doc.text('TOTAL', pageWidth - 19, topY + 5.2, { align: 'right' });
  };
  drawTableHead(y);
  y += 12;

  transactions.forEach((tx, index) => {
    if (y > pageHeight - 28) {
      doc.addPage();
      drawHeader();
      y = 38;
      drawTableHead(y);
      y += 12;
    }

    if (index % 2 === 1) {
      doc.setFillColor(249, 246, 240);
      doc.rect(16, y - 4.5, pageWidth - 32, 11, 'F');
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(38, 59, 50);
    doc.text(tx.receiptCode, 19, y);

    doc.setFont('helvetica', 'normal');
    doc.text(tx.date, 46, y);

    const titleShort = tx.serviceName.length > 32 ? `${tx.serviceName.slice(0, 31)}…` : tx.serviceName;
    doc.setFont('helvetica', 'bold');
    doc.text(titleShort, 67, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 108, 104);
    doc.text(tx.professionalName + (tx.tipAmount > 0 ? ` (+${formatBRL(tx.tipAmount)} gorjeta)` : ''), 67, y + 4);

    doc.setTextColor(38, 59, 50);
    const methodShort = tx.paymentMethod === 'pix_recorrente' ? 'Pix Autom.' : tx.paymentMethod === 'credit_card' ? 'Cartão' : 'PIX';
    doc.text(methodShort, 129, y);

    if (tx.status === 'estornado') doc.setTextColor(180, 60, 50);
    else if (tx.status === 'ativa') doc.setTextColor(166, 91, 69);
    else doc.setTextColor(22, 120, 75);
    doc.setFont('helvetica', 'bold');
    doc.text(tx.status.toUpperCase(), 153, y);

    doc.setTextColor(38, 59, 50);
    doc.text(formatBRL(tx.totalAmount), pageWidth - 19, y, { align: 'right' });

    y += 11.5;
  });

  // Footer
  doc.setDrawColor(220, 214, 204);
  doc.line(16, pageHeight - 18, pageWidth - 16, pageHeight - 18);
  doc.setTextColor(110, 118, 114);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(
    'Laços Brasil Ltda. · Extrato financeiro consolidado emitido eletronicamente · Privacidade protegida pela LGPD.',
    16,
    pageHeight - 12
  );

  const dateSlug = new Date().toISOString().split('T')[0];
  doc.save(`extrato_lacos_${dateSlug}.pdf`);
}
