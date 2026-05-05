import { Link } from "wouter";
import { Service } from "@/lib/data";
import { ArrowRight, Flame, Bell, Droplets, PencilRuler, ClipboardCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: Service;
}

const iconMap: Record<string, any> = {
  "fire-extinguisher": Flame,
  "bell": Bell,
  "cylinder": Zap,
  "droplets": Droplets,
  "pencil-ruler": PencilRuler,
  "clipboard-check": ClipboardCheck,
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Flame;

  return (
    <div 
      className="group bg-white rounded-[2rem] shadow-xl border border-neutral-100 overflow-hidden transition-all duration-700 hover:shadow-[0_40px_80px_-15px_rgba(198,40,40,0.15)] hover:border-primary/30 hover:-translate-y-3 flex flex-col h-full"
    >
      {/* Image Container with Zoom */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={service.imageUrl} 
          alt={service.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Floating Icon */}
        <div className="absolute top-6 left-6 bg-white p-4 rounded-2xl shadow-2xl transform -translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
          <Icon className="text-primary h-6 w-6" />
        </div>
      </div>

      {/* Content */}
      <div className="p-10 flex flex-col flex-grow">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-2xl font-black text-neutral-950 group-hover:text-primary transition-colors leading-tight tracking-tight">
            {service.title}
          </h3>
        </div>
        
        <p className="text-neutral-500 text-base font-medium leading-relaxed mb-8 flex-grow">
          {service.shortDescription}
        </p>
        
        <div className="pt-6 border-t border-neutral-100 flex items-center justify-between">
          <Link 
            href={`/services/${service.id}`}
            className="inline-flex items-center text-primary font-black text-sm hover:underline group/link"
          >
            Deep Technical View 
            <ArrowRight className="ml-2 h-4 w-4 transform group-hover/link:translate-x-1 transition-transform" />
          </Link>
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-400 bg-neutral-50 px-3 py-1 rounded-full">
            Certified
          </span>
        </div>
      </div>
    </div>
  );
}
