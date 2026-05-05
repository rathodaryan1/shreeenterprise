import ContactSection from "@/components/home/ContactSection";
import { useEffect } from "react";
import { Sparkles } from "lucide-react";

export default function Contact() {
  // Set the page title
  useEffect(() => {
    document.title = "Contact Our Engineering Team - Shree Enterprise";
  }, []);

  return (
    <div className="bg-white">
      <section className="bg-neutral-950 py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:40px_40px]"></div>
        </div>
        <div className="container-custom relative z-10 text-center space-y-8">
          <div className="inline-flex items-center space-x-3 text-primary mb-2">
            <Sparkles className="h-7 w-7" />
            <span className="text-xs font-black uppercase tracking-[0.4em]">Global Operations</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.95]">
            Secure Your <span className="text-primary italic">Facility</span> Today.
          </h1>
          <p className="text-neutral-400 max-w-3xl mx-auto text-xl font-medium leading-relaxed">
            Direct access to our senior safety engineering team. We are ready to deploy Gujarat's most advanced fire protection protocols for your industrial assets.
          </p>
        </div>
      </section>
      
      <div className="section-padding">
        <ContactSection />
      </div>
    </div>
  );
}
