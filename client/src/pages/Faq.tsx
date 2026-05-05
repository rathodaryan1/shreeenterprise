import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useEffect, useState } from "react";
import { Search, HelpCircle, ArrowRight, FileText, ShieldAlert, Sparkles, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const faqCategories = [
  { id: "general", category: "General Inquiries" },
  { id: "compliance", category: "Compliance & Legal" },
  { id: "technical", category: "Technical Support" },
  { id: "amc", category: "Maintenance (AMC)" },
];

const faqs = [
  {
    category: "general",
    question: "What industrial areas does Shree Enterprise serve?",
    answer: "We primarily operate across Bhavnagar and the wider Gujarat industrial corridor, specializing in high-occupancy commercial and large-scale manufacturing facilities."
  },
  {
    category: "compliance",
    question: "Do you provide NBC (National Building Code) certification?",
    answer: "Yes, all our fire safety installations and audits are performed strictly as per NBC 2016 norms. We provide all necessary technical documentation required for local fire department and insurance approvals."
  },
  {
    category: "technical",
    question: "Can your alarm systems be integrated with smart factory protocols?",
    answer: "Our advanced detection systems are designed for bridging with Building Management Systems (BMS) and smart factory infrastructure, enabling real-time remote monitoring and automated suppression."
  },
  {
    category: "amc",
    question: "What is included in an Annual Maintenance Contract?",
    answer: "Our AMC packages include quarterly high-pressure testing, equipment audits, refill management, technical certifications, and 24/7 priority emergency response."
  }
];

export default function Faq() {
  const [activeCategory, setActiveCategory] = useState("general");

  useEffect(() => {
    document.title = "Technical Support & FAQ - Shree Enterprise";
  }, []);

  const filteredFaqs = faqs.filter(faq => faq.category === activeCategory);

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-neutral-950 py-32 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:40px_40px]"></div>
        </div>
        <div className="container-custom relative z-10 space-y-8">
          <div className="inline-flex items-center space-x-3 text-primary mb-2">
            <HelpCircle className="h-7 w-7" />
            <span className="text-xs font-black uppercase tracking-[0.4em]">Intelligence Base</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.95] uppercase">
            Technical <br /><span className="text-primary italic">Resource</span> Center.
          </h1>
          <p className="text-neutral-400 max-w-3xl mx-auto text-xl font-medium leading-relaxed">
            Direct answers to mission-critical fire safety questions, compliance mandates, and engineering protocols.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
            
            {/* Sidebar Categories */}
            <div className="lg:col-span-4 space-y-12">
              <div className="bg-neutral-50 p-10 rounded-[3rem] border border-neutral-100 shadow-2xl space-y-10">
                <h3 className="text-neutral-950 font-black text-xl uppercase tracking-tight flex items-center">
                  <FileText className="text-primary mr-4 h-7 w-7" /> Protocol Categories
                </h3>
                <div className="space-y-4">
                  {faqCategories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full flex items-center justify-between p-6 rounded-2xl transition-all duration-300 border ${
                        activeCategory === cat.id 
                          ? "bg-neutral-950 border-neutral-950 text-white shadow-xl translate-x-2" 
                          : "bg-white border-neutral-100 text-neutral-500 hover:border-primary hover:text-primary"
                      }`}
                    >
                      <span className="font-bold uppercase tracking-widest text-xs">{cat.category}</span>
                      <ArrowRight className={`h-4 w-4 transition-transform ${activeCategory === cat.id ? "translate-x-1" : "opacity-30"}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Compliance Box */}
              <div className="bg-primary/5 p-10 rounded-[3rem] border border-primary/10 relative overflow-hidden group shadow-2xl">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
                <div className="relative z-10 space-y-6">
                  <ShieldAlert className="text-primary h-12 w-12" />
                  <h4 className="font-black text-2xl text-neutral-950 uppercase tracking-tight leading-none">Compliance <br />Command</h4>
                  <p className="text-neutral-500 text-base font-medium leading-relaxed">
                    Failure to meet NBC-2016 safety standards can lead to legal liabilities. Ensure your facility is audited annually.
                  </p>
                </div>
              </div>
            </div>

            {/* Main Accordion */}
            <div className="lg:col-span-8 space-y-12">
              <div className="flex items-center space-x-4 mb-8">
                <div className="h-1.5 w-12 bg-primary rounded-full"></div>
                <h2 className="text-3xl font-black text-neutral-950 uppercase tracking-tighter">
                  {faqCategories.find(c => c.id === activeCategory)?.category}
                </h2>
              </div>
              
              <Accordion type="single" collapsible className="w-full space-y-8">
                {filteredFaqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`} 
                    className="border border-neutral-100 rounded-[3rem] px-10 bg-neutral-50 hover:bg-white hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] transition-all duration-500 overflow-hidden group"
                  >
                    <AccordionTrigger className="text-left font-black text-neutral-950 hover:no-underline py-10 text-xl tracking-tight group-data-[state=open]:text-primary">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-neutral-500 text-lg font-medium leading-relaxed pb-10">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              {/* Contact CTA */}
              <div className="bg-neutral-950 rounded-[4rem] p-12 md:p-20 text-white text-center relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:40px_40px]"></div>
                </div>
                <div className="relative z-10 space-y-10">
                  <div className="inline-flex items-center space-x-3 text-primary mb-2">
                    <MessageSquare className="h-6 w-6" />
                    <span className="text-xs font-black uppercase tracking-[0.4em]">Direct Support</span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Need technical <span className="text-primary italic">clarification?</span></h3>
                  <p className="text-neutral-500 max-w-xl mx-auto text-xl font-medium leading-relaxed">
                    Our senior engineers are available for immediate consultation and site audits.
                  </p>
                  <Link href="/contact">
                    <Button className="bg-primary hover:bg-red-700 text-white font-black px-12 py-8 text-lg rounded-2xl shadow-2xl transition-all hover:-translate-y-1">
                      Consult with Expert <ArrowRight className="ml-4 h-6 w-6" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}