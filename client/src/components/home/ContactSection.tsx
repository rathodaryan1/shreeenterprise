import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { companyInfo, services } from "@/lib/data";
import { MapPin, Phone, Mail, Clock, Send, User, AtSign, PhoneCall, Briefcase, MessageSquare, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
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
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits" }),
  service: z.string().optional(),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactSection() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  async function onSubmit(values: FormValues) {
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "contact",
          ...values,
        }).toString(),
      });

      if (response.ok) {
        toast({
          title: "Inquiry Received",
          description: "Our safety experts will contact you within 24 hours.",
        });
        form.reset();
        setIsSubmitted(true);
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Submission failed. Please call us directly.",
        variant: "destructive",
      });
    }
  }

  return (
    <section id="contact" className="bg-white relative">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 lg:items-start">
          
          {/* Left Side: Contact Info & Trust */}
          <div className="lg:col-span-5 space-y-16">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-3 text-primary">
                <Sparkles className="h-6 w-6" />
                <span className="text-xs font-black uppercase tracking-[0.4em]">Direct Communication</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tight text-neutral-950 leading-[1.05] uppercase">
                Ready to <span className="text-primary italic">Protect</span> Your Facility?
              </h2>
              <p className="text-neutral-500 text-xl font-medium leading-relaxed">
                Contact Shree Enterprise for certified high-risk fire safety inspections, elite installations, and 24/7 mission-critical technical support.
              </p>
            </div>

            <div className="space-y-10">
              {[
                { icon: MapPin, title: "Operations Hub", content: companyInfo.address, link: "https://www.google.com/maps" },
                { icon: PhoneCall, title: "Technical Command", content: `+91 ${companyInfo.phone1}`, link: `tel:+91${companyInfo.phone1}` },
                { icon: Mail, title: "Official Dispatch", content: companyInfo.email, link: `mailto:${companyInfo.email}` },
                { icon: Clock, title: "Field Availability", content: "Open 24/7 - Crisis Service Available", link: null }
              ].map((item, i) => (
                <div key={i} className="flex group">
                  <div className="bg-neutral-950 p-5 rounded-[1.5rem] border border-white/5 group-hover:bg-primary transition-all duration-500 h-fit shadow-2xl group-hover:shadow-primary/30">
                    <item.icon className="text-primary group-hover:text-white h-7 w-7 transition-colors" />
                  </div>
                  <div className="ml-8">
                    <h3 className="font-black text-neutral-950 text-sm uppercase tracking-[0.2em] mb-2">{item.title}</h3>
                    {item.link ? (
                      <a href={item.link} className="text-neutral-500 hover:text-primary transition-colors text-lg font-bold tracking-tight">
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-neutral-500 text-lg font-bold tracking-tight">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick WhatsApp Highlight */}
            <div className="bg-neutral-950 p-10 rounded-[3rem] relative overflow-hidden group shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-1000"></div>
              <div className="relative z-10 space-y-6">
                <h4 className="text-white font-black text-2xl tracking-tight uppercase">Emergency Interface</h4>
                <p className="text-neutral-400 text-base font-medium leading-relaxed">Our senior advisors are available on WhatsApp for instant mission-critical consultation and rapid response.</p>
                <a 
                  href={`https://wa.me/91${companyInfo.phone1}`} 
                  className="inline-flex items-center text-primary font-black uppercase tracking-widest text-xs hover:translate-x-2 transition-transform"
                >
                  Start Secure Chat <ArrowRight className="ml-3 h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Modern Form */}
          <div className="lg:col-span-7">
            <div className="bg-neutral-50 p-10 md:p-20 rounded-[4rem] border border-neutral-100 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] relative overflow-hidden">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-10 py-12">
                  <div className="w-24 h-24 bg-green-50 text-green-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl border border-green-100">
                    <CheckCircle2 size={48} />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-4xl font-black text-neutral-950 tracking-tight uppercase">Dispatch Successful.</h3>
                    <p className="text-neutral-500 text-xl font-medium leading-relaxed max-w-md mx-auto">Your inquiry has been routed to our technical command. We will initiate contact within hours.</p>
                  </div>
                  <Button
                    className="bg-neutral-950 hover:bg-neutral-800 text-white font-black px-12 py-8 text-lg rounded-2xl shadow-2xl transition-all hover:-translate-y-1"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Send Additional Inquiry
                  </Button>
                </div>
              ) : (
                <Form {...form}>
                  <form
                    name="contact"
                    method="POST"
                    data-netlify="true"
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-10"
                  >
                    <input type="hidden" name="form-name" value="contact" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem className="space-y-4">
                            <FormLabel className="text-neutral-950 font-black text-xs uppercase tracking-[0.3em]">Full Entity Name</FormLabel>
                            <FormControl>
                              <div className="relative group">
                                <User className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-neutral-300 group-focus-within:text-primary transition-colors" />
                                <Input
                                  placeholder="Corporate Lead / Facility"
                                  className="pl-16 h-16 bg-white border-neutral-200 focus:border-primary focus:ring-primary rounded-2xl text-lg font-bold transition-all shadow-sm"
                                  {...field}
                                />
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
                            <FormLabel className="text-neutral-950 font-black text-xs uppercase tracking-[0.3em]">Corporate Email</FormLabel>
                            <FormControl>
                              <div className="relative group">
                                <AtSign className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-neutral-300 group-focus-within:text-primary transition-colors" />
                                <Input
                                  placeholder="engineering@facility.com"
                                  type="email"
                                  className="pl-16 h-16 bg-white border-neutral-200 focus:border-primary focus:ring-primary rounded-2xl text-lg font-bold transition-all shadow-sm"
                                  {...field}
                                />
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
                            <FormLabel className="text-neutral-950 font-black text-xs uppercase tracking-[0.3em]">Direct Command Line</FormLabel>
                            <FormControl>
                              <div className="relative group">
                                <PhoneCall className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-neutral-300 group-focus-within:text-primary transition-colors" />
                                <Input
                                  placeholder="+91 XXXXX XXXXX"
                                  type="tel"
                                  className="pl-16 h-16 bg-white border-neutral-200 focus:border-primary focus:ring-primary rounded-2xl text-lg font-bold transition-all shadow-sm"
                                  {...field}
                                />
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
                            <FormLabel className="text-neutral-950 font-black text-xs uppercase tracking-[0.3em]">Operational Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <div className="relative group">
                                  <Briefcase className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-neutral-300 z-10 pointer-events-none group-focus-within:text-primary transition-colors" />
                                  <SelectTrigger className="pl-16 h-16 bg-white border-neutral-200 focus:border-primary focus:ring-primary rounded-2xl text-lg font-bold shadow-sm transition-all">
                                    <SelectValue placeholder="Select Safety Protocol" />
                                  </SelectTrigger>
                                </div>
                              </FormControl>
                              <SelectContent className="rounded-2xl p-2 shadow-2xl border-neutral-100">
                                {services.map((service) => (
                                  <SelectItem key={service.id} value={service.title} className="rounded-xl py-3 px-4 font-bold text-neutral-700">{service.title}</SelectItem>
                                ))}
                                <SelectItem value="other" className="rounded-xl py-3 px-4 font-bold text-neutral-700 italic">Global Consultation / Audit</SelectItem>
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
                          <FormLabel className="text-neutral-950 font-black text-xs uppercase tracking-[0.3em]">Technical Requirements</FormLabel>
                          <FormControl>
                            <div className="relative group">
                              <MessageSquare className="absolute left-6 top-8 h-6 w-6 text-neutral-300 group-focus-within:text-primary transition-colors" />
                              <Textarea
                                placeholder="Describe facility specifications, total area, and specific engineering risk factors..."
                                className="pl-16 pt-8 min-h-[180px] bg-white border-neutral-200 focus:border-primary focus:ring-primary rounded-[2rem] text-lg font-bold shadow-sm transition-all resize-none"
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
                      Request Technical Inspection <Send className="ml-4 h-6 w-6 transition-transform group-hover:translate-x-2" />
                    </Button>
                  </form>
                </Form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
