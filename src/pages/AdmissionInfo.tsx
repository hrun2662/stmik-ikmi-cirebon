import { motion } from "framer-motion";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  FileCheck,
  ClipboardList,
  Mail,
  Phone,
  MessageSquare
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";

export default function AdmissionInfo() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
             <motion.div
               initial={{ opacity: 0, x: -30 }}
               animate={{ opacity: 1, x: 0 }}
             >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 text-brand text-[10px] font-black uppercase tracking-widest mb-6">
                  Jadwal & Persyaratan
                </div>
                <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">Panduan <br /> Penerimaan.</h1>
                <p className="text-slate-500 text-lg leading-relaxed mb-10">
                  Temukan informasi detail mengenai jadwal gelombang pendaftaran, persyaratan dokumen, dan tata cara seleksi masuk STMIK IKMI Cirebon.
                </p>

                <div className="space-y-6">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0">
                        <Calendar className="w-6 h-6 text-brand" />
                      </div>
                      <div>
                        <p className="text-sm font-black">Gelombang 1 (Dini)</p>
                        <p className="text-xs text-slate-400 font-medium tracking-tight">Januari - Maret 2026</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-brand/10 flex items-center justify-center shrink-0">
                        <Clock className="w-6 h-6 text-brand" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-brand">Gelombang 2 (Reguler 1) - SEKARANG!</p>
                        <p className="text-xs text-slate-400 font-medium tracking-tight">April - Juni 2026</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0">
                        <Calendar className="w-6 h-6 text-brand" />
                      </div>
                      <div>
                        <p className="text-sm font-black">Gelombang 3 (Reguler 2)</p>
                        <p className="text-xs text-slate-400 font-medium tracking-tight">Juli - Agustus 2026</p>
                      </div>
                   </div>
                </div>
             </motion.div>

             <div className="relative">
                <Card className="p-10 rounded-[3rem] border-transparent shadow-2xl bg-slate-50 relative z-10 overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 blur-3xl" />
                   <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                     <FileCheck className="w-7 h-7 text-brand" /> Persyaratan Dokumen
                   </h3>
                   <ul className="space-y-6">
                      <li className="flex gap-4">
                         <div className="w-6 h-6 rounded-full bg-brand text-white flex items-center justify-center text-[10px] font-black shrink-0">01</div>
                         <p className="text-sm text-slate-600 font-medium">Scan Ijazah / SKL (Surat Keterangan Lulus) yang dilegalisir.</p>
                      </li>
                      <li className="flex gap-4">
                         <div className="w-6 h-6 rounded-full bg-brand text-white flex items-center justify-center text-[10px] font-black shrink-0">02</div>
                         <p className="text-sm text-slate-600 font-medium">Scan Fotocopy KTP dan Kartu Keluarga (KK).</p>
                      </li>
                      <li className="flex gap-4">
                         <div className="w-6 h-6 rounded-full bg-brand text-white flex items-center justify-center text-[10px] font-black shrink-0">03</div>
                         <p className="text-sm text-slate-600 font-medium">Pas Foto Terbaru ukuran 3x4 (Background Merah/Biru).</p>
                      </li>
                      <li className="flex gap-4">
                         <div className="w-6 h-6 rounded-full bg-brand text-white flex items-center justify-center text-[10px] font-black shrink-0">04</div>
                         <p className="text-sm text-slate-600 font-medium">Scan Rapor Semester 1-5 (Khusus Jalur Prestasi).</p>
                      </li>
                   </ul>
                   <Separator className="my-10 bg-slate-200" />
                   <div className="p-6 bg-white rounded-3xl border border-slate-100 italic text-[11px] text-slate-500 leading-relaxed">
                     *Semua dokumen diunggah dalam format PDF/JPG/PNG dengan ukuran maksimal 2MB per file melalui dashboard pendaftaran.
                   </div>
                </Card>
                <div className="absolute inset-0 bg-brand/5 blur-3xl -z-10 animate-pulse" />
             </div>
          </div>

          <div className="bg-surface border-2 border-brand/10 rounded-[4rem] p-12 md:p-20 text-slate-900 grid grid-cols-1 md:grid-cols-3 gap-12">
             <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-brand/10 flex items-center justify-center mb-6 text-brand">
                  <ClipboardList className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-xl mb-3 text-slate-900">One Day Service</h4>
                <p className="text-slate-600 text-xs mb-6">Hasil seleksi dan kelengkapan administrasi dapat diselesaikan dalam waktu 1 hari kerja.</p>
                <div className="pt-2">
                  <Link to="/register" className="inline-flex items-center px-6 py-2 bg-brand text-white rounded-full text-xs font-bold hover:bg-brand-dark transition-all">Daftar Online</Link>
                </div>
             </div>
             <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-brand/10 flex items-center justify-center mb-6 text-brand">
                  <MapPin className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-xl mb-3 text-slate-900">Offline Center</h4>
                <p className="text-slate-600 text-xs mb-6">Mau daftar langsung? Kunjungi kampus kami di Jl. Perjuangan No. 10B, Cirebon.</p>
                <div className="pt-2">
                  <Link to="/contact" className="inline-flex items-center px-6 py-2 border-2 border-brand text-brand rounded-full text-xs font-bold hover:bg-brand hover:text-white transition-all">Cek Lokasi</Link>
                </div>
             </div>
             <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-brand/10 flex items-center justify-center mb-6 text-brand">
                  <MessageSquare className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-xl mb-3 text-slate-900">Live Support</h4>
                <p className="text-slate-600 text-xs mb-6">Layanan tanya jawab instan melalui WhatsApp dan AI Counselor di pendaftaran.</p>
                <div className="pt-2">
                  <Link to="/chat" className="inline-flex items-center px-6 py-2 bg-slate-900 text-white rounded-full text-xs font-bold hover:bg-slate-800 transition-all">Tanya AI</Link>
                </div>
             </div>
          </div>

          <div className="mt-32">
             <div className="text-center mb-16">
                <h2 className="text-4xl font-black mb-4">Alur Pendaftaran Lengkap</h2>
                <p className="text-slate-500">6 langkah mudah menjadi bagian dari keluarga besar IKMI.</p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {[
                  { title: "Registrasi Akun", desc: "Isi formulir pendaftaran awal melalui website resmi." },
                  { title: "Login Dashboard", desc: "Masuk ke portal mahasiswa baru dengan akun yang didaftarkan." },
                  { title: "Upload Dokumen", desc: "Unggah berkas persyaratan digital Anda dalam format PDF/JPG." },
                  { title: "Tes Seleksi", desc: "Ikuti ujian masuk online/offline sesuai jadwal." },
                  { title: "Wawancara", desc: "Sesi diskusi mengenai minat bakat dengan tim penguji." },
                  { title: "Daftar Ulang", desc: "Penyelesaian administrasi dan pengambilan atribut kampus." }
                ].map((step, i) => (
                  <div key={i} className="group p-8 rounded-[2.5rem] bg-slate-50 hover:bg-white border-2 border-transparent hover:border-brand/10 hover:shadow-xl transition-all">
                    <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center font-black text-sm mb-6 group-hover:scale-110 transition-transform">
                      {i + 1}
                    </div>
                    <h4 className="font-bold text-slate-900 mb-2">{step.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{step.desc}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
