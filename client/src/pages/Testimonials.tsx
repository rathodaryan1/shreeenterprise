import { testimonials } from "@/lib/data";
import { Star, Quote, ShieldCheck, Award, CheckCircle2, Sparkles } from "lucide-react";
import { useEffect } from "react";

export default function Testimonials() {
  // Set the page title
  useEffect(() => {
    document.title = "Client Success Stories - Shree Enterprise";
  }, []);

  return (
    <div className="bg-white min-h-screen">
      {/* Header Section */}
      <section className="bg-neutral-950 py-32 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:40px_40px]"></div>
        </div>
        <div className="container-custom relative z-10 space-y-8">
          <div className="inline-flex items-center space-x-3 text-primary mb-2">
            <Sparkles className="h-7 w-7" />
            <span className="text-xs font-black uppercase tracking-[0.4em]">Corporate Proof</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.95] uppercase">
            Trusted by <br /><span className="text-primary italic">Industrial</span> Leaders.
          </h1>
          <p className="text-neutral-400 max-w-3xl mx-auto text-xl font-medium leading-relaxed">
            Real-world performance reviews from Gujarat's most critical infrastructure managers and safety directors.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          {/* Featured Testimonial */}
          <div className="bg-neutral-950 rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden max-w-6xl mx-auto mb-32 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-10">
                <Quote className="text-primary h-20 w-20 opacity-50" />
                <p className="text-3xl md:text-4xl font-black italic leading-[1.2] tracking-tight">
                  "Shree Enterprise transformed our facility's safety infrastructure. Their technical precision and compliance knowledge are unmatched in the region."
                </p>
                <div className="flex items-center space-x-6">
                  <div className="h-16 w-16 rounded-2xl bg-neutral-800 border border-white/10 flex items-center justify-center">
                    <span className="text-primary font-black text-2xl">VM</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-black uppercase tracking-tight">Vijay Mehta</h4>
                    <p className="text-neutral-500 font-bold text-sm uppercase tracking-widest">Director, Mehta Manufacturing</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: ShieldCheck, label: "Compliance", val: "100%" },
                  { icon: Award, label: "Safety Rating", val: "Elite" },
                  { icon: CheckCircle2, label: "Response", val: "24/7" },
                  { icon: Star, label: "Satisfaction", val: "4.9/5" }
                ].map((stat, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-[2rem] text-center space-y-3 group hover:bg-primary/10 transition-colors">
                    <stat.icon className="text-primary h-8 w-8 mx-auto" />
                    <p className="text-2xl font-black tracking-tighter">{stat.val}</p>
                    <p className="text-[10px] uppercase font-black text-neutral-500 tracking-[0.3em]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-neutral-50 p-12 rounded-[3.5rem] border border-neutral-100 hover:bg-white hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] transition-all duration-500 group relative">
                <div className="absolute top-10 right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote size={60} />
                </div>
                <div className="flex mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-5 h-5 transition-transform group-hover:scale-110",
                        i < Math.floor(testimonial.rating) ? "text-primary fill-primary" : "text-neutral-200"
                      )}
                      style={{ transitionDelay: `${i * 50}ms` }}
                    />
                  ))}
                </div>
                <p className="text-xl font-medium text-neutral-600 italic leading-relaxed mb-10">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-6 border-t border-neutral-200/50 pt-10">
                  <div className="w-14 h-14 bg-neutral-950 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-neutral-950 uppercase tracking-tight">{testimonial.name}</h4>
                    <p className="text-neutral-400 text-xs font-black uppercase tracking-widest">{testimonial.position}, {testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Industry Certifications */}
        <div className="container-custom border-t border-neutral-100 pt-32 mt-32">
          <p className="text-center text-neutral-400 text-[10px] font-black uppercase tracking-[0.5em] mb-16">Global Engineering Standards Compliance</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="font-black text-3xl text-neutral-950 tracking-tighter italic">ISO 9001:2015</div>
            <div className="font-black text-3xl text-neutral-950 tracking-tighter italic">NBC COMPLIANT</div>
            <div className="font-black text-3xl text-neutral-950 tracking-tighter italic">BIS CERTIFIED</div>
            <div className="font-black text-3xl text-neutral-950 tracking-tighter italic">MSME REGISTERED</div>
          </div>
        </div>
      </section>
    </div>
  );
}