import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, PhoneCall, ShieldCheck, Award, Target } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[95vh] flex items-center bg-neutral-950 overflow-hidden">
      {/* Background Visuals */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/fire-fighting-piping-system-design-7.jpg')] bg-cover bg-center opacity-30 grayscale scale-105 animate-slow-zoom"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/90 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent"></div>
        
        {/* Abstract pattern overlay */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:40px_40px]"></div>
        </div>
      </div>

      <div className="container-custom relative z-10 pt-20">
        <div className="max-w-4xl space-y-12">
          {/* Badge */}
          <div className="inline-flex items-center space-x-3 text-primary animate-fade-in">
            <div className="h-px w-12 bg-primary"></div>
            <span className="text-xs font-black uppercase tracking-[0.4em]">Industrial Safety Command</span>
          </div>

          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-[0.9] uppercase animate-slide-up">
              Secure <br />
              <span className="text-primary italic">Absolute</span> <br />
              Protection.
            </h1>
            <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl font-medium leading-relaxed animate-fade-in delay-300">
              Gujarat's leading technical authority in high-pressure fire suppression and mission-critical safety engineering since 2010.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8 pt-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 fill-mode-both delay-500">
            <Link href="/quote" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-red-700 text-white font-black px-12 py-9 text-xl rounded-2xl shadow-[0_20px_50px_rgba(255,0,0,0.3)] transition-all hover:-translate-y-1 group">
                Request Quote Protocol <ArrowRight className="ml-4 h-6 w-6 transition-transform group-hover:translate-x-2" />
              </Button>
            </Link>
            <a href="tel:+917383740616" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/5 border-2 border-white/40 hover:bg-white/10 text-white font-black px-12 py-9 text-xl rounded-2xl transition-all hover:border-primary shadow-xl">
                <PhoneCall className="mr-4 h-6 w-6 text-primary" /> Rapid Response
              </Button>
            </a>
          </div>

          {/* Stats/Trust Bar */}
          <div className="pt-16 grid grid-cols-2 md:grid-cols-3 gap-12 border-t border-white/5">
            {[
              { icon: Target, val: "15+", label: "Operational Years" },
              { icon: Award, val: "500+", label: "Industrial Audits" },
              { icon: ShieldCheck, val: "100%", label: "NBC Compliance", hideMobile: true }
            ].map((stat, i) => (
              <div 
                key={i} 
                className={`space-y-2 group animate-in fade-in slide-in-from-left-10 duration-1000 fill-mode-both ${stat.hideMobile ? "hidden md:block" : ""}`}
                style={{ animationDelay: `${800 + i * 200}ms` }}
              >
                <div className="flex items-center space-x-3">
                  <stat.icon className="text-primary h-6 w-6 group-hover:scale-125 transition-transform" />
                  <p className="text-3xl font-black text-white tracking-tighter">{stat.val}</p>
                </div>
                <p className="text-neutral-400 text-xs font-black uppercase tracking-[0.4em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
        <div className="w-px h-16 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
}
