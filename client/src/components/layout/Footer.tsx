import { Link } from "wouter";
import { companyInfo, services } from "@/lib/data";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  Flame,
  Globe,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-white/5 pt-32 pb-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-24">
          
          {/* Company Bio */}
          <div className="space-y-10">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/20 transition-transform group-hover:rotate-12">
                <Flame className="h-7 w-7 text-white fill-white" />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter uppercase italic">Shree <span className="text-primary">Enterprise</span></span>
            </Link>
            <p className="text-neutral-500 text-lg font-medium leading-relaxed">
              Gujarat's definitive authority in industrial fire protection engineering and mission-critical life-safety infrastructure since 2010.
            </p>
            <div className="flex space-x-5">
              {[
                { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61578604954135&mibextid=ZbWKwL" },
                { icon: Twitter, href: "https://x.com/shreefiresafety" },
                { icon: Instagram, href: "https://www.instagram.com/shreeenterprisebhavnagar" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/shreeesnterprisebhavnagar/" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-white/5 p-4 rounded-[1.2rem] border border-white/10 transition-all duration-500 hover:text-primary hover:bg-white/10 hover:border-primary hover:-translate-y-1 shadow-2xl`}
                >
                  <social.icon size={22} />
                </a>
              ))}
            </div>
          </div>

          {/* Core Capabilities */}
          <div className="space-y-10">
            <h3 className="text-white font-black text-sm uppercase tracking-[0.4em] flex items-center">
              <span className="h-px w-8 bg-primary mr-4"></span> Capabilities
            </h3>
            <ul className="space-y-5">
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link 
                    href={`/services/${service.id}`}
                    className="text-neutral-500 hover:text-primary transition-all flex items-center group text-base font-bold tracking-tight"
                  >
                    <ArrowRight className="mr-3 h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tactical Links */}
          <div className="space-y-10">
            <h3 className="text-white font-black text-sm uppercase tracking-[0.4em] flex items-center">
              <span className="h-px w-8 bg-primary mr-4"></span> Resource Center
            </h3>
            <ul className="space-y-5">
              {[
                { name: "Global Portfolio", href: "/gallery" },
                { name: "About Command", href: "/about" },
                { name: "Technical FAQ", href: "/faq" },
                { name: "Success Stories", href: "/testimonials" },
                { name: "Request Protocol", href: "/quote" }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-neutral-500 hover:text-primary transition-all flex items-center group text-base font-bold tracking-tight"
                  >
                    <ArrowRight className="mr-3 h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Operational Hub */}
          <div className="space-y-10">
            <h3 className="text-white font-black text-sm uppercase tracking-[0.4em] flex items-center">
              <span className="h-px w-8 bg-primary mr-4"></span> Operational Hub
            </h3>
            <div className="space-y-8">
              <div className="flex items-start group">
                <div className="bg-white/5 p-3.5 rounded-[1.2rem] border border-white/10 mr-5 group-hover:bg-primary/20 group-hover:border-primary transition-all duration-500 shadow-2xl">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <p className="text-neutral-500 text-sm font-bold leading-relaxed transition-colors group-hover:text-neutral-300">
                  {companyInfo.address}
                </p>
              </div>
              <div className="flex items-start group">
                <div className="bg-white/5 p-3.5 rounded-[1.2rem] border border-white/10 mr-5 group-hover:bg-primary/20 group-hover:border-primary transition-all duration-500 shadow-2xl">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <a 
                  href={`tel:+91${companyInfo.phone1}`} 
                  className="text-neutral-500 hover:text-white font-black text-lg transition-colors"
                >
                  +91 {companyInfo.phone1}
                </a>
              </div>
              <div className="flex items-start group">
                <div className="bg-white/5 p-3.5 rounded-[1.2rem] border border-white/10 mr-5 group-hover:bg-primary/20 group-hover:border-primary transition-all duration-500 shadow-2xl">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <a 
                  href={`mailto:${companyInfo.email}`} 
                  className="text-neutral-500 hover:text-white font-bold text-sm transition-colors break-all"
                >
                  {companyInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Global Footer Bottom */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center space-x-6 text-[10px] font-black text-neutral-600 uppercase tracking-[0.5em]">
            <span>&copy; {currentYear} Shree Enterprise</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">All Rights Reserved</span>
          </div>
          
          <div className="flex items-center space-x-10 text-[10px] font-black text-neutral-600 uppercase tracking-[0.4em]">
            <Link href="/privacy" className="hover:text-primary transition-colors">Safety Protocol</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>

          <div className="flex items-center space-x-3 text-neutral-800">
            <Globe className="h-4 w-4" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">HQ: Bhavnagar, Gujarat</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
