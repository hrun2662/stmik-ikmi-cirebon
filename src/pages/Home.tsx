import { motion } from "framer-motion";
import { ArrowRight, Sparkles, GraduationCap, Users, Zap, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { PROGRAMS, ADMISSION_STEPS } from "@/lib/admission-data";

const transition = { duration: 0.8, ease: [0.16, 1, 0.3, 1] };

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden bg-white">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 -skew-x-12 translate-x-1/4 pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={transition}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand/10 text-brand text-xs font-bold uppercase tracking-wider mb-8">
              <Sparkles className="w-4 h-4" /> Penerimaan Mahasiswa Baru 2026/2027
            </div>
            
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black leading-[0.9] mb-8">
              STMIK IKMI <br /> <span className="text-brand">Cirebon</span>
            </h1>
            
            <p className="text-lg text-slate-600 max-w-lg mb-12 leading-relaxed">
              Bergabunglah dengan STMIK IKMI Cirebon. Transformasi pendidikan IT dengan kurikulum berbasis industri dan teknologi AI terdepan di Jawa Barat.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full h-14 px-10 text-lg shadow-xl shadow-brand/30">
                <Link to="/register">Daftar Sekarang</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full h-14 px-10 text-lg border-2">
                <Link to="/programs">Lihat Program Studi</Link>
              </Button>
            </div>

            <div className="mt-16 flex items-center gap-12">
              <div className="flex flex-col">
                <span className="text-3xl font-black text-primary">15k<span className="text-brand">+</span></span>
                <span className="text-xs text-slate-500 uppercase font-bold tracking-widest mt-1">Alumni Berhasil</span>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div className="flex flex-col">
                <span className="text-3xl font-black text-primary">98<span className="text-brand">%</span></span>
                <span className="text-xs text-slate-500 uppercase font-bold tracking-widest mt-1">Lulus Serapan</span>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div className="flex flex-col">
                <span className="text-3xl font-black text-primary">A</span>
                <span className="text-xs text-slate-500 uppercase font-bold tracking-widest mt-1">Akreditasi Institusi</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...transition, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative aspect-square">
               <div className="absolute inset-0 bg-linear-to-br from-brand/20 to-transparent rounded-[4rem] rotate-6" />
               <div className="absolute inset-0 border-4 border-slate-100 rounded-[4rem] -rotate-3" />
               <img 
                 src="https://ikmi.ac.id/wp-content/uploads/2026/04/Gemini_Generated_Image_3chizb3chizb3chi.png" 
                 alt="Students at IKMI" 
                 className="absolute inset-0 w-full h-full object-cover rounded-[4rem] shadow-2xl relative z-10"
               />
               
               {/* Floating elements removed */}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Programs Preview section */}
      <section className="py-32 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Pilih Jalur <br className="md:hidden" /> Kesuksesanmu.</h2>
            <p className="text-slate-500 text-lg">Sesuaikan minat bakatmu dengan pilihan program studi berkualitas di STMIK IKMI Cirebon.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROGRAMS.map((program, i) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="group p-8 h-full bg-white border-transparent hover:border-brand/20 hover:shadow-2xl hover:shadow-brand/5 transition-all duration-500 rounded-[2.5rem] relative overflow-hidden">
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-linear-to-br ${program.color} opacity-0 group-hover:opacity-5 transition-opacity blur-3xl`} />
                  
                  <div className="w-16 h-16 rounded-2xl bg-slate-100 group-hover:bg-brand group-hover:text-white flex items-center justify-center mb-8 transition-colors duration-500">
                    <program.icon className="w-8 h-8" />
                  </div>

                  <h3 className="text-2xl font-black mb-4 pr-10">{program.name}</h3>
                  <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                    {program.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {program.benefits.map((benefit, j) => (
                      <span key={j} className="text-[10px] font-bold uppercase tracking-wider text-slate-400 border border-slate-100 px-3 py-1 rounded-full group-hover:border-brand/20 group-hover:text-brand transition-colors">
                        {benefit}
                      </span>
                    ))}
                  </div>

                  <Link to={`/programs/${program.id}`} className="inline-flex items-center text-sm font-black group-hover:text-brand">
                    Detail Program <ArrowRight className="ml-2 w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
             <Button asChild variant="outline" className="rounded-full h-14 px-12 border-2 text-lg">
               <Link to="/programs">Eksplorasi Semua Program Studi</Link>
             </Button>
          </div>
        </div>
      </section>

      {/* Admission steps */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Smart Admission Process.</h2>
              <p className="text-slate-500 text-lg mb-12">Pendaftaran yang mudah, efisien, dan transparan melalui sistem terintegrasi AI kami.</p>
              
              <div className="space-y-8">
                {ADMISSION_STEPS.map((step, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0 group-hover:bg-brand group-hover:text-white transition-colors font-black text-xl">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-2">{step.title}</h4>
                      <p className="text-slate-500 text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/chat" className="mt-12 p-8 bg-surface border-2 border-brand/10 rounded-[2.5rem] text-slate-900 flex items-center justify-between shadow-xl relative overflow-hidden transition-all hover:border-brand/40 group/help">
                <div className="absolute top-0 left-0 w-full h-full bg-linear-to-r from-brand/5 to-transparent" />
                <div className="relative z-10">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Punya pertanyaan?</p>
                  <h3 className="text-2xl font-black text-slate-900 group-hover/help:text-brand transition-colors">Konsultasi dengan AI Kami</h3>
                </div>
                <div className="relative z-10 w-16 h-16 rounded-full bg-brand text-white flex items-center justify-center shadow-lg shadow-brand/20 animate-pulse group-hover/help:scale-110 transition-transform">
                  <Sparkles className="w-8 h-8" />
                </div>
              </Link>
            </div>

            <a 
              href="https://ikmi.ac.id" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="relative"
            >
               <div className="bg-slate-100 rounded-[3rem] p-4 aspect-video shadow-inner overflow-hidden flex items-center justify-center group cursor-pointer relative">
                  <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-40 transition-opacity z-10" />
                  <div className="w-20 h-20 rounded-full bg-brand text-white flex items-center justify-center shadow-xl relative z-20 group-hover:scale-110 transition-transform">
                    <Zap className="w-10 h-10 fill-white" />
                  </div>
                  <img src="https://ikmi.ac.id/wp-content/uploads/2026/04/WhatsApp-Image-2026-03-04-at-11.33.00.jpeg" className="absolute inset-0 w-full h-full object-cover" alt="IKMI Company Profile" />
                  <div className="absolute bottom-6 left-6 z-20">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/70 block mb-1">Company Profile</span>
                    <h4 className="text-white font-black text-xl">Lihat Ikhtisar Kampus IKMI</h4>
                  </div>
               </div>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-surface border-2 border-brand/10 rounded-[4rem] p-12 md:p-24 text-center text-slate-900 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand opacity-10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600 opacity-10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">Mulai Karir Digitalmu <br /> Sekarang.</h2>
              <p className="text-slate-600 text-lg mb-12 max-w-2xl mx-auto">Kuota terbatas untuk gelombang pendaftaran saat ini. Amankan kursimu di kampus teknologi paling inovatif.</p>
              
              <div className="flex flex-wrap justify-center gap-6">
                <Button asChild size="lg" className="bg-brand text-white hover:bg-brand-dark rounded-full h-16 px-12 text-xl font-black shadow-2xl">
                  <Link to="/register">Daftar Sekarang</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-slate-900 border-slate-200 hover:bg-slate-50 rounded-full h-16 px-12 text-xl font-black">
                  <Link to="/contact">Hubungi Admission</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
