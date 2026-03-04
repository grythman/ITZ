
'use server';

/**
 * @fileOverview Server Actions for Payment and Escrow Management
 */

import { createQPayInvoice } from '@/lib/qpay';
import { calculateEscrowBreakdown } from '@/lib/escrow-utils';
import { initializeFirebase } from '@/firebase';
import { doc, getDoc, collection, setDoc, serverTimestamp } from 'firebase/firestore';

/**
 * Initiates the payment process for a project.
 * Creates a QPay invoice and records the pending payment in Firestore.
 */
export async function initiateProjectPayment(clientId: string, projectId: string) {
  const { firestore } = initializeFirebase();
  
  // 1. Fetch Project Details
  const projectRef = doc(firestore, 'users', clientId, 'projects', projectId);
  const projectSnap = await getDoc(projectRef);
  
  if (!projectSnap.exists()) {
    throw new Error('Project not found');
  }
  
  const project = projectSnap.data();
  
  if (!project.freelancerId) {
    throw new Error('Freelancer must be selected before payment');
  }

  // 2. Prepare Payment Data
  const paymentId = crypto.randomUUID();
  const callbackUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/payments/webhook`;
  
  // 3. Create QPay Invoice
  const qpayInvoice = await createQPayInvoice({
    sender_invoice_no: paymentId,
    amount: project.budget,
    description: `Escrow payment for: ${project.title}`,
    callback_url: callbackUrl
  });

  // 4. Create Payment Record (Non-blocking update style for server actions)
  const paymentRef = doc(firestore, 'users', clientId, 'projects', projectId, 'payments', paymentId);
  const breakdown = calculateEscrowBreakdown(project.budget);

  await setDoc(paymentRef, {
    id: paymentId,
    projectId,
    clientId,
    invoiceId: qpayInvoice.invoice_id,
    amount: project.budget,
    status: 'pending',
    qrText: qpayInvoice.qr_text,
    qrImage: qpayInvoice.qr_image,
    invoiceUrl: qpayInvoice.invoice_url,
    createdAt: new Date().toISOString()
  });

  // 5. Ensure Escrow Record exists (Initial state)
  const escrowRef = doc(firestore, 'users', clientId, 'projects', projectId, 'escrow', projectId);
  await setDoc(escrowRef, {
    id: projectId,
    projectId,
    clientId,
    freelancerId: project.freelancerId,
    amount: project.budget,
    platformFee: breakdown.platformFee,
    freelancerAmount: breakdown.freelancerAmount,
    status: 'created',
    createdAt: new Date().toISOString()
  }, { merge: true });

  return {
    paymentId,
    qrImage: qpayInvoice.qr_image,
    invoiceUrl: qpayInvoice.invoice_url,
    qrText: qpayInvoice.qr_text
  };
}
