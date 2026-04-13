import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechBloom",
    content: "Nexus Digital transformed our online presence. Our organic traffic increased by 200% in just six months. Their AI-driven approach is truly revolutionary.",
    avatar: "https://picsum.photos/seed/sarah/100/100",
  },
  {
    name: "Michael Chen",
    role: "Founder, EcoStore",
    content: "The ROI we've seen from their performance ads is incredible. They don't just run ads; they build a comprehensive growth engine.",
    avatar: "https://picsum.photos/seed/michael/100/100",
  },
  {
    name: "Elena Rodriguez",
    role: "Marketing Director, SwiftSaaS",
    content: "Working with Nexus is like having an elite in-house team. Their content strategy established us as thought leaders in our industry.",
    avatar: "https://picsum.photos/seed/elena/100/100",
  },
];

const caseStudies = [
  {
    title: "300% Revenue Growth for E-commerce Giant",
    category: "Performance Marketing",
    image: "https://picsum.photos/seed/growth/800/600",
  },
  {
    title: "Dominating the SaaS Market with Content",
    category: "Content Strategy",
    image: "https://picsum.photos/seed/saas/800/600",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-12">What Our Clients Say</h2>
            <div className="space-y-8">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="border-none bg-muted/50 relative">
                    <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10" />
                    <CardContent className="p-8">
                      <div className="flex gap-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                        ))}
                      </div>
                      <p className="text-lg mb-6 italic">"{t.content}"</p>
                      <div className="flex items-center gap-4">
                        <img 
                          src={t.avatar} 
                          alt={t.name} 
                          className="w-12 h-12 rounded-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h4 className="font-bold">{t.name}</h4>
                          <p className="text-sm text-muted-foreground">{t.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-12">Success Stories</h2>
            <div className="space-y-8">
              {caseStudies.map((cs, i) => (
                <motion.div
                  key={cs.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-video rounded-3xl overflow-hidden mb-6">
                    <img 
                      src={cs.image} 
                      alt={cs.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                      <span className="text-primary font-bold text-sm uppercase tracking-widest mb-2">{cs.category}</span>
                      <h3 className="text-white text-2xl font-bold">{cs.title}</h3>
                    </div>
                  </div>
                </motion.div>
              ))}
              <Button variant="outline" className="w-full h-14 rounded-2xl text-lg">
                View All Case Studies
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
