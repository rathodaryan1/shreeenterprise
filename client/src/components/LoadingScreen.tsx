import { useEffect, useState } from "react";
import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2; // Slower, more premium feel
      });
    }, 30);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-neutral-950 flex flex-col items-center justify-center">
      <div className="relative mb-12 animate-in fade-in zoom-in duration-1000">
        <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-150 animate-pulse"></div>
        <div className="relative bg-primary p-7 rounded-[2.5rem] shadow-[0_0_50px_rgba(198,40,40,0.4)]">
          <Flame className="h-16 w-16 text-white fill-white" />
        </div>
      </div>
      
      <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-white uppercase tracking-[0.5em]">
            Shree <span className="text-primary">Enterprise</span>
          </h2>
          <p className="text-neutral-500 text-xs font-bold uppercase tracking-[0.6em]">
            Engineering Safety Protocol
          </p>
        </div>

        <div className="flex flex-col items-center space-y-4">
          <div className="w-80 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10 p-[1px]">
            <div 
              className="h-full bg-primary transition-all duration-300 ease-out shadow-[0_0_20px_rgba(198,40,40,1)] rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="text-primary font-black text-sm tabular-nums tracking-widest">
            {progress}%
          </span>
        </div>
      </div>

      <div className="absolute bottom-12 text-neutral-600 text-[10px] font-black uppercase tracking-[0.5em] opacity-40">
        Gujarat's Technical Safety Authority
      </div>
    </div>
  );
}
