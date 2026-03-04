"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Navbar } from "@/components/layout/Navbar";
import { Briefcase, User, Loader2, Rocket } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function RegisterPage() {
  const searchParams = useSearchParams();
  const defaultRole = searchParams.get("role") === "freelancer" ? "freelancer" : "client";
  
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState(defaultRole);
  const router = useRouter();
  const { toast } = useToast();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Account Created!",
        description: "Please check your email for verification.",
      });
      router.push("/auth/login");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-4 py-12">
        <Card className="w-full max-w-xl shadow-lg border-primary/10">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-secondary/20 rounded-full text-secondary-foreground">
                <Rocket className="w-8 h-8" />
              </div>
            </div>
            <CardTitle className="text-3xl font-headline">Join ITZuun</CardTitle>
            <CardDescription>
              Choose your role and start your journey today
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="space-y-3">
                <Label>What is your primary goal?</Label>
                <RadioGroup 
                  defaultValue={role} 
                  onValueChange={setRole}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <Label
                    htmlFor="client"
                    className={`flex flex-col items-center justify-between rounded-xl border-2 p-6 bg-popover hover:bg-accent hover:text-accent-foreground cursor-pointer ${role === 'client' ? 'border-primary ring-2 ring-primary/20 bg-primary/5' : 'border-muted'}`}
                  >
                    <RadioGroupItem value="client" id="client" className="sr-only" />
                    <User className="mb-3 h-8 w-8 text-primary" />
                    <div className="space-y-1 text-center">
                      <p className="font-bold">I'm a Client</p>
                      <p className="text-xs text-muted-foreground">Looking to hire tech talent for my projects</p>
                    </div>
                  </Label>
                  <Label
                    htmlFor="freelancer"
                    className={`flex flex-col items-center justify-between rounded-xl border-2 p-6 bg-popover hover:bg-accent hover:text-accent-foreground cursor-pointer ${role === 'freelancer' ? 'border-primary ring-2 ring-primary/20 bg-primary/5' : 'border-muted'}`}
                  >
                    <RadioGroupItem value="freelancer" id="freelancer" className="sr-only" />
                    <Briefcase className="mb-3 h-8 w-8 text-secondary-foreground" />
                    <div className="space-y-1 text-center">
                      <p className="font-bold">I'm a Freelancer</p>
                      <p className="text-xs text-muted-foreground">Looking for IT projects and opportunities</p>
                    </div>
                  </Label>
                </RadioGroup>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullname">Full Name</Label>
                  <Input id="fullname" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
              </div>

              <Button type="submit" className="w-full h-12 text-lg font-bold" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Create Account"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-primary font-bold hover:underline">
                Sign In
              </Link>
            </div>
            <p className="text-[10px] text-center text-muted-foreground max-w-xs">
              By registering, you agree to our Terms of Service and Privacy Policy. Platform takes a 12% commission on escrow payouts.
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}