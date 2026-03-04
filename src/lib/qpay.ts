
/**
 * @fileOverview QPay Integration Service
 * Handles authentication, invoice creation, and status verification with QPay API.
 */

const QPAY_BASE_URL = process.env.QPAY_BASE_URL || 'https://api.qpay.mn/v2';
const QPAY_USERNAME = process.env.QPAY_USERNAME;
const QPAY_PASSWORD = process.env.QPAY_PASSWORD;

interface QPayAuthResponse {
  access_token: string;
  expires_in: number;
}

interface QPayInvoiceResponse {
  invoice_id: string;
  qr_text: string;
  qr_image: string;
  invoice_url: string;
}

/**
 * Authenticates with QPay to get a Bearer token.
 */
export async function authenticateQPay(): Promise<string> {
  const authHeader = Buffer.from(`${QPAY_USERNAME}:${QPAY_PASSWORD}`).toString('base64');
  
  const response = await fetch(`${QPAY_BASE_URL}/auth/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${authHeader}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to authenticate with QPay');
  }

  const data: QPayAuthResponse = await response.json();
  return data.access_token;
}

/**
 * Creates an invoice in QPay.
 */
export async function createQPayInvoice(params: {
  sender_invoice_no: string;
  amount: number;
  description: string;
  callback_url: string;
}): Promise<QPayInvoiceResponse> {
  const token = await authenticateQPay();

  const response = await fetch(`${QPAY_BASE_URL}/invoice`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      invoice_code: 'ITZUUN_ESCROW',
      sender_invoice_no: params.sender_invoice_no,
      invoice_receiver_code: 'terminal',
      invoice_description: params.description,
      amount: params.amount,
      callback_url: params.callback_url,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error('QPay Create Invoice Error:', errorData);
    throw new Error('Failed to create QPay invoice');
  }

  return await response.json();
}

/**
 * Verifies invoice status directly with QPay API.
 */
export async function checkQPayPaymentStatus(invoiceId: string): Promise<'paid' | 'pending' | 'failed'> {
  const token = await authenticateQPay();

  const response = await fetch(`${QPAY_BASE_URL}/payment/check/${invoiceId}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    return 'pending';
  }

  const data = await response.json();
  // Simplified status check for example purposes
  if (data.status === 'PAID') return 'paid';
  return 'pending';
}
