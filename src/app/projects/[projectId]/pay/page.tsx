
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Loader2, ArrowLeft, ExternalLink, QrCode, Clock } from "lucide-react";
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from "@/firebase";
import { initiateProjectPayment } from "@/app/actions/payments";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import Link from "next/link";
import { doc } from "firebase/firestore";

export default function PaymentPage() {
  const { projectId } = useParams() as { projectId: string };
  const { user, isUserLoading } = useUser();
  const { firestore } = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [loading, setLoading] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState<{
    qrImage?: string;
    invoiceUrl?: string;
    qrText?: string;
  } | null>(null);

  // 1. Load Project
  const projectRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, "users", user.uid, "projects", projectId);
  }, [firestore, user, projectId]);
  const { data: project, isLoading: projectLoading } = useDoc(projectRef);

  // 2. Load Existing Payments to check status
  const paymentsRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, "users", user.uid, "projects", projectId, "payments"); // This is just for path context in hook
  }, [firestore, user, projectId]);
  
  // We actually need the collection for polling status
  const paymentsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, "users", user.uid, "projects", projectId).type === 'document' 
      ? null : null; // placeholder for collection hook if needed, but we can poll the project status instead
  }, [firestore, user, projectId]);

  // Polling project status to detect when webhook hits
  useEffect(() => {
    if (project?.status === 'in_progress') {
      toast({
        title: "Payment Received!",
        description: "Your funds are now held in escrow. Project is in progress.",
      });
      router.push(`/dashboard/client`);
    }
  }, [project?.status, router, toast]);

  const handleStartPayment = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const result = await initiateProjectPayment(user.uid, projectId);
      setPaymentInfo(result);
    } catch (error: any) {
      toast({
        title: "Payment Error",
        description: error.message || "Failed to initiate QPay invoice.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (isUserLoading || projectLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12 max-w-2xl">
        <Link href="/dashboard/client" className="flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="grid gap-8">
          <header>
            <h1 className="text-4xl font-headline font-bold mb-2">Secure Escrow Payment</h1>
            <p className="text-muted-foreground">Fund your project via QPay. Your money is protected until the work is done.</p>
          </header>

          <Card className="border-primary/20 shadow-xl overflow-hidden">
            <CardHeader className="bg-primary/5 pb-8">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl">{project?.title}</CardTitle>
                  <CardDescription className="mt-1">Project Budget</CardDescription>
                </div>
                <div className="text-3xl font-bold text-primary">
                  ${project?.budget}
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              {!paymentInfo ? (
                <div className="space-y-6 text-center">
                  <div className="p-12 rounded-2xl bg-muted/30 border-2 border-dashed flex flex-col items-center gap-4">
                    <ShieldCheck className="w-16 h-16 text-primary/40" />
                    <p className="text-muted-foreground">Click below to generate your QPay invoice</p>
                  </div>
                  <Button 
                    className="w-full h-14 text-lg font-bold" 
                    onClick={handleStartPayment}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Initiate Payment"}
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    By proceeding, you agree to hold funds in ITZuun Escrow. 
                    A 12% platform fee will be deducted from the final payout.
                  </p>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="flex flex-col items-center gap-6">
                    <div className="bg-white p-4 rounded-xl shadow-inner border">
                      <Image 
                        src={`data:image/png;base64,${paymentInfo.qrImage}`} 
                        alt="QPay QR Code" 
                        width={250} 
                        height={250}
                        className="rounded-lg"
                      />
                    </div>
                    <div className="text-center space-y-2">
                      <Badge variant="secondary" className="gap-1 px-3 py-1">
                        <Clock className="w-3 h-3" />
                        Polling for status...
                      </Badge>
                      <p className="text-sm font-medium">Scan with your Mongolian bank app to pay</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <Button variant="outline" className="w-full h-12 gap-2" asChild>
                      <a href={paymentInfo.invoiceUrl} target="_blank" rel="noopener noreferrer">
                        Open in Bank App
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </Button>
                    <div className="flex items-center gap-2 p-4 bg-primary/10 rounded-lg text-sm text-primary font-medium">
                      <QrCode className="w-5 h-5" />
                      Invoice ID: {paymentInfo.qrText?.split('|')[0] || "Pending"}
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-green-100 text-green-700 rounded-full mt-1">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Funds are held securely by ITZuun. We will automatically update your project status to "In Progress" once payment is confirmed.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
