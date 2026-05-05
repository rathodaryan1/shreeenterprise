import { useParams, Link, useLocation } from "wouter";
import { services, companyInfo } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ChevronLeft, PhoneCall, FileText, Calendar, CheckCircle2, ShieldCheck, ArrowRight, MessageSquare, AlertCircle, Sparkles, Target } from "lucide-react";
import { useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const getServiceFaqs = (serviceId: string) => {
  const commonFaqs = [
    {
      question: "How often should this system be maintained?",
      answer: "Professional high-pressure inspection and maintenance are recommended at least once annually. For high-occupancy industrial facilities, bi-annual checks are strictly required for NBC and insurance compliance."
    },
    {
      question: "Do you provide rapid emergency response services?",
      answer: "Yes, Shree Enterprise offers 24/7 technical emergency intervention for all industrial partners. Our rapid response team ensures your life-safety systems are restored within hours of a reported failure."
    }
  ];

  const serviceFaqs: Record<string, Array<{question: string, answer: string}>> = {
    "fire-hydrant": [
      {
        question: "What industrial standards do your hydrant systems meet?",
        answer: "Our fire hydrant systems are engineered to strictly comply with IS 13039 and IS 5290, ensuring maximum pressure ratings and reliable flow capacity for high-risk industrial zones."
      }
    ],
    "fire-alarm": [
      {
        question: "Can these systems integrate with smart building protocols?",
        answer: "Absolutely. Our advanced AI-integrated fire detection systems can be bridged with Building Management Systems (BMS) for centralized monitoring and automated emergency protocols."
      }
    ],
    "fire-extinguisher": [
      {
        question: "Do you provide certified refilling and NBC certification?",
        answer: "Yes, we provide certified industrial refilling for all extinguisher categories (ABC, CO2, Foam, Water) and issue valid, legal safety certificates required for fire department and insurance audits."
      }
    ],
  };

  return [...(serviceFaqs[serviceId] || []), ...commonFaqs];
};

const getComplianceInfo = (serviceId: string) => {
  const commonCompliance = "All installations are certified to National Building Code (NBC) 2016 requirements and relevant BIS specifications.";
  const serviceCompliance: Record<string, string> = {
    "fire-hydrant": "Complies with IS 13039 & IS 5290 high-pressure industrial hydrant standards.",
    "fire-alarm": "Certified to IS 2189 installation and AI-monitoring guidelines.",
    "fire-extinguisher": "Adheres to IS 15683 BIS portable high-risk equipment specifications.",
    "fire-sprinkler": "Complies with IS 15105 & NFPA 13 automatic suppression and deluge standards.",
    "designing": "Follows IS 7896 engineering consultancy and safety blueprint protocols.",
    "amc": "Fulfills IS 2190 maintenance, documentation, and digital audit mandates."
  };
  return serviceCompliance[serviceId] || commonCompliance;
};

export default function ServiceDetails() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const service = services.find(s => s.id === id);
  
  useEffect(() => {
    if (service) {
      document.title = `${service.title} - Professional Safety Engineering | Shree Enterprise`;
    } else {
      setLocation("/");
    }
  }, [service, setLocation]);
  
  if (!service) return null;
  
  const faqs = getServiceFaqs(service.id);
  const complianceInfo = getComplianceInfo(service.id);
  
  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb / Back Navigation */}
      <div className="bg-neutral-50 border-b border-neutral-100 py-6">
        <div className="container-custom">
          <Link href="/#services" className="inline-flex items-center text-neutral-400 hover:text-primary transition-all text-sm font-black uppercase tracking-[0.3em] group">
            <ChevronLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Technical Catalog
          </Link>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
            
            {/* Main Content Side */}
            <div className="lg:col-span-8 space-y-16">
              <div className="space-y-10">
                <div className="inline-flex items-center space-x-3 text-primary">
                  <Target className="h-6 w-6" />
                  <span className="text-xs font-black uppercase tracking-[0.4em]">Core Capability</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-black text-neutral-950 tracking-tighter leading-[1] uppercase">
                  {service.title}
                </h1>
                <div className="aspect-[21/9] rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] bg-neutral-100 group">
                  <img src={service.imageUrl} alt={service.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                </div>
              </div>

              <div className="space-y-10">
                <p className="text-2xl font-black text-neutral-950 leading-snug tracking-tight border-l-4 border-primary pl-8">{service.shortDescription}</p>
                <div className="prose prose-xl max-w-none text-neutral-500 font-medium leading-relaxed">
                  {service.description}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="bg-neutral-50 p-10 rounded-[3rem] border border-neutral-100 space-y-8 shadow-2xl">
                  <h3 className="text-2xl font-black text-neutral-950 flex items-center tracking-tight">
                    <CheckCircle2 className="text-primary mr-4 h-7 w-7" /> High-End Benefits
                  </h3>
                  <ul className="space-y-5">
                    {[
                      "NBC-2016 Compliant Engineering",
                      "Full Life-Cycle System Support",
                      "Tier-1 Industrial Components",
                      "Quarterly Compliance Audits",
                      "Legal Safety Certification"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start text-base text-neutral-600 font-bold">
                        <div className="h-2 w-2 rounded-full bg-primary mt-2 mr-4 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-primary/5 p-10 rounded-[3rem] border border-primary/10 space-y-8 relative overflow-hidden group shadow-2xl">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-150"></div>
                  <h3 className="text-2xl font-black text-neutral-950 flex items-center tracking-tight">
                    <ShieldCheck className="text-primary mr-4 h-7 w-7" /> Compliance Brief
                  </h3>
                  <p className="text-neutral-500 text-base font-medium leading-relaxed">
                    {complianceInfo}
                  </p>
                  <div className="pt-6 flex items-center text-xs font-black text-primary uppercase tracking-[0.3em]">
                    <AlertCircle className="mr-3 h-5 w-5" /> Official ISO Partner
                  </div>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="space-y-12 pt-12">
                <div className="flex items-center space-x-4">
                  <div className="h-1.5 w-12 bg-primary rounded-full"></div>
                  <h2 className="text-3xl font-black text-neutral-950 uppercase tracking-tighter">Technical FAQ</h2>
                </div>
                <Accordion type="single" collapsible className="w-full space-y-6">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="border border-neutral-100 rounded-[2.5rem] px-10 bg-neutral-50 hover:bg-white hover:shadow-2xl transition-all duration-500 overflow-hidden group">
                      <AccordionTrigger className="text-left font-black text-neutral-950 hover:no-underline py-8 text-xl tracking-tight group-data-[state=open]:text-primary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-neutral-500 text-lg font-medium leading-relaxed pb-8">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>

            {/* Sticky Sidebar CTAs */}
            <div className="lg:col-span-4 sticky top-32 space-y-12">
              <div className="bg-neutral-950 p-10 rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] text-white space-y-12 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-1000"></div>
                
                <div className="relative z-10 space-y-4">
                  <div className="inline-flex items-center space-x-2 text-primary">
                    <Sparkles className="h-5 w-5" />
                    <span className="text-xs font-black uppercase tracking-[0.6em]">Protocol Engineering</span>
                  </div>
                  <h3 className="text-4xl font-black tracking-tight leading-tight uppercase text-white">Request a <br /><span className="text-primary italic">Custom</span> Estimate.</h3>
                  <p className="text-neutral-300 text-lg font-medium leading-relaxed">Receive a detailed technical engineering quote within 24 business hours.</p>
                </div>

                <div className="space-y-6 relative z-10">
                  <Link href="/quote">
                    <Button className="w-full bg-primary hover:bg-red-700 text-white font-black h-24 rounded-[2rem] shadow-2xl shadow-primary/30 flex items-center justify-center text-2xl transition-all hover:-translate-y-1">
                      Start Quote Protocol <ArrowRight className="ml-4 h-7 w-7" />
                    </Button>
                  </Link>
                  <a href={`tel:+91${companyInfo.phone1}`} className="block">
                    <Button variant="outline" className="w-full bg-white/5 border-2 border-white/20 hover:bg-white/10 text-white font-black h-24 rounded-[2rem] flex items-center justify-center text-2xl transition-all">
                      <PhoneCall className="mr-4 h-7 w-7 text-primary" /> Urgent Consultant
                    </Button>
                  </a>
                </div>

                <div className="pt-10 border-t border-white/5 relative z-10 flex items-center justify-center space-x-12">
                  <div className="text-center group/stat">
                    <p className="text-white font-black text-3xl leading-none tracking-tighter transition-all group-hover/stat:text-primary">24/7</p>
                    <p className="text-xs uppercase font-black text-neutral-400 tracking-[0.4em] mt-3">Field Ops</p>
                  </div>
                  <div className="h-16 w-px bg-white/10"></div>
                  <div className="text-center group/stat">
                    <p className="text-white font-black text-3xl leading-none tracking-tighter transition-all group-hover/stat:text-primary">100%</p>
                    <p className="text-xs uppercase font-black text-neutral-400 tracking-[0.4em] mt-3">Compliance</p>
                  </div>
                </div>
              </div>

              {/* Consultation Card */}
              <div className="bg-neutral-50 p-10 rounded-[3rem] border border-neutral-100 space-y-8 shadow-2xl hover:bg-white transition-all duration-500 group">
                <div className="flex items-center space-x-4 text-neutral-950">
                  <MessageSquare className="h-8 w-8 text-primary group-hover:rotate-12 transition-transform" />
                  <h4 className="font-black text-xl uppercase tracking-tight">Need Audit?</h4>
                </div>
                <p className="text-neutral-500 text-base font-medium leading-relaxed">Our senior safety auditors are ready to conduct an on-site risk assessment for your facility.</p>
                <Link href="/contact" className="inline-flex items-center text-primary font-black hover:underline uppercase tracking-widest text-xs">
                  Schedule On-Site Visit <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
