import { galleryItems } from "@/lib/data";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Search, Sparkles } from "lucide-react";

export default function GallerySection() {
  return (
    <section id="gallery" className="section-padding bg-neutral-950 relative overflow-hidden">
      {/* Abstract background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:40px_40px]"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-24">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-3 text-primary">
              <Sparkles className="h-6 w-6" />
              <span className="text-xs font-black uppercase tracking-[0.4em]">Global Portfolio</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-[0.95] uppercase">
              Proven <span className="text-primary italic">Precision</span> in the Field.
            </h2>
            <p className="text-xl text-neutral-200 font-medium leading-relaxed max-w-2xl">
              A visual audit of Gujarat's most secure industrial environments, protected by Shree Enterprise engineering.
            </p>
          </div>
          <Link href="/gallery">
            <Button size="lg" variant="outline" className="bg-white/5 border-2 border-white/20 hover:bg-white/10 text-white font-black px-10 py-8 text-lg rounded-2xl transition-all hover:-translate-y-1 group">
              View All Projects <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-2" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {galleryItems.slice(0, 6).map((item, index) => (
            <div 
              key={item.id} 
              className={`group relative overflow-hidden rounded-[3rem] bg-neutral-900 shadow-2xl h-[600px] animate-in fade-in zoom-in-95 duration-1000 fill-mode-both`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:opacity-30" 
              />
              
              {/* Default Gradient Overlay for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>

              {/* Hover/Default Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-10 transition-all duration-500">
                <div className="bg-primary p-4 rounded-2xl w-fit mb-6 shadow-xl translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <Search className="text-white h-6 w-6" />
                </div>
                <div className="transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-3xl font-black text-white mb-4 uppercase tracking-tight">{item.title}</h3>
                  <p className="text-neutral-300 text-sm font-bold uppercase tracking-[0.2em] leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <p className="text-neutral-400 font-black text-sm uppercase tracking-[0.5em]">
            Trusted by 500+ Industrial Entities
          </p>
        </div>
      </div>
    </section>
  );
}
