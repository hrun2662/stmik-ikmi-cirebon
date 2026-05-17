import { motion } from "framer-motion";
import { 
  CreditCard, 
  Wallet, 
  CheckCircle2, 
  HelpCircle,
  FileText,
  BadgePercent
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { PROGRAMS } from "@/lib/admission-data";

export default function Tuition() {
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
                Investasi <span className="text-brand">Masa Depan.</span>
              </h1>
              <p className="text-slate-600 text-lg">
                Biaya kuliah di STMIK IKMI Cirebon dirancang agar terjangkau dengan berbagai pilihan skema pembayaran dan jalur beasiswa prestisius.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
             <Card className="p-10 rounded-[3rem] border-transparent shadow-xl bg-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 blur-3xl" />
                <div className="w-16 h-16 rounded-2xl bg-brand/10 text-brand flex items-center justify-center mb-8">
                   <CreditCard className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-black mb-4 text-slate-900">Biaya Pendaftaran</h3>
                <p className="text-4xl font-black text-brand mb-2">Rp 250.000</p>
                <p className="text-slate-400 text-xs mb-8 font-medium uppercase tracking-wider">All-in-one admission fee</p>
                <ul className="space-y-4">
                   <li className="flex items-center gap-3 text-sm text-slate-600">
                     <span className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                       <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                     </span>
                     Map & Merchandise Admissions
                   </li>
                   <li className="flex items-center gap-3 text-sm text-slate-600">
                     <span className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                       <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                     </span>
                     Tes Seleksi & Penempatan
                   </li>
                </ul>
             </Card>

             <Card className="p-10 rounded-[3rem] border-2 border-brand/20 bg-white shadow-2xl relative overflow-hidden md:scale-110 z-10">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand/10 blur-3xl" />
                <div className="w-16 h-16 rounded-2xl bg-brand text-white flex items-center justify-center mb-8 shadow-lg shadow-brand/20">
                   <Wallet className="w-9 h-9" />
                </div>
                <div className="inline-block px-4 py-1.5 rounded-full bg-brand/10 text-brand text-[10px] font-black uppercase tracking-widest mb-6">Paling Fleksibel</div>
                <h3 className="text-2xl font-black mb-4 text-slate-900">SPP Bulanan</h3>
                <p className="text-4xl font-black text-brand mb-2">Mulai Rp 600rb</p>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">Cicilan bulanan ringan tanpa biaya bunga tambahan (0%).</p>
                <ul className="space-y-4 mb-10">
                   <li className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                     <span className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center shrink-0">
                       <CheckCircle2 className="w-4 h-4 text-brand" />
                     </span>
                     Bebas Biaya UTS & UAS
                   </li>
                   <li className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                     <span className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center shrink-0">
                       <CheckCircle2 className="w-4 h-4 text-brand" />
                     </span>
                     Fasilitas Lab Terpadu
                   </li>
                   <li className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                     <span className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center shrink-0">
                       <CheckCircle2 className="w-4 h-4 text-brand" />
                     </span>
                     Sertifikasi Kompetensi
                   </li>
                </ul>
                <Button asChild className="w-full h-14 rounded-2xl font-bold bg-brand hover:bg-brand-dark text-white shadow-lg shadow-brand/20">
                  <Link to="/register">Ambil Skema Ini</Link>
                </Button>
             </Card>

             <Card className="p-10 rounded-[3rem] border-transparent shadow-xl bg-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-3xl" />
                <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-8">
                   <BadgePercent className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-black mb-4 text-slate-900">Beasiswa Khusus</h3>
                <p className="text-4xl font-black text-amber-600 mb-2">Hingga 50%</p>
                <p className="text-slate-400 text-xs mb-8 font-medium uppercase tracking-wider">Academic & Merit Scholarships</p>
                <ul className="space-y-4">
                   <li className="flex items-center gap-3 text-sm text-slate-600">
                     <span className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                       <CheckCircle2 className="w-4 h-4 text-amber-600" />
                     </span>
                     Potongan SPP Sesuai Nilai
                   </li>
                   <li className="flex items-center gap-3 text-sm text-slate-600">
                     <span className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                       <CheckCircle2 className="w-4 h-4 text-amber-600" />
                     </span>
                     Jalur Prestasi Nasional
                   </li>
                </ul>
             </Card>
          </div>

          <div className="max-w-4xl mx-auto mb-32">
             <div className="text-center mb-12">
               <h2 className="text-4xl font-black mb-4 text-slate-900">Pertanyaan Umum</h2>
               <p className="text-slate-500">Semua yang perlu Anda ketahui tentang administrasi keuangan.</p>
             </div>
             <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="item-1" className="border-none bg-white rounded-[2.5rem] px-10 py-4 shadow-sm border border-slate-100 transition-all hover:border-brand/20">
                  <AccordionTrigger className="hover:no-underline font-bold text-xl text-slate-900">Apakah biaya kuliah bisa diangsur?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 pb-6 text-lg leading-relaxed">
                    Ya, STMIK IKMI Cirebon menyediakan skema pembayaran angsuran bulanan yang sangat fleksibel untuk membantu mahasiswa dan orang tua mengelola keuangan pendidikan dengan lebih baik tanpa dibebani biaya bunga.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-none bg-white rounded-[2.5rem] px-10 py-4 shadow-sm border border-slate-100 transition-all hover:border-brand/20">
                  <AccordionTrigger className="hover:no-underline font-bold text-xl text-slate-900">Apakah ada biaya tambahan untuk praktikum?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 pb-6 text-lg leading-relaxed">
                    Tidak ada biaya tambahan mendadak. Biaya SPP yang Anda bayarkan sudah bersifat "All-In", mencakup praktikum, akses laboratorium 24/7, dan seluruh fasilitas digital kampus.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-none bg-white rounded-[2.5rem] px-10 py-4 shadow-sm border border-slate-100 transition-all hover:border-brand/20">
                  <AccordionTrigger className="hover:no-underline font-bold text-xl text-slate-900">Kapan batas akhir pendaftaran beasiswa?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 pb-6 text-lg leading-relaxed">
                    Penerimaan beasiswa dibuka sepanjang gelombang pendaftaran, namun kuota beasiswa bersifat terbatas per prodi. Kami sarankan Anda mendaftar di Gelombang 1 untuk peluang beasiswa tertinggi.
                  </AccordionContent>
                </AccordionItem>
             </Accordion>
          </div>

          <div className="p-12 md:p-20 bg-surface border-2 border-brand/10 rounded-[4rem] flex flex-col md:flex-row items-center gap-12 relative overflow-hidden backdrop-blur-xl">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 blur-3xl" />
             <div className="w-24 h-24 bg-brand rounded-[2rem] flex items-center justify-center text-white shrink-0 shadow-2xl shadow-brand/20 relative z-10">
                <FileText className="w-12 h-12" />
             </div>
             <div className="flex-1 relative z-10 text-center md:text-left">
                <h3 className="text-3xl font-black mb-3 text-slate-900">Rincian Biaya Lengkap</h3>
                <p className="text-slate-600 text-lg">Unduh dokumen PDF rincian biaya perkuliahan per semester untuk evaluasi keluarga Anda.</p>
             </div>
             <Button variant="default" size="lg" className="rounded-full h-16 px-12 text-lg font-bold bg-brand hover:bg-brand-dark text-white shadow-xl shadow-brand/20 relative z-10">
               Unduh PDF Rincian
             </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

