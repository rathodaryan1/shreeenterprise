import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { services } from "@/lib/data";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { User, AtSign, PhoneCall, Briefcase, MessageSquare, Send, CheckCircle2, ShieldCheck, Clock, FileText, Sparkles } from "lucide-react";

const quoteFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits" }),
  service: z.string().min(1, { message: "Please select a service" }),
  message: z.string().optional(),
});

type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export default function Quote() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Get a Professional Quote - Shree Enterprise";
  }, []);

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  async function onSubmit(values: QuoteFormValues) {
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "quote",
          ...values,
        }).toString(),
      });

      if (response.ok) {
        toast({
          title: "Quote Request Sent",
          description: "Our technical team will analyze your requirements and reach out.",
        });
        form.reset();
        setIsSubmitted(true);
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send request. Please try again or call us.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Header */}
      <section className="bg-neutral-950 py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:40px_40px]"></div>
        </div>
        <div className="container-custom relative z-10 text-center space-y-8">
          <div className="inline-flex items-center space-x-3 text-primary mb-2">
            <Sparkles className="h-7 w-7" />
            <span className="text-xs font-black uppercase tracking-[0.4em]">Project Engineering</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.95]">
            Request an <span className="text-primary italic">Expert</span> Estimate.
          </h1>
          <p className="text-neutral-400 max-w-3xl mx-auto text-xl font-medium leading-relaxed">
            Precision engineering starts with detailed analysis. Receive a comprehensive, transparent technical quote for your facility.
          </p>
        </div>
      </section>

      <div className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
            
            {/* Form Side */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] p-10 md:p-20 border border-neutral-100 relative overflow-hidden">
                {isSubmitted ? (
                  <div className="text-center py-20 space-y-10">
                    <div className="w-28 h-28 bg-green-50 text-green-600 rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl border border-green-100">
                      <CheckCircle2 size={56} />
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-4xl font-black text-neutral-950 tracking-tight">Protocol Initiated.</h3>
                      <p className="text-neutral-500 text-xl font-medium leading-relaxed max-w-lg mx-auto">
                        Our technical analysis team has received your brief. A detailed quote will be dispatched within 24 hours.
                      </p>
                    </div>
                    <Button
                      className="bg-neutral-950 hover:bg-neutral-800 text-white font-black px-12 py-8 text-lg rounded-2xl shadow-2xl transition-all hover:-translate-y-1"
                      onClick={() => setIsSubmitted(false)}
                    >
                      Request Additional Audit
                    </Button>
                  </div>
                ) : (
                  <Form {...form}>
                    <form
                      name="quote"
                      method="POST"
                      data-netlify="true"
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-10"
                    >
                      <input type="hidden" name="form-name" value="quote" />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem className="space-y-4">
                              <FormLabel className="text-neutral-950 font-black text-xs uppercase tracking-[0.3em]">Corporate Entity / Full Name</FormLabel>
                              <FormControl>
                                <div className="relative group">
                                  <User className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-neutral-300 group-focus-within:text-primary transition-colors" />
                                  <Input placeholder="Engineering Lead / Company" className="pl-16 h-16 bg-neutral-50 border-neutral-100 rounded-2xl text-lg font-medium focus:bg-white transition-all" {...field} />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem className="space-y-4">
                              <FormLabel className="text-neutral-950 font-black text-xs uppercase tracking-[0.3em]">Official Email Address</FormLabel>
                              <FormControl>
                                <div className="relative group">
                                  <AtSign className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-neutral-300 group-focus-within:text-primary transition-colors" />
                                  <Input placeholder="engineering@facility.com" type="email" className="pl-16 h-16 bg-neutral-50 border-neutral-100 rounded-2xl text-lg font-medium focus:bg-white transition-all" {...field} />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem className="space-y-4">
                              <FormLabel className="text-neutral-950 font-black text-xs uppercase tracking-[0.3em]">Direct Contact Number</FormLabel>
                              <FormControl>
                                <div className="relative group">
                                  <PhoneCall className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-neutral-300 group-focus-within:text-primary transition-colors" />
                                  <Input placeholder="+91 XXXXX XXXXX" type="tel" className="pl-16 h-16 bg-neutral-50 border-neutral-100 rounded-2xl text-lg font-medium focus:bg-white transition-all" {...field} />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="service"
                          render={({ field }) => (
                            <FormItem className="space-y-4">
                              <FormLabel className="text-neutral-950 font-black text-xs uppercase tracking-[0.3em]">System Category</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <div className="relative group">
                                    <Briefcase className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-neutral-300 z-10 pointer-events-none group-focus-within:text-primary transition-colors" />
                                    <SelectTrigger className="pl-16 h-16 bg-neutral-50 border-neutral-100 rounded-2xl text-lg font-medium focus:bg-white transition-all">
                                      <SelectValue placeholder="Analyze Service Category" />
                                    </SelectTrigger>
                                  </div>
                                </FormControl>
                                <SelectContent className="rounded-2xl p-2 shadow-2xl border-neutral-100">
                                  {services.map((service) => (
                                    <SelectItem key={service.id} value={service.title} className="rounded-xl py-3 px-4 font-bold text-neutral-700">{service.title}</SelectItem>
                                  ))}
                                  <SelectItem value="other" className="rounded-xl py-3 px-4 font-bold text-neutral-700 italic">Complex Industrial Package / AMC</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem className="space-y-4">
                            <FormLabel className="text-neutral-950 font-black text-xs uppercase tracking-[0.3em]">Project Technical Brief</FormLabel>
                            <FormControl>
                              <div className="relative group">
                                <MessageSquare className="absolute left-6 top-8 h-6 w-6 text-neutral-300 group-focus-within:text-primary transition-colors" />
                                <Textarea
                                  placeholder="Describe facility dimensions, risk category, and specific engineering requirements..."
                                  className="pl-16 pt-8 min-h-[220px] bg-neutral-50 border-neutral-100 rounded-[2rem] text-lg font-medium focus:bg-white transition-all resize-none"
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-red-700 text-white font-black py-10 rounded-[2rem] shadow-2xl shadow-primary/30 flex items-center justify-center text-xl transition-all hover:-translate-y-1 group"
                      >
                        Request Industrial Quote <Send className="ml-4 h-6 w-6 transition-transform group-hover:translate-x-2" />
                      </Button>
                    </form>
                  </Form>
                )}
              </div>
            </div>

            {/* Side Info */}
            <div className="lg:col-span-4 space-y-12">
              <div className="bg-neutral-950 p-10 rounded-[3rem] text-white space-y-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
                <h3 className="text-2xl font-black border-b border-white/5 pb-6 tracking-tight uppercase tracking-widest text-primary">Quote Protocol</h3>
                <div className="space-y-10">
                  {[
                    { icon: FileText, title: "Initial Analysis", desc: "Our engineers review site risk factors." },
                    { icon: ShieldCheck, title: "Technical Audit", desc: "Optional high-precision on-site assessment." },
                    { icon: Clock, title: "Priority Dispatch", desc: "Detailed estimate provided within 24 business hours." }
                  ].map((step, i) => (
                    <div key={i} className="flex items-start group">
                      <div className="bg-neutral-900 p-4 rounded-2xl mr-6 group-hover:bg-primary transition-all duration-500 shadow-2xl">
                        <step.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <h4 className="font-black text-lg mb-1.5 tracking-tight">{step.title}</h4>
                        <p className="text-neutral-500 text-sm font-medium leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-10 rounded-[3rem] border border-neutral-100 shadow-2xl space-y-8">
                <h4 className="font-black text-neutral-950 text-xl tracking-tight uppercase tracking-widest">Why Shree?</h4>
                <ul className="space-y-5">
                  {["Zero Hidden Costs", "BIS Certified Gear", "NBC Code Mastery", "Elite Technical Field Support"].map((item, i) => (
                    <li key={i} className="flex items-center text-base text-neutral-600 font-bold">
                      <div className="h-2 w-2 rounded-full bg-primary mr-4" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
