import ServiceCard from "@/components/services/ServiceCard";
import { services } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-neutral-50 -z-10 rounded-l-[5rem]"></div>
      
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-24">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-3 text-primary">
              <Sparkles className="h-6 w-6" />
              <span className="text-xs font-black uppercase tracking-[0.4em]">Operational Capabilities</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-black text-neutral-950 tracking-tighter leading-[0.95] uppercase">
              Elite Fire <br /><span className="text-primary italic">Defense</span> Systems.
            </h2>
            <p className="text-xl text-neutral-500 font-medium leading-relaxed max-w-2xl">
              From high-pressure hydrant engineering to AI-integrated detection protocols, we provide the definitive safety infrastructure for industrial Gujarat.
            </p>
          </div>
          <Link href="/services">
            <Button size="lg" className="bg-neutral-950 hover:bg-neutral-800 text-white font-black px-10 py-8 text-lg rounded-2xl shadow-2xl transition-all hover:-translate-y-1 group">
              View Technical Catalog <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-2" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className={cn(
                "animate-in fade-in slide-in-from-bottom-10 duration-1000 fill-mode-both",
                index >= 3 ? "hidden lg:block" : ""
              )}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <ServiceCard service={service} />
            </div>
          ))}
        </div>

        <div className="mt-24 pt-16 border-t border-neutral-100 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center space-x-6">
            <div className="bg-primary/10 p-4 rounded-2xl">
              <ShieldCheck className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="text-neutral-950 font-black text-lg uppercase tracking-tight">NBC & BIS Compliant</p>
              <p className="text-neutral-500 text-sm font-bold uppercase tracking-widest">Global Engineering Standards</p>
            </div>
          </div>
          <p className="text-neutral-400 font-bold text-sm max-w-md text-center md:text-right">
            All our systems are engineered to exceed National Building Code requirements and international safety benchmarks.
          </p>
        </div>
      </div>
    </section>
  );
}
