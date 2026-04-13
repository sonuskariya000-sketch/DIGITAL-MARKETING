import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Loader2, Send } from "lucide-react";
import { generateMarketingAudit } from "@/lib/gemini";
import ReactMarkdown from "react-markdown";

export default function AIAudit() {
  const [url, setUrl] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url || !businessType) return;

    setLoading(true);
    const auditResult = await generateMarketingAudit(url, businessType);
    setResult(auditResult);
    setLoading(false);
  };

  return (
    <section id="ai-audit" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-primary/5 -skew-y-6 origin-top-left -z-10" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Free AI Marketing Audit</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Get Your AI-Powered Strategy</h2>
            <p className="text-lg text-muted-foreground">
              Enter your business details below and our AI will generate a custom 
              marketing audit for you in seconds.
            </p>
          </div>

          <Card className="border-none shadow-2xl bg-card/80 backdrop-blur-md">
            <CardHeader>
              <CardTitle>Marketing Audit Generator</CardTitle>
              <CardDescription>No credit card required. Just pure insights.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAudit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Website URL or Context</label>
                    <Input 
                      placeholder="e.g. nexusdigital.com" 
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Business Type</label>
                    <Input 
                      placeholder="e.g. E-commerce, Local Service" 
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg rounded-xl"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      Generate Audit
                      <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>

              <AnimatePresence>
                {result && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-8 p-6 rounded-xl bg-muted/50 border border-border overflow-hidden"
                  >
                    <div className="prose prose-invert max-w-none">
                      <ReactMarkdown>{result}</ReactMarkdown>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
