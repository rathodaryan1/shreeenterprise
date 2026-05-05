import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { companyInfo } from "@/lib/data";
import { useEffect } from "react";
import { ShieldCheck, Target, Eye, CheckCircle2, Sparkles, Award, History, Users } from "lucide-react";

export default function About() {
  useEffect(() => {
    document.title = "About Our Engineering Command - Shree Enterprise";
  }, []);

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-neutral-950 py-32 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:40px_40px]"></div>
        </div>
        <div className="container-custom relative z-10 space-y-8">
          <div className="inline-flex items-center space-x-3 text-primary mb-2">
            <Sparkles className="h-7 w-7" />
            <span className="text-xs font-black uppercase tracking-[0.4em]">Corporate Legacy</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.95] uppercase">
            Engineering <span className="text-primary italic">Safety</span> Since 2010.
          </h1>
          <p className="text-neutral-400 max-w-3xl mx-auto text-xl font-medium leading-relaxed">
            Shree Enterprise is the definitive benchmark for high-risk fire protection and industrial life-safety systems in Western India.
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
            <div className="relative">
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-neutral-100 rounded-[4rem] -z-10 animate-pulse"></div>
              <div className="aspect-square rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] bg-neutral-900 group relative">
                <img 
                  src="/Fire-extinguisher.jpg" 
                  alt="Fire safety installation excellence" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent opacity-60"></div>
                <div className="absolute bottom-12 left-12 right-12 space-y-4">
                  <div className="inline-flex items-center space-x-2 text-primary">
                    <History className="h-5 w-5" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em]">Operational History</span>
                  </div>
                  <h3 className="text-3xl font-black text-white uppercase tracking-tight">15+ Years of Command</h3>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 glass-card p-10 rounded-[2.5rem] border-white/40 max-w-[280px] shadow-2xl">
                <div className="flex items-center space-x-5 mb-4">
                  <div className="bg-primary p-3 rounded-2xl shadow-xl shadow-primary/30">
                    <Award className="text-white h-7 w-7" />
                  </div>
                  <span className="font-black text-neutral-950 text-xl tracking-tight">Tier-1 Elite</span>
                </div>
                <p className="text-neutral-400 text-sm font-bold uppercase tracking-widest leading-relaxed">Recognized as Bhavnagar's most reliable safety partner.</p>
              </div>
            </div>

            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-6xl font-black text-neutral-950 leading-[1.05] uppercase">Technical <span className="text-primary italic">Leadership</span> in Fire Protection.</h2>
                <p className="text-neutral-500 text-xl font-medium leading-relaxed">
                  Founded in 2010, Shree Enterprise was established with a singular mission: to eliminate catastrophic risk through engineered precision. We don't just sell equipment; we deploy critical defense systems for Gujarat's most vital infrastructure.
                </p>
                <div className="p-8 bg-neutral-50 rounded-[2rem] border-l-4 border-primary space-y-4 shadow-sm">
                  <p className="text-neutral-900 text-lg font-bold leading-relaxed italic">
                    "Our commitment is to ensure that every facility we protect remains a zero-risk environment for personnel and property alike."
                  </p>
                  <p className="text-neutral-400 text-xs font-black uppercase tracking-widest">— Technical Command Team</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: Target, title: "Our Mission", text: "To deliver mission-critical fire safety through elite engineering and Tier-1 hardware." },
                  { icon: Eye, title: "Our Vision", text: "To be the definitive safety standard for high-risk industrial zones across India." }
                ].map((item, i) => (
                  <div key={i} className="bg-neutral-50 p-8 rounded-[2rem] border border-neutral-100 group hover:bg-white hover:shadow-2xl transition-all duration-500">
                    <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl mb-6 group-hover:bg-primary transition-colors duration-500">
                      <item.icon className="text-primary h-7 w-7 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-black text-neutral-950 text-lg mb-3 uppercase tracking-[0.2em]">{item.title}</h3>
                    <p className="text-neutral-400 text-sm font-medium leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Values Grid */}
          <div className="bg-neutral-950 rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="text-center mb-24 space-y-6">
              <div className="inline-flex items-center space-x-3 text-primary mb-2">
                <Users className="h-6 w-6" />
                <span className="text-xs font-black uppercase tracking-[0.4em]">Operational DNA</span>
              </div>
              <h2 className="text-4xl md:text-7xl font-black tracking-tight uppercase leading-none text-white">Our Core <span className="text-primary italic">Values</span></h2>
              <p className="text-neutral-400 max-w-2xl mx-auto text-xl font-medium">The non-negotiable engineering protocols that dictate every decision we make.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
              {[
                { title: "Zero Compromise", desc: "Human life takes precedence over project margins. Always." },
                { title: "Certified Only", desc: "Exclusively deploying Tier-1, BIS and ISO-certified safety hardware." },
                { title: "Radical Integrity", desc: "Transparent engineering audits and multi-decade client trust." },
                { title: "Future Ready", desc: "Leading the transition to AI-driven fire detection and suppression." }
              ].map((value, i) => (
                <div key={i} className="space-y-6 group">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-primary transition-all duration-500 shadow-2xl group-hover:shadow-primary/30">
                    <CheckCircle2 className="text-white h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-black tracking-tight text-white group-hover:text-primary transition-colors uppercase">{value.title}</h3>
                  <p className="text-neutral-400 text-base font-medium leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom text-center space-y-12">
          <h2 className="text-4xl md:text-7xl font-black text-neutral-950 leading-tight uppercase">Join the <span className="text-primary italic">Safe</span> Majority.</h2>
          <p className="text-neutral-500 max-w-3xl mx-auto text-2xl font-medium leading-relaxed">Discuss your high-risk facility requirements with our senior safety advisors today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-8 pt-6">
            <Link href="/contact">
              <Button className="bg-primary hover:bg-red-700 text-white font-black px-12 py-8 text-lg rounded-2xl shadow-[0_20px_50px_rgba(255,0,0,0.3)] transition-all hover:-translate-y-1">
                Consult with our Team
              </Button>
            </Link>
            <Link href="/quote">
              <Button variant="outline" className="border-2 border-neutral-200 hover:border-primary hover:text-primary font-black px-12 py-8 text-lg rounded-2xl transition-all hover:bg-white shadow-xl">
                Technical Audit Request
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
