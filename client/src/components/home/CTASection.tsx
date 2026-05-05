import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { companyInfo } from "@/lib/data";
import { PhoneCall, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="section-padding bg-neutral-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 -skew-x-12 translate-x-1/3"></div>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:40px_40px]"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="max-w-4xl space-y-12">
          <div className="inline-flex items-center space-x-3 text-primary">
            <Sparkles className="h-7 w-7" />
            <span className="text-xs font-black uppercase tracking-[0.4em]">Mission Critical Deployment</span>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-4xl md:text-7xl font-black text-white leading-[0.95] uppercase tracking-tighter">
              Secure Your <br /> <span className="text-primary italic">Industrial</span> Perimeter.
            </h2>
            <p className="text-xl md:text-2xl text-neutral-400 font-medium leading-relaxed max-w-2xl">
              Don't wait for a failure. Discussion with Gujarat's elite safety engineers is only one click away.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8 pt-6">
            <Link href="/quote" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-red-700 text-white font-black px-12 py-9 text-xl rounded-2xl shadow-[0_20px_50px_rgba(255,0,0,0.3)] transition-all hover:-translate-y-1 group">
                Request Protocol Audit <ArrowRight className="ml-4 h-6 w-6 transition-transform group-hover:translate-x-2" />
              </Button>
            </Link>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/5 border-2 border-white/20 hover:bg-white/10 text-white font-black px-12 py-9 text-xl rounded-2xl transition-all">
                <PhoneCall className="mr-4 h-6 w-6 text-primary" /> Technical Consultation
              </Button>
            </Link>
          </div>

          <div className="pt-16 border-t border-white/5 flex items-center space-x-6">
            <div className="bg-primary/20 p-3 rounded-xl">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <p className="text-neutral-400 font-black text-xs uppercase tracking-[0.5em]">
              All installations certified to NBC-2016 & IS-7896 Blueprints
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
