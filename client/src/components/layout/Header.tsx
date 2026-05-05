import { useState, useEffect } from "react";
import { Link, useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { services } from "@/lib/data";
import { Menu, X, ChevronDown, PhoneCall } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { scrollToSection } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [, setLocation] = useLocation();
  const [isHome] = useRoute("/");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleNavigation = (path: string) => {
    setMobileMenuOpen(false);
    if (isHome && path.startsWith("#")) {
      scrollToSection(path.substring(1));
    } else {
      setLocation(path);
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Gallery", path: "/gallery" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header 
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-500",
        isScrolled 
          ? "bg-white/90 backdrop-blur-xl py-3 shadow-2xl border-b border-neutral-100" 
          : "bg-white py-6"
      )}
    >
      <div className="container-custom flex justify-between items-center">
        {/* Logo */}
        <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center">
          <Logo className={cn("transition-all duration-500 w-auto", isScrolled ? "h-10 md:h-12" : "h-12 md:h-14")} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-10">
          <Link
            href="/"
            className="text-sm font-bold text-neutral-600 hover:text-primary transition-all hover:-translate-y-0.5"
            onClick={() => handleNavigation("/")}
          >
            Home
          </Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center text-sm font-bold text-neutral-600 hover:text-primary transition-all hover:-translate-y-0.5 group">
                Services <ChevronDown className="ml-1 h-4 w-4 group-hover:rotate-180 transition-transform duration-300" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64 p-3 glass-card rounded-2xl border-neutral-100 mt-2">
              {services.map((service) => (
                <DropdownMenuItem key={service.id} asChild>
                  <Link
                    href={`/services/${service.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full cursor-pointer py-3 px-4 hover:bg-primary/5 rounded-xl transition-colors font-semibold text-neutral-700 hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {navLinks.slice(1).map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className="text-sm font-bold text-neutral-600 hover:text-primary transition-all hover:-translate-y-0.5"
              onClick={() => handleNavigation(link.path)}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center space-x-6">
          <a 
            href="tel:+91XXXXXXXXXX" 
            className="flex items-center text-neutral-700 hover:text-primary font-extrabold text-sm transition-all hover:scale-105"
          >
            <PhoneCall className="mr-2 h-5 w-5 text-primary" />
            <span>Support</span>
          </a>
          <Link href="/quote">
            <Button className="bg-primary hover:bg-red-700 text-white font-extrabold px-8 py-6 rounded-xl btn-premium">
              Request Quote
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden text-neutral-800 hover:bg-neutral-100 rounded-xl h-12 w-12"
          onClick={toggleMobileMenu}
        >
          {mobileMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </Button>
      </div>

      {/* Mobile Navigation */}
      <div 
        className={cn(
          "lg:hidden absolute top-full left-0 w-full bg-white border-t border-neutral-50 shadow-2xl transition-all duration-500 origin-top overflow-hidden",
          mobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        )}
      >
        <nav className="p-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className="block py-4 px-5 text-base font-extrabold text-neutral-800 hover:bg-neutral-50 hover:text-primary rounded-2xl transition-all"
              onClick={() => handleNavigation(link.path)}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="pt-2">
            <div className="px-5 py-3 font-extrabold text-neutral-800 flex items-center justify-between">
              Our Services
            </div>
            <div className="pl-6 space-y-2 pb-4">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  className="block py-3 px-4 text-neutral-600 hover:text-primary font-bold hover:bg-neutral-50 rounded-xl transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-neutral-100">
            <a 
              href="tel:+91XXXXXXXXXX"
              className="flex items-center justify-center py-5 rounded-2xl bg-neutral-50 text-neutral-800 font-extrabold border border-neutral-200 hover:bg-neutral-100 transition-all"
            >
              <PhoneCall className="mr-2 h-5 w-5 text-primary" />
              Call
            </a>
            <Link href="/quote" className="w-full">
              <Button className="w-full py-8 bg-primary text-white font-extrabold rounded-2xl shadow-xl shadow-primary/30">
                Get Quote
              </Button>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
