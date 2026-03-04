import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/layout/Navbar";
import { 
  ShieldCheck, 
  Zap, 
  Globe, 
  ArrowRight,
  Code,
  Layout,
  Database,
  Search
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === "hero-image");

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-24 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col gap-8">
                <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <span className="mr-2">🚀</span>
                  The #1 Tech Marketplace in Mongolia
                </div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-headline font-extrabold leading-tight text-foreground">
                  Connect with Mongolia's <span className="text-primary">Top IT Talent</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl">
                  Build your dream project with local experts. From software development to UI/UX design, find the right professional for your IT needs with guaranteed escrow protection.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/projects">
                    <Button size="lg" className="h-14 px-8 text-lg gap-2">
                      Hire a Pro
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                  <Link href="/auth/register?role=freelancer">
                    <Button size="lg" variant="outline" className="h-14 px-8 text-lg">
                      Earn as Freelancer
                    </Button>
                  </Link>
                </div>
                <div className="flex items-center gap-8 pt-4 grayscale opacity-50">
                  <div className="font-bold text-xl uppercase tracking-widest">TechHub</div>
                  <div className="font-bold text-xl uppercase tracking-widest">Mazaalai</div>
                  <div className="font-bold text-xl uppercase tracking-widest">Ulaanbaatar.IT</div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-accent/20 blur-3xl" />
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border bg-card">
                  <Image 
                    src={heroImg?.imageUrl || "https://picsum.photos/seed/itzuun-hero/800/600"} 
                    alt="Mongolian Tech Professionals" 
                    width={800} 
                    height={600}
                    className="object-cover"
                    data-ai-hint="modern workspace"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="bg-muted/30 py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-headline font-bold mb-4">Browse by Specialization</h2>
              <p className="text-muted-foreground">Find experts in the most in-demand IT fields in Mongolia</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: "Web Dev", icon: Code, count: "120+ Experts" },
                { name: "Mobile App", icon: Zap, count: "80+ Experts" },
                { name: "UI/UX Design", icon: Layout, count: "95+ Experts" },
                { name: "Data Science", icon: Database, count: "45+ Experts" },
              ].map((cat, i) => (
                <Card key={i} className="group hover:border-primary transition-all cursor-pointer">
                  <CardContent className="p-6 flex flex-col items-center gap-4 text-center">
                    <div className="p-4 rounded-full bg-primary/5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <cat.icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{cat.name}</h3>
                      <p className="text-sm text-muted-foreground">{cat.count}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why ITZuun */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="md:w-1/2 space-y-6">
                <h2 className="text-4xl font-headline font-bold">Why Choose <span className="text-primary">ITZuun</span>?</h2>
                <div className="grid gap-8 pt-6">
                  <div className="flex gap-4">
                    <div className="mt-1 h-10 w-10 shrink-0 flex items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Escrow Payment Protection</h3>
                      <p className="text-muted-foreground">Your funds are safe with us. Payments are only released once you confirm the work is completed to your satisfaction.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1 h-10 w-10 shrink-0 flex items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <Globe className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Local Market Focus</h3>
                      <p className="text-muted-foreground">Built specifically for Mongolia's IT ecosystem. Localized support and deep understanding of the regional market.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1 h-10 w-10 shrink-0 flex items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Verified Freelancers</h3>
                      <p className="text-muted-foreground">Every freelancer goes through a rigorous vetting process to ensure they have the skills and professionalism required.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 bg-primary rounded-3xl p-12 text-primary-foreground relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full -mr-32 -mt-32 blur-3xl" />
                <div className="relative z-10 space-y-8">
                  <div className="text-5xl font-headline font-extrabold">12%</div>
                  <p className="text-2xl font-medium">Transparent commission. No hidden fees. We grow when you grow.</p>
                  <Link href="/projects/new">
                    <Button size="lg" variant="secondary" className="w-full h-14 text-lg font-bold">Post Your Project Now</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg font-headline font-bold text-lg">IZ</div>
            <span className="font-headline font-bold text-xl tracking-tight text-foreground">ITZuun</span>
          </div>
          <p>© 2024 ITZuun. The future of Mongolian IT Work. Made with ❤️ in Ulaanbaatar.</p>
        </div>
      </footer>
    </div>
  );
}