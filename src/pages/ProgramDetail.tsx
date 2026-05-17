import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  CheckCircle2, 
  Cpu, 
  Database, 
  Layout, 
  Briefcase, 
  Settings,
  LineChart 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PROGRAMS } from "@/lib/admission-data";

export default function ProgramDetail() {
  const { id } = useParams();
  const program = PROGRAMS.find(p => p.id === id);

  if (!program) {
    return (
      <div className="pt-32 min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-4xl font-black mb-6">Program Tidak Ditemukan</h1>
        <Button asChild className="rounded-full">
          <Link to="/programs">Lihat Semua Program</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <Link to="/programs" className="inline-flex items-center text-slate-500 hover:text-brand font-bold mb-12 transition-colors">
            <ArrowLeft className="mr-2 w-5 h-5" /> Kembali ke Program Studi
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className={`w-20 h-20 rounded-3xl ${program.color} text-white flex items-center justify-center mb-8 shadow-xl`}>
                  <program.icon className="w-10 h-10" />
                </div>
                <h1 className="text-3xl sm:text-5xl md:text-7xl font-black mb-8 leading-tight text-slate-900">
                  {program.name} <br /> <span className="text-brand">({program.alias})</span>
                </h1>
                <p className="text-slate-600 text-xl leading-relaxed mb-12">
                  {program.description}
                </p>

                <div className="space-y-12">
                   <div>
                      <h3 className="text-2xl font-black mb-6">Kompetensi Lulusan</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {program.benefits.map((benefit, i) => (
                          <div key={i} className="flex gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 italic transition-all hover:border-brand/20">
                             <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                             <span className="text-sm font-medium text-slate-700">{benefit}</span>
                          </div>
                        ))}
                      </div>
                   </div>

                   <div>
                      <h3 className="text-2xl font-black mb-6">Fokus Keahlian</h3>
                      <div className="space-y-4">
                        <p className="text-slate-600 leading-relaxed">
                          Materi perkuliahan dirancang secara mendalam untuk membekali mahasiswa dengan kemampuan teknis tinggi dan wawasan industri global. Lulusan akan menguasai:
                        </p>
                        <ul className="grid grid-cols-2 gap-4">
                           {["Advanced Project Management", "System Architecture", "Cloud Native Engineering", "Strategic Analytics"].map((skill, i) => (
                             <li key={i} className="text-sm font-bold text-slate-500 flex items-center gap-2">
                               <div className="w-1.5 h-1.5 rounded-full bg-brand" /> {skill}
                             </li>
                           ))}
                        </ul>
                      </div>
                   </div>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-5 sticky top-32">
               <Card className="p-10 rounded-[3rem] border-transparent shadow-2xl bg-slate-900 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand/20 blur-3xl" />
                  <h3 className="text-2xl font-black mb-6">Pendaftaran Gelombang 2</h3>
                  <p className="text-white/70 mb-10 leading-relaxed">
                    Hanya tersisa <span className="text-white font-bold">12 kursi</span> untuk Program Studi {program.name} pada gelombang pendaftaran kali ini.
                  </p>
                  
                  <div className="space-y-6 mb-12">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                           <Layout className="w-5 h-5 text-brand" />
                        </div>
                        <div>
                           <p className="text-xs font-bold text-white/50 uppercase tracking-widest">Akreditasi</p>
                           <p className="font-bold">Unggul / Baik Sekali</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                           <Briefcase className="w-5 h-5 text-brand" />
                        </div>
                        <div>
                           <p className="text-xs font-bold text-white/50 uppercase tracking-widest">Prospek Karir</p>
                           <p className="font-bold">High Demand Industry</p>
                        </div>
                     </div>
                  </div>

                  <Button asChild className="w-full h-16 rounded-2xl bg-brand hover:bg-brand-dark text-white font-black text-lg shadow-xl shadow-brand/20 border-none">
                     <Link to="/register">Daftar Sekarang</Link>
                  </Button>
               </Card>

               <div className="mt-8 p-8 bg-surface border-2 border-brand/10 rounded-[3rem] flex items-center gap-6">
                  <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                     <Settings className="w-6 h-6 animate-spin-slow" />
                  </div>
                  <div>
                     <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Kurikulum 2026</p>
                     <h4 className="font-bold text-slate-900">Kurikulum Berbasis AI</h4>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
