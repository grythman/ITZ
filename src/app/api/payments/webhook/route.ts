
/**
 * @fileOverview QPay Webhook Endpoint
 * Handles asynchronous payment confirmations from QPay.
 */

import { NextRequest, NextResponse } from 'next/server';
import { checkQPayPaymentStatus } from '@/lib/qpay';
import { initializeFirebase } from '@/firebase';
import { 
  collectionGroup, 
  query, 
  where, 
  getDocs, 
  updateDoc, 
  doc, 
  runTransaction 
} from 'firebase/firestore';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { invoice_id, sender_invoice_no } = body;

    if (!invoice_id) {
      return NextResponse.json({ error: 'Missing invoice_id' }, { status: 400 });
    }

    // 1. Verify Payment with QPay (Security Check)
    const status = await checkQPayPaymentStatus(invoice_id);
    
    if (status !== 'paid') {
      return NextResponse.json({ status: 'not_paid' }, { status: 200 });
    }

    const { firestore } = initializeFirebase();

    // 2. Find the payment document via Collection Group (since it's deeply nested)
    const paymentsQuery = query(
      collectionGroup(firestore, 'payments'),
      where('invoiceId', '==', invoice_id)
    );
    
    const querySnapshot = await getDocs(paymentsQuery);
    if (querySnapshot.empty) {
      return NextResponse.json({ error: 'Payment record not found' }, { status: 404 });
    }

    const paymentDoc = querySnapshot.docs[0];
    const paymentData = paymentDoc.data();
    const { clientId, projectId } = paymentData;

    // 3. Update Project, Escrow, and Payment atomically
    await runTransaction(firestore, async (transaction) => {
      const projectRef = doc(firestore, 'users', clientId, 'projects', projectId);
      const escrowRef = doc(firestore, 'users', clientId, 'projects', projectId, 'escrow', projectId);
      const paymentRef = paymentDoc.ref;

      // Update Project Status
      transaction.update(projectRef, { status: 'in_progress' });

      // Update Escrow Status
      transaction.update(escrowRef, { status: 'held' });

      // Update Payment Status
      transaction.update(paymentRef, { 
        status: 'paid', 
        paidAt: new Date().toISOString(),
        rawResponse: JSON.stringify(body)
      });
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Webhook Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
