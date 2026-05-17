import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { PROGRAMS } from "@/lib/admission-data";

export default function Programs() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
                Pilih Masa Depanmu <br /> Bersama <span className="text-brand">IKMI.</span>
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed">
                Kami menyediakan program studi yang dirancang khusus untuk memenuhi standar industri global. Fokus pada penguasaan teknologi terkini dan manajerial yang handal.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {PROGRAMS.map((program, i) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/programs/${program.id}`}>
                  <Card className="group p-0 overflow-hidden rounded-[3rem] border-transparent hover:shadow-2xl hover:shadow-brand/10 transition-all duration-500 bg-slate-50">
                    <div className="flex flex-col md:flex-row h-full">
                      <div className={`w-full md:w-1/3 p-12 flex items-center justify-center text-white bg-linear-to-br ${program.color}`}>
                        <program.icon className="w-16 h-16" />
                      </div>
                      <div className="w-full md:w-2/3 p-10 flex flex-col justify-center">
                        <div className="mb-4">
                          <span className="text-[10px] font-bold tracking-widest text-brand uppercase">{program.alias}</span>
                          <h3 className="text-3xl font-black mt-2 leading-tight">{program.name}</h3>
                        </div>
                        <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                          {program.description}
                        </p>
                        <ul className="space-y-3 mb-8">
                          {program.benefits.slice(0, 3).map((benefit, j) => (
                            <li key={j} className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {benefit}
                            </li>
                          ))}
                        </ul>
                        <Button variant="ghost" className="p-0 h-auto font-black text-brand hover:text-brand-dark hover:bg-transparent justify-start">
                          Selengkapnya
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why IKMI info section */}
      <section className="py-32 px-6 bg-slate-50 text-slate-900 overflow-hidden relative border-t border-slate-100">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand opacity-5 blur-3xl" />
        <div className="max-w-7xl mx-auto relative z-10">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
              <div className="col-span-1">
                 <h2 className="text-4xl font-black mb-8 leading-tight text-slate-900">Standar <br /> Kemahiran <br /> Global.</h2>
                 <p className="text-slate-600">Kurikulum di IKMI tidak hanya fokus pada teori, tapi penguasaan teknis yang dibuktikan dengan sertifikasi internasional (CompTIA, Cisco, Oracle, dsb).</p>
              </div>
              <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-brand/40 transition-colors shadow-sm">
                     <h4 className="text-xl font-bold mb-4 text-slate-900">Digital mindset</h4>
                     <p className="text-slate-600 text-sm">Setiap mahasiswa dibekali kemampuan berpikir kritis dalam ekosistem digital.</p>
                  </div>
                  <div className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-brand/40 transition-colors shadow-sm">
                     <h4 className="text-xl font-bold mb-4 text-slate-900">Industri-Ready</h4>
                     <p className="text-slate-600 text-sm">Eksperimen langsung dengan project riil selama masa perkuliahan.</p>
                  </div>
                  <div className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-brand/40 transition-colors shadow-sm">
                     <h4 className="text-xl font-bold mb-4 text-slate-900">Modern Stack</h4>
                     <p className="text-slate-600 text-sm">Menggunakan tech-stack terbaru dalam setiap praktikum laboratorium.</p>
                  </div>
                  <div className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-brand/40 transition-colors shadow-sm">
                     <h4 className="text-xl font-bold mb-4 text-slate-900">Career Builder</h4>
                     <p className="text-slate-600 text-sm">Bimbingan karir Intensif mulai dari tahun kedua perkuliahan.</p>
                  </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
