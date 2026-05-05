import { ShieldCheck, Zap, Users, Clock, Sparkles } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Legal Compliance",
      desc: "Every installation is engineered to exceed NBC-2016 and local Fire Department mandates."
    },
    {
      icon: Zap,
      title: "Rapid Deployment",
      desc: "Our strategic logistics network ensures rapid equipment mobilization across industrial Gujarat."
    },
    {
      icon: Users,
      title: "Expert Command",
      desc: "Led by senior safety engineers with over 15 years of technical field experience."
    },
    {
      icon: Clock,
      title: "Mission Support",
      desc: "24/7 technical emergency intervention and proactive maintenance protocols."
    }
  ];

  return (
    <section className="section-padding bg-neutral-950 text-white overflow-hidden relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:40px_40px]"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-24 space-y-6">
          <div className="inline-flex items-center space-x-3 text-primary">
            <Sparkles className="h-6 w-6" />
            <span className="text-xs font-black uppercase tracking-[0.4em]">The Shree Standard</span>
          </div>
          <h2 className="text-4xl md:text-7xl font-black tracking-tight uppercase leading-[0.95] text-white">
            Why Industrial <br /><span className="text-primary italic">Leaders</span> Choose Us.
          </h2>
          <p className="text-neutral-300 max-w-2xl mx-auto text-xl font-medium leading-relaxed">
            We deliver more than equipment; we provide the definitive engineering benchmark for Gujarat's safety infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, i) => (
            <div 
              key={i} 
              className={`space-y-8 group animate-in fade-in slide-in-from-bottom-10 duration-1000 fill-mode-both`}
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center transition-all duration-700 group-hover:bg-primary group-hover:border-primary shadow-2xl group-hover:shadow-[0_0_30px_rgba(198,40,40,0.4)]">
                <feature.icon className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-500" />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-black uppercase tracking-tight text-white group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-neutral-200 leading-relaxed text-base font-medium">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
