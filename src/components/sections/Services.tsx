import { motion } from "motion/react";
import { 
  Search, 
  BarChart3, 
  Share2, 
  Mail, 
  PenTool, 
  Zap,
  CheckCircle2
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "SEO Optimization",
    description: "Dominate search results and drive organic traffic with our advanced SEO strategies.",
    icon: Search,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Performance Ads",
    description: "High-converting PPC campaigns across Google, Meta, and LinkedIn to maximize ROI.",
    icon: BarChart3,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    title: "Social Media",
    description: "Build a loyal community and increase brand awareness through strategic social management.",
    icon: Share2,
    color: "text-pink-500",
    bg: "bg-pink-500/10",
  },
  {
    title: "Content Marketing",
    description: "Compelling storytelling and high-value content that establishes your brand authority.",
    icon: PenTool,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    title: "Email Marketing",
    description: "Personalized automation flows that nurture leads and drive repeat business.",
    icon: Mail,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
  {
    title: "AI Strategy",
    description: "Leverage the latest AI tools to automate your marketing and gain a competitive edge.",
    icon: Zap,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Services</h2>
          <p className="text-lg text-muted-foreground">
            We offer a comprehensive suite of digital marketing services designed to 
            help your business thrive in the digital age.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow bg-card/50 backdrop-blur-sm group">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl ${service.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <service.icon className={`w-6 h-6 ${service.color}`} />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-base pt-2">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {["Strategy", "Execution", "Reporting"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
