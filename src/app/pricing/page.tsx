
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card";
import { Check, Sparkles, Zap, ShieldCheck, BarChart3, Clock } from "lucide-react";
import Link from "next/link";

const PLANS = [
  {
    name: "Free",
    price: "0₮",
    description: "Standard access for everyone",
    features: [
      "10 Proposals / month",
      "Standard listing position",
      "Basic analytics",
      "Standard support",
      "Escrow protection"
    ],
    buttonText: "Current Plan",
    buttonVariant: "outline" as const,
    recommended: false
  },
  {
    name: "Premium (PRO)",
    price: "79,000₮",
    unit: "/month",
    description: "Maximum visibility and growth",
    features: [
      "50 Proposals / month",
      "Priority search placement",
      "PRO verification badge",
      "Advanced growth analytics",
      "30min Early Access to projects",
      "Priority payout queue",
      "Premium support"
    ],
    buttonText: "Upgrade to PRO",
    buttonVariant: "default" as const,
    recommended: true
  }
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h1 className="text-5xl font-headline font-extrabold tracking-tight">
            Supercharge Your <span className="text-primary">Freelance Career</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Choose the plan that fits your ambition. Our Premium tier is designed to help you stand out and win more high-value projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PLANS.map((plan) => (
            <Card 
              key={plan.name} 
              className={cn(
                "relative flex flex-col transition-all duration-300",
                plan.recommended ? "border-emerald-500/50 shadow-2xl scale-105 z-10" : "border-border shadow-md"
              )}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 uppercase tracking-widest">
                  <Sparkles className="w-3 h-3 fill-current" />
                  Most Popular
                </div>
              )}
              
              <CardHeader className="text-center pb-8 pt-10">
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <CardDescription className="text-base mt-2">{plan.description}</CardDescription>
                <div className="pt-6">
                  <span className="text-5xl font-extrabold">{plan.price}</span>
                  {plan.unit && <span className="text-muted-foreground ml-1">{plan.unit}</span>}
                </div>
              </CardHeader>

              <CardContent className="flex-1 px-8">
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm font-medium">
                      <div className={cn(
                        "mt-0.5 p-1 rounded-full shrink-0",
                        plan.recommended ? "bg-emerald-500/10 text-emerald-600" : "bg-muted text-muted-foreground"
                      )}>
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="p-8">
                <Button 
                  className={cn(
                    "w-full h-12 text-lg font-bold transition-all",
                    plan.recommended ? "bg-emerald-600 hover:bg-emerald-700 shadow-md" : ""
                  )} 
                  variant={plan.buttonVariant}
                >
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* ROI Section */}
        <section className="mt-32 max-w-4xl mx-auto text-center">
          <div className="bg-primary/5 rounded-3xl p-12 border border-primary/10">
            <h2 className="text-3xl font-bold mb-6">Designed for Growth</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "2x More Bids", desc: "Apply to more projects and increase your chances." },
                { icon: ShieldCheck, title: "Higher Trust", desc: "The PRO badge signals reliability to top clients." },
                { icon: BarChart3, title: "Deep Insights", desc: "See exactly who is viewing your profile." }
              ].map((item, i) => (
                <div key={i} className="space-y-3">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mx-auto">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

import { cn } from "@/lib/utils";
