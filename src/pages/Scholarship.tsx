import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Users, CheckCircle2, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";

const SCHOLARSHIPS = [
  {
    title: "Beasiswa Prestasi Akademik",
    description: "Ditujukan bagi calon mahasiswa dengan nilai rata-rata Rapor Semester 1-5 minimal 85.0.",
    benefit: "Potongan Biaya SPP hingga 50%",
    icon: Star,
    color: "bg-amber-100 text-amber-600"
  },
  {
    title: "Beasiswa Hafidz Al-Qur'an",
    description: "Penghargaan khusus bagi penghafal Al-Qur'an minimal 5 Juz dengan sertifikat pengesahan.",
    benefit: "Bebas Biaya Pendidikan 100%",
    icon: Award,
    color: "bg-emerald-100 text-emerald-600"
  },
  {
    title: "Beasiswa Anak Guru",
    description: "Bentuk apresiasi bagi putra/putri tenaga pendidik (Guru/Dosen) di seluruh Indonesia.",
    benefit: "Potongan SPP 25% Selama 8 Semester",
    icon: Users,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Beasiswa Alumni (Keluarga)",
    description: "Diberikan kepada calon mahasiswa yang memiliki saudara kandung alumni atau mahasiswa aktif IKMI.",
    benefit: "Diskon Biaya Pendaftaran & Pengembangan",
    icon: GraduationCap,
    color: "bg-indigo-100 text-indigo-600"
  }
];

export default function Scholarship() {
  return (
    <div className="pt-24 min-h-screen bg-slate-50/30">
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight text-slate-900">
                Wujudkan <span className="text-brand">Impianmu.</span>
              </h1>
              <p className="text-slate-600 text-lg">
                STMIK IKMI Cirebon menyediakan berbagai jalur beasiswa untuk memastikan talenta terbaik mendapatkan akses pendidikan IT berkualitas.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
             {SCHOLARSHIPS.map((item, i) => (
               <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
               >
                 <Card className="p-10 rounded-[3rem] border-transparent shadow-xl bg-white hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                   <div className={`w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center mb-8`}>
                      <item.icon className="w-8 h-8" />
                   </div>
                   <h3 className="text-2xl font-black mb-4 text-slate-900">{item.title}</h3>
                   <p className="text-slate-500 mb-8 flex-1 leading-relaxed">{item.description}</p>
                   <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                      <span className="text-sm font-bold text-brand uppercase tracking-tighter">{item.benefit}</span>
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                   </div>
                 </Card>
               </motion.div>
             ))}
          </div>

          <div className="bg-brand/5 border-2 border-brand/10 rounded-[4rem] p-12 md:p-24 text-center text-slate-900 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand opacity-10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
            
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Siap Meraih Beasiswa?</h2>
            <p className="text-slate-600 text-lg mb-12 max-w-2xl mx-auto">Konsultasikan jalur beasiswa yang paling sesuai dengan kualifikasi Anda bersama tim admission kami.</p>
            
            <div className="flex flex-wrap justify-center gap-6">
              <Button asChild size="lg" className="bg-brand text-white hover:bg-brand-dark rounded-full h-16 px-12 text-xl font-black shadow-2xl transition-all">
                <Link to="/register">Daftar Jalur Beasiswa</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-slate-900 border-slate-200 hover:bg-slate-50 rounded-full h-16 px-12 text-xl font-black transition-all">
                <Link to="/contact">Tanya Persyaratan</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
