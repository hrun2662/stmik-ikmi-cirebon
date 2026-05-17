import React from "react";
import { motion } from "framer-motion";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Pesan Anda telah terkirim! Tim kami akan segera menghubungi Anda.");
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-50/30">
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight text-slate-900">
                Hubungi <span className="text-brand">Kami.</span>
              </h1>
              <p className="text-slate-600 text-lg">
                Punya pertanyaan tentang pendaftaran atau program studi? Tim Admission kami siap membantu Anda setiap hari kerja.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-6">
                <Card className="p-8 rounded-[2.5rem] border-transparent shadow-xl bg-white flex items-start gap-6 transition-all hover:border-brand/20">
                  <div className="w-14 h-14 rounded-2xl bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Lokasi Kampus</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      Jl. Perjuangan No. 10B, Karyamulya, Kec. Kesambi, Kota Cirebon, Jawa Barat 45131
                    </p>
                  </div>
                </Card>

                <Card className="p-8 rounded-[2.5rem] border-transparent shadow-xl bg-white flex items-start gap-6 transition-all hover:border-brand/20">
                  <div className="w-14 h-14 rounded-2xl bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Telepon & WhatsApp</h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-1">Office: (0231) 482811</p>
                    <p className="text-slate-500 text-sm leading-relaxed">Admission: +62 812-3456-7890</p>
                  </div>
                </Card>

                <Card className="p-8 rounded-[2.5rem] border-transparent shadow-xl bg-white flex items-start gap-6 transition-all hover:border-brand/20">
                  <div className="w-14 h-14 rounded-2xl bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <Mail className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Email</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">info@ikmi.ac.id</p>
                    <p className="text-slate-500 text-sm leading-relaxed">pmb@ikmi.ac.id</p>
                  </div>
                </Card>

                <Card className="p-8 rounded-[2.5rem] border-transparent shadow-xl bg-white flex items-start gap-6 transition-all hover:border-brand/20">
                  <div className="w-14 h-14 rounded-2xl bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <Clock className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Jam Operasional</h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-1">Senin - Jumat: 08.00 - 16.00 WIB</p>
                    <p className="text-slate-500 text-sm leading-relaxed">Sabtu: 09.00 - 13.00 WIB</p>
                  </div>
                </Card>
              </div>

              <div className="bg-surface border-2 border-brand/10 rounded-[3rem] p-10 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 blur-3xl" />
                <h4 className="font-bold text-xl mb-6 text-slate-900">Ikuti Media Sosial</h4>
                <div className="flex gap-4">
                  {[
                    { icon: Facebook, label: "Facebook" },
                    { icon: Instagram, label: "Instagram" },
                    { icon: Twitter, label: "Twitter" },
                    { icon: Linkedin, label: "Linkedin" }
                  ].map((social, i) => (
                    <a 
                      key={i} 
                      href="#" 
                      className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-600 hover:bg-brand hover:text-white hover:border-brand transition-all shadow-sm"
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <Card className="p-10 md:p-12 rounded-[3rem] border-transparent shadow-2xl bg-white h-full">
                <div className="mb-10">
                  <h2 className="text-3xl font-black text-slate-900 mb-4">Kirim Pesan</h2>
                  <p className="text-slate-500">Tinggalkan pesan Anda di bawah ini dan kami akan segera membalasnya.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-slate-400">Nama Lengkap</Label>
                      <Input id="name" placeholder="Masukkan nama Anda" className="h-14 rounded-2xl border-slate-100 focus:border-brand focus:ring-brand/20 bg-slate-50" required />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-slate-400">Alamat Email</Label>
                      <Input id="email" type="email" placeholder="example@mail.com" className="h-14 rounded-2xl border-slate-100 focus:border-brand focus:ring-brand/20 bg-slate-50" required />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="subject" className="text-xs font-bold uppercase tracking-widest text-slate-400">Subjek</Label>
                    <Input id="subject" placeholder="Apa yang ingin Anda tanyakan?" className="h-14 rounded-2xl border-slate-100 focus:border-brand focus:ring-brand/20 bg-slate-50" required />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-slate-400">Pesan</Label>
                    <textarea 
                      id="message" 
                      rows={6} 
                      className="w-full bg-slate-50 border-2 border-slate-50 rounded-[1.5rem] p-6 text-sm focus:outline-hidden focus:border-brand/40 focus:ring-4 focus:ring-brand/10 transition-all resize-none"
                      placeholder="Tuliskan pesan Anda di sini..."
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full h-16 rounded-[1.5rem] font-bold text-lg bg-brand hover:bg-brand-dark text-white shadow-xl shadow-brand/20">
                    Kirim Pesan Sekarang <Send className="ml-2 w-5 h-5" />
                  </Button>
                </form>

                <div className="mt-12 pt-10 border-t border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6">
                   <div className="flex items-center gap-4 text-slate-400">
                      <MessageSquare className="w-6 h-6 text-brand" />
                      <span className="text-sm font-medium">Bantuan Cepat via WhatsApp?</span>
                   </div>
                   <Button variant="outline" className="rounded-full border-brand text-brand hover:bg-brand/10 px-8 font-bold">
                     Chat Admin CS
                   </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="pb-20 px-6">
         <div className="max-w-7xl mx-auto">
            <div className="w-full h-[450px] bg-slate-200 rounded-[4rem] overflow-hidden relative shadow-2xl">
               <div className="absolute inset-0 flex items-center justify-center bg-slate-100 italic text-slate-400 text-lg">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    Interactive Map Placeholder
                  </div>
               </div>
               {/* Note: Real Google Maps iframe would go here */}
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3962.339241951556!2d108.53642347573905!3d-6.728404265785085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2b6ee2081d436155%3A0xe5a3c631ec1ecb9b!2sSTMIK%20IKMI%20Cirebon!5e0!3m2!1sid!2sid!4v1715870000000!5m2!1sid!2sid" 
                className="w-full h-full border-none opacity-80" 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
               />
            </div>
         </div>
      </section>
    </div>
  );
}
