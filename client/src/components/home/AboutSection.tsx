import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Target, Award, ArrowRight, Sparkles } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-neutral-50 -z-10 rounded-r-[5rem]"></div>
      
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-neutral-100 rounded-[4rem] -z-10 animate-pulse"></div>
            <div className="aspect-square rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] bg-neutral-900 group">
              <img 
                src="/Fire-extinguisher.jpg" 
                alt="Fire safety installation excellence" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
              />
            </div>
            
            {/* Trust overlay */}
            <div className="absolute -bottom-10 -right-10 glass-card p-10 rounded-[2.5rem] border-white/40 max-w-[300px] shadow-2xl">
              <div className="flex items-center space-x-5 mb-4">
                <div className="bg-primary p-3 rounded-2xl shadow-xl shadow-primary/30">
                  <ShieldCheck className="text-white h-7 w-7" />
                </div>
                <span className="font-black text-neutral-950 text-xl tracking-tight">Tier-1 Elite</span>
              </div>
              <p className="text-neutral-400 text-sm font-bold uppercase tracking-widest leading-relaxed">Recognized as Gujarat's most reliable safety partner.</p>
            </div>
          </div>

          <div className="space-y-12 animate-in fade-in slide-in-from-right-10 duration-1000 fill-mode-both">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-3 text-primary">
                <Sparkles className="h-6 w-6" />
                <span className="text-xs font-black uppercase tracking-[0.4em]">Corporate Legacy</span>
              </div>
              <h2 className="text-4xl md:text-7xl font-black text-neutral-950 leading-[0.95] uppercase">
                Engineering <br /><span className="text-primary italic">Absolute</span> Safety.
              </h2>
              <p className="text-xl text-neutral-500 font-medium leading-relaxed max-w-2xl">
                Founded in 2010, Shree Enterprise was established with a singular mission: to eliminate catastrophic risk through engineered precision. We don't just sell equipment; we deploy critical defense systems.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { icon: Target, title: "Precision", desc: "Surgical accuracy in every technical audit and deployment." },
                { icon: Award, title: "Compliance", desc: "100% adherence to NBC-2016 and international ISO mandates." }
              ].map((item, i) => (
                <div 
                  key={i} 
                  className="bg-neutral-50 p-8 rounded-[2rem] border border-neutral-100 group hover:bg-white hover:shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-bottom-10 duration-1000 fill-mode-both"
                  style={{ animationDelay: `${400 + i * 200}ms` }}
                >
                  <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl mb-6 group-hover:bg-primary transition-colors duration-500">
                    <item.icon className="text-primary h-7 w-7 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-black text-neutral-950 text-lg mb-2 uppercase tracking-widest">{item.title}</h3>
                  <p className="text-neutral-400 text-sm font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-8 pt-6">
              <Link href="/about">
                <Button className="bg-neutral-950 hover:bg-neutral-800 text-white font-black px-12 py-8 text-lg rounded-2xl shadow-2xl transition-all hover:-translate-y-1">
                  Read Our Legacy
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="border-2 border-neutral-200 hover:border-primary hover:text-primary font-black px-12 py-8 text-lg rounded-2xl transition-all hover:bg-white shadow-xl group">
                  Consult Experts <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
