"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Loader2, Save } from "lucide-react";
import { aiProjectDescriptionAssistant } from "@/ai/flows/ai-project-description-assistant";
import { useToast } from "@/hooks/use-toast";

export default function NewProjectPage() {
  const [loading, setLoading] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [highLevelIdea, setHighLevelIdea] = useState("");
  const [description, setDescription] = useState("");
  const { toast } = useToast();

  const handleAiAssist = async () => {
    if (!highLevelIdea) {
      toast({
        title: "Missing input",
        description: "Please provide a few keywords about your project first.",
        variant: "destructive",
      });
      return;
    }

    setAiGenerating(true);
    try {
      const result = await aiProjectDescriptionAssistant({ highLevelIdeas: highLevelIdea });
      setDescription(result.projectDescription);
      toast({
        title: "AI Draft Generated",
        description: "We've created a structured project description for you.",
      });
    } catch (error) {
      toast({
        title: "AI Error",
        description: "Failed to generate project description. Please try again.",
        variant: "destructive",
      });
    } finally {
      setAiGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-12">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-headline font-bold">Post a New Project</h1>
          <p className="text-muted-foreground">Reach out to top Mongolian IT talent in minutes</p>
        </div>

        <div className="grid gap-8">
          {/* AI Helper Card */}
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Sparkles className="w-5 h-5" />
                AI Description Assistant
              </CardTitle>
              <CardDescription>
                Write a few bullet points or keywords about your project, and our AI will draft a professional, well-structured project description for you.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ai-input">Your high-level ideas</Label>
                <Input 
                  id="ai-input" 
                  placeholder="e.g., E-commerce site for a bakery, needs React and mobile responsiveness, budget is flexible."
                  value={highLevelIdea}
                  onChange={(e) => setHighLevelIdea(e.target.value)}
                />
              </div>
              <Button 
                onClick={handleAiAssist} 
                className="w-full sm:w-auto gap-2"
                disabled={aiGenerating}
              >
                {aiGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                Draft with AI
              </Button>
            </CardContent>
          </Card>

          {/* Main Form */}
          <Card>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="title">Project Title</Label>
                  <Input id="title" placeholder="Professional Title for your project" required />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="web">Web Development</SelectItem>
                      <SelectItem value="mobile">Mobile Apps</SelectItem>
                      <SelectItem value="design">UI/UX Design</SelectItem>
                      <SelectItem value="data">Data Science</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Estimated Budget ($)</Label>
                  <Input id="budget" type="number" placeholder="e.g., 2000" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timeline">Timeline</Label>
                  <Input id="timeline" placeholder="e.g., 3 months" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Detailed Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="Describe your project requirements, goals, and expectations..."
                  className="min-h-[300px]"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t">
                <Button variant="outline">Save as Draft</Button>
                <Button className="gap-2 h-11 px-8">
                  <Save className="w-4 h-4" />
                  Post Project
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}