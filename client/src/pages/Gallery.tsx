import { galleryItems } from "@/lib/data";
import { useEffect } from "react";
import { Camera, Search, ArrowRight, ShieldCheck, Hammer, Activity, ClipboardCheck, Sparkles, Target, Layers } from "lucide-react";

export default function Gallery() {
  useEffect(() => {
    document.title = "Industrial Project Portfolio - Shree Enterprise";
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
            <Camera className="h-7 w-7" />
            <span className="text-xs font-black uppercase tracking-[0.4em]">Project Showcase</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.95] uppercase">
            Industrial <span className="text-primary italic">Excellence</span> in Action.
          </h1>
          <p className="text-neutral-400 max-w-3xl mx-auto text-xl font-medium leading-relaxed">
            A comprehensive visual audit of our high-pressure fire safety installations across Gujarat's most critical infrastructure.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {galleryItems.map((item, index) => (
              <div key={item.id} className="group relative overflow-hidden rounded-[3.5rem] bg-neutral-950 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] h-[600px]">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:opacity-30" 
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-10 translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                  <div className="bg-primary p-4 rounded-2xl w-fit mb-6 shadow-2xl shadow-primary/40">
                    <Search className="text-white h-7 w-7" />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-4 uppercase tracking-tight">{item.title}</h3>
                  <p className="text-neutral-300 text-base font-medium leading-relaxed mb-8">{item.description}</p>
                  <div className="flex items-center text-primary text-xs font-black uppercase tracking-[0.3em] group-hover:translate-x-2 transition-transform">
                    Audit Project Details <ArrowRight className="ml-3 h-5 w-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Installation Process */}
      <section className="section-padding bg-neutral-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:40px_40px]"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="text-center mb-32 space-y-8">
            <div className="inline-flex items-center space-x-3 text-primary mb-2">
              <Layers className="h-6 w-6" />
              <span className="text-xs font-black uppercase tracking-[0.4em]">Operational Workflow</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tight leading-none">Engineering <span className="text-primary italic">Process</span></h2>
            <p className="text-neutral-500 max-w-2xl mx-auto text-xl font-medium leading-relaxed">From initial risk assessment to final life-safety certification, we follow an elite industrial protocol.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 relative">
            {/* Desktop Connector Line */}
            <div className="hidden lg:block absolute top-12 left-0 w-full h-px bg-white/5 -z-10"></div>

            {[
              { icon: Target, title: "Audit", desc: "Surgical site assessment and risk factor identification." },
              { icon: Hammer, title: "Design", desc: "Custom engineering as per NBC & ISO-9001 blueprints." },
              { icon: Activity, title: "Execute", desc: "Precision deployment by certified field engineers." },
              { icon: ClipboardCheck, title: "Certify", desc: "Rigorous stress testing and safety legal delivery." }
            ].map((step, i) => (
              <div key={i} className="text-center group">
                <div className="w-24 h-24 bg-neutral-900 border border-white/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 group-hover:bg-primary transition-all duration-700 shadow-2xl group-hover:shadow-primary/30">
                  <step.icon className="h-10 w-10 text-primary group-hover:text-white transition-colors" />
                </div>
                <div className="space-y-4">
                  <span className="text-primary text-xs font-black uppercase tracking-[0.4em]">Phase 0{i+1}</span>
                  <h3 className="text-2xl font-black uppercase tracking-tight group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-neutral-500 text-base font-medium leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-16 text-center">
            {[
              { value: "500+", label: "Elite Projects" },
              { value: "15+", label: "Years Command" },
              { value: "100%", label: "Legal Compliance" },
              { value: "24/7", label: "Mission Support" }
            ].map((stat, i) => (
              <div key={i} className="space-y-4 group">
                <p className="text-5xl md:text-7xl font-black text-neutral-950 tracking-tighter group-hover:text-primary transition-colors">{stat.value}</p>
                <div className="h-1 w-12 bg-primary mx-auto rounded-full group-hover:w-24 transition-all duration-700"></div>
                <p className="text-neutral-500 text-[10px] font-black uppercase tracking-[0.4em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
