import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, ArrowLeft, ShieldAlert } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white p-4">
      <div className="max-w-xl w-full text-center space-y-12">
        <div className="relative inline-block">
          <div className="bg-primary/10 p-12 rounded-[3.5rem] relative z-10 animate-pulse">
            <ShieldAlert className="h-24 w-24 text-primary" />
          </div>
          <div className="absolute inset-0 bg-primary/5 blur-3xl -z-10 rounded-full scale-150"></div>
        </div>

        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-black text-neutral-950 tracking-tighter uppercase leading-none">
            Error <span className="text-primary italic">404</span>
          </h1>
          <p className="text-neutral-500 text-xl font-medium leading-relaxed max-w-md mx-auto">
            The security perimeter you are looking for does not exist or has been relocated.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link href="/">
            <Button className="bg-neutral-950 hover:bg-neutral-800 text-white font-black px-12 py-8 text-lg rounded-2xl shadow-2xl transition-all hover:-translate-y-1 w-full sm:w-auto">
              <ArrowLeft className="mr-3 h-6 w-6" /> Return to Safety
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="border-2 border-neutral-200 hover:bg-neutral-50 text-neutral-950 font-black px-12 py-8 text-lg rounded-2xl w-full sm:w-auto transition-all">
              Technical Support
            </Button>
          </Link>
        </div>

        <div className="pt-12 border-t border-neutral-100">
          <p className="text-neutral-400 text-[10px] font-black uppercase tracking-[0.5em]">System Monitoring Active</p>
        </div>
      </div>
    </div>
  );
}
