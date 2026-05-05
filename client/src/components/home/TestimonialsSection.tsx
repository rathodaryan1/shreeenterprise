import { testimonials } from "@/lib/data";
import { Star, Quote, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-padding bg-neutral-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#000_1.5px,transparent_1.5px)] [background-size:60px_60px]"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-24">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-3 text-primary">
              <Sparkles className="h-6 w-6" />
              <span className="text-xs font-black uppercase tracking-[0.4em]">Corporate Proof</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-black text-neutral-950 tracking-tighter leading-[0.95] uppercase">
              Trusted by <br /><span className="text-primary italic">Industrial</span> Giants.
            </h2>
            <p className="text-xl text-neutral-500 font-medium leading-relaxed max-w-2xl">
              Real-world performance audits from Gujarat's most critical facility managers and safety directors.
            </p>
          </div>
          <Link href="/testimonials">
            <Button size="lg" variant="outline" className="border-2 border-neutral-200 hover:border-primary hover:text-primary font-black px-10 py-8 text-lg rounded-2xl transition-all hover:-translate-y-1 group bg-white shadow-xl">
              View Success Stories <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-2" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {testimonials.slice(0, 3).map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>

        {/* Global Compliance Bar */}
        <div className="mt-24 pt-16 border-t border-neutral-200 flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
          <div className="font-black text-2xl text-neutral-950 tracking-tighter italic">ISO 9001:2015</div>
          <div className="font-black text-2xl text-neutral-950 tracking-tighter italic">NBC COMPLIANT</div>
          <div className="font-black text-2xl text-neutral-950 tracking-tighter italic">BIS CERTIFIED</div>
          <div className="font-black text-2xl text-neutral-950 tracking-tighter italic">MSME REGISTERED</div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: any }) {
  return (
    <div className="bg-white p-10 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.08)] border border-neutral-100 h-full flex flex-col relative group hover:-translate-y-2 transition-all duration-500 overflow-hidden">
      <div className="absolute top-10 right-10 text-neutral-50 opacity-10 group-hover:opacity-20 transition-opacity">
        <Quote size={80} />
      </div>
      
      <div className="flex space-x-1 mb-8">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={cn(
              "w-4 h-4 transition-transform group-hover:scale-110",
              i < Math.floor(testimonial.rating) ? "text-primary fill-primary" : "text-neutral-200"
            )}
            style={{ transitionDelay: `${i * 50}ms` }}
          />
        ))}
      </div>

      <blockquote className="text-neutral-600 text-lg font-medium leading-relaxed italic mb-10 flex-grow relative z-10">
        "{testimonial.content}"
      </blockquote>

      <div className="flex items-center pt-8 border-t border-neutral-50 relative z-10">
        <div className="w-14 h-14 bg-neutral-950 rounded-2xl mr-5 flex items-center justify-center text-white font-black text-xl shadow-2xl group-hover:bg-primary transition-colors duration-500">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <h4 className="font-black text-neutral-950 text-base uppercase tracking-tight">{testimonial.name}</h4>
          <p className="text-[10px] text-neutral-400 font-black uppercase tracking-widest mt-1">
            {testimonial.position} @ {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
}
