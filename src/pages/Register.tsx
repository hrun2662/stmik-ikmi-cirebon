import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  MapPin, 
  BookOpen, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  Phone,
  Mail,
  Home,
  GraduationCap,
  Sparkles,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { PROGRAMS } from "@/lib/admission-data";
import { Link } from "react-router-dom";

const STEPS = [
  { id: "personal", title: "Data Diri", icon: User },
  { id: "address", title: "Alamat & Kontak", icon: MapPin },
  { id: "academic", title: "Akademik", icon: BookOpen },
  { id: "parents", title: "Orang Tua", icon: Home },
  { id: "confirm", title: "Konfirmasi", icon: ShieldCheck }
];

export default function Register() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    nik: "",
    gender: "",
    pob: "",
    dob: "",
    email: "",
    phone: "",
    address: "",
    schoolName: "",
    schoolCity: "",
    graduationYear: "",
    programChoice: "",
    parentsName: "",
    parentsPhone: "",
    parentsJob: ""
  });

  const validateStep = (stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        return formData.fullName && formData.nik && formData.gender && formData.pob && formData.dob;
      case 1:
        return formData.email && formData.phone && formData.address;
      case 2:
        return formData.schoolName && formData.schoolCity && formData.graduationYear && formData.programChoice;
      case 3:
        return formData.parentsName && formData.parentsPhone;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (!validateStep(currentStep)) {
      toast.error("Mohon lengkapi semua field yang tersedia sebelum lanjut.");
      return;
    }
    if (currentStep < STEPS.length - 1) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setIsSuccess(true);
        toast.success("Pendaftaran berhasil terkirim!");
      } else {
        throw new Error(data.message || "Gagal mengirim data");
      }
    } catch (error: any) {
      toast.error(error.message || "Kesalahan teknis. Mohon coba lagi nanti.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="pt-24 min-h-screen bg-slate-50 flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full"
        >
          <Card className="p-12 rounded-[4rem] border-transparent shadow-2xl bg-white text-center">
            <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-10">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h1 className="text-4xl font-black mb-6 text-slate-900">Pendaftaran Berhasil!</h1>
            <p className="text-slate-600 text-lg mb-12 leading-relaxed">
              Terima kasih telah mendaftar di STMIK IKMI Cirebon. <br /> 
              Informasi pendaftaran selanjutnya dan rincian administrasi akan dikirimkan oleh tim admission kami melalui 
              <span className="font-bold text-brand"> Nomor Telepon/WhatsApp</span> dan <span className="font-bold text-brand"> Email</span> Anda.
            </p>
            <div className="space-y-4">
              <Button asChild className="w-full h-16 rounded-3xl font-bold bg-brand hover:bg-brand-dark shadow-xl shadow-brand/20">
                <Link to="/">Kembali ke Beranda</Link>
              </Button>
              <p className="text-slate-400 text-xs italic">Cek folder inbox atau spam email Anda secara berkala.</p>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-slate-50/50">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16 px-4">
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-3xl sm:text-5xl md:text-7xl font-black mb-6 text-slate-900 leading-tight"
           >
             Mulai <span className="text-brand">Karir Digitalmu</span> <br /> Disini.
           </motion.h1>
           <p className="text-slate-500 max-w-xl mx-auto text-lg leading-relaxed">Sistem pendaftaran online STMIK IKMI Cirebon membantu masa depan cerahmu dimulai lebih awal.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
           {/* Sidebar Info */}
           <div className="lg:col-span-4 space-y-8">
              <Card className="p-8 rounded-[3rem] border-transparent shadow-xl bg-white">
                 <h3 className="font-display font-black text-xl mb-8 text-slate-900 flex items-center gap-3">
                   <div className="w-2 h-8 bg-brand rounded-full" />
                   Progress Pendaftaran
                 </h3>
                 <div className="space-y-8 relative">
                    <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-slate-100 -z-0" />
                    {STEPS.map((step, i) => (
                      <div key={step.id} className="flex items-center gap-5 relative z-10">
                         <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                            i === currentStep ? "bg-brand text-white shadow-lg shadow-brand/30 scale-110" : 
                            i < currentStep ? "bg-emerald-100 text-emerald-600" : "bg-white border-2 border-slate-100 text-slate-300"
                         }`}>
                            {i < currentStep ? <CheckCircle2 className="w-6 h-6" /> : <step.icon className="w-5 h-5" />}
                         </div>
                         <div>
                            <p className={`text-sm font-bold ${i === currentStep ? "text-slate-900" : "text-slate-400"}`}>{step.title}</p>
                            <p className="text-[10px] uppercase tracking-widest font-black opacity-30">Langkah {i + 1}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </Card>

              <div className="bg-surface border-2 border-brand/10 rounded-[3rem] p-10 text-slate-900 relative overflow-hidden shadow-xl">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 blur-3xl pointer-events-none" />
                 <Sparkles className="w-10 h-10 text-brand mb-6" />
                 <h4 className="font-bold text-xl mb-4 text-slate-900 leading-tight">Perlu Bantuan?</h4>
                 <p className="text-slate-500 text-sm leading-relaxed mb-8">Tim AI Counselor kami siap membantu Anda memilih program studi yang paling cocok dengan minat Anda.</p>
                 <Button asChild variant="default" className="rounded-2xl w-full h-14 font-bold bg-brand text-white hover:bg-brand-dark shadow-lg shadow-brand/20">
                   <Link to="/chat">Konsultasi AI Sekarang</Link>
                 </Button>
              </div>
           </div>

           {/* Form Area */}
           <div className="lg:col-span-8">
              <Card className="p-10 md:p-14 rounded-[4rem] border-transparent shadow-2xl bg-white min-h-[600px] flex flex-col relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 blur-[100px] -z-0" />
                 
                 <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStep}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.4 }}
                      className="flex-1 relative z-10"
                    >
                      {currentStep === 0 && (
                        <div className="space-y-8">
                           <div>
                              <h2 className="text-4xl font-black mb-3">Biodata Pribadi</h2>
                              <p className="text-slate-500">Gunakan data yang tertera pada KTP atau Kartu Keluarga Anda.</p>
                           </div>
                           <div className="space-y-4">
                              <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Nama Lengkap</Label>
                              <Input 
                                placeholder="Masukkan nama lengkap sesuai identitas" 
                                className="rounded-2xl h-14 border-slate-100 bg-slate-50/50 font-medium"
                                value={formData.fullName}
                                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                              />
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              <div className="space-y-4">
                                 <Label className="text-xs uppercase font-black tracking-widest text-slate-400">NIK (Nomor Induk Kependudukan)</Label>
                                 <Input 
                                   placeholder="3274xxxxxxxxxxxx" 
                                   className="rounded-2xl h-14 border-slate-100 bg-slate-50/50 font-medium"
                                   value={formData.nik}
                                   onChange={(e) => setFormData({...formData, nik: e.target.value})}
                                 />
                              </div>
                              <div className="space-y-4">
                                 <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Jenis Kelamin</Label>
                                 <Select 
                                   value={formData.gender} 
                                   onValueChange={(val) => setFormData({...formData, gender: val})}
                                 >
                                    <SelectTrigger className="h-14 rounded-2xl border-slate-100 bg-slate-50/50 font-medium">
                                       <SelectValue placeholder="Pilih Jenis Kelamin" />
                                    </SelectTrigger>
                                    <SelectContent className="rounded-2xl">
                                       <SelectItem value="L">Laki-laki</SelectItem>
                                       <SelectItem value="P">Perempuan</SelectItem>
                                    </SelectContent>
                                 </Select>
                              </div>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              <div className="space-y-4">
                                 <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Tempat Lahir</Label>
                                 <Input 
                                   placeholder="Kota / Kabupaten" 
                                   className="rounded-2xl h-14 border-slate-100 bg-slate-50/50 font-medium"
                                   value={formData.pob}
                                   onChange={(e) => setFormData({...formData, pob: e.target.value})}
                                 />
                              </div>
                              <div className="space-y-4">
                                 <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Tanggal Lahir</Label>
                                 <Input 
                                   type="date"
                                   className="rounded-2xl h-14 border-slate-100 bg-slate-50/50 font-medium"
                                   value={formData.dob}
                                   onChange={(e) => setFormData({...formData, dob: e.target.value})}
                                 />
                              </div>
                           </div>
                        </div>
                      )}

                      {currentStep === 1 && (
                        <div className="space-y-8">
                           <div>
                              <h2 className="text-4xl font-black mb-3">Kontak & Alamat</h2>
                              <p className="text-slate-500">Kami akan menghubungi Anda melalui kontak di bawah ini.</p>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              <div className="space-y-4">
                                 <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Alamat Email Aktif</Label>
                                 <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <Input 
                                      placeholder="nama@email.com" 
                                      className="rounded-2xl h-14 pl-12 border-slate-100 bg-slate-50/50 font-medium"
                                      value={formData.email}
                                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    />
                                 </div>
                              </div>
                              <div className="space-y-4">
                                 <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Nomor WhatsApp</Label>
                                 <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <Input 
                                      placeholder="08xxxxxxxxxx" 
                                      className="rounded-2xl h-14 pl-12 border-slate-100 bg-slate-50/50 font-medium"
                                      value={formData.phone}
                                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                    />
                                 </div>
                              </div>
                           </div>
                           <div className="space-y-4">
                              <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Alamat Rumah Lengkap</Label>
                              <textarea 
                                className="w-full rounded-[1.5rem] border-2 border-slate-100 bg-slate-50/50 p-6 text-sm font-medium focus:outline-hidden focus:border-brand/40 focus:ring-4 focus:ring-brand/10 transition-all min-h-[160px] resize-none" 
                                placeholder="Masukkan alamat lengkap RT/RW, Kecamatan, dsb."
                                value={formData.address}
                                onChange={(e) => setFormData({...formData, address: e.target.value})}
                              />
                           </div>
                        </div>
                      )}

                      {currentStep === 2 && (
                        <div className="space-y-8">
                           <div>
                              <h2 className="text-4xl font-black mb-3">Informasi Akademik</h2>
                              <p className="text-slate-500">Pilih program studi yang Anda minati.</p>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              <div className="space-y-4">
                                 <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Asal Sekolah</Label>
                                 <Input 
                                   placeholder="SMA / SMK / MA Asal" 
                                   className="rounded-2xl h-14 border-slate-100 bg-slate-50/50 font-medium"
                                   value={formData.schoolName}
                                   onChange={(e) => setFormData({...formData, schoolName: e.target.value})}
                                 />
                              </div>
                              <div className="space-y-4">
                                 <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Tahun Lulus</Label>
                                 <Input 
                                   placeholder="Contoh: 2026" 
                                   className="rounded-2xl h-14 border-slate-100 bg-slate-50/50 font-medium"
                                   value={formData.graduationYear}
                                   onChange={(e) => setFormData({...formData, graduationYear: e.target.value})}
                                 />
                              </div>
                           </div>
                           <div className="space-y-4">
                              <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Kota Sekolah</Label>
                              <Input 
                                placeholder="Kota Lokasi Sekolah Asal" 
                                className="rounded-2xl h-14 border-slate-100 bg-slate-50/50 font-medium"
                                value={formData.schoolCity}
                                onChange={(e) => setFormData({...formData, schoolCity: e.target.value})}
                              />
                           </div>
                           <div className="space-y-6 pt-4">
                              <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Pilihan Program Studi</Label>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {PROGRAMS.map(p => (
                                  <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => setFormData({...formData, programChoice: p.id})}
                                    className={`p-5 rounded-3xl border-2 text-left transition-all flex items-center justify-between group ${
                                      formData.programChoice === p.id 
                                        ? "border-brand bg-brand/5 shadow-md" 
                                        : "border-slate-100 hover:border-slate-200"
                                    }`}
                                  >
                                    <div>
                                      <p className={`font-bold text-sm ${formData.programChoice === p.id ? "text-brand" : "text-slate-700"}`}>{p.name}</p>
                                      <p className="text-[10px] text-slate-400 uppercase font-black tracking-tighter mt-1">{p.alias}</p>
                                    </div>
                                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                                      formData.programChoice === p.id ? "bg-brand border-brand text-white" : "border-slate-200 group-hover:border-slate-300"
                                    }`}>
                                      {formData.programChoice === p.id && <CheckCircle2 className="w-5 h-5" />}
                                    </div>
                                  </button>
                                ))}
                              </div>
                           </div>
                        </div>
                      )}

                      {currentStep === 3 && (
                        <div className="space-y-8">
                           <div>
                              <h2 className="text-4xl font-black mb-3">Data Orang Tua</h2>
                              <p className="text-slate-500">Diperlukan untuk keperluan koordinasi administrasi pendidikan.</p>
                           </div>
                           <div className="space-y-4">
                              <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Nama Lengkap Ayah/Ibu/Wali</Label>
                              <Input 
                                placeholder="Masukkan nama orang tua atau wali" 
                                className="rounded-2xl h-14 border-slate-100 bg-slate-50/50 font-medium"
                                value={formData.parentsName}
                                onChange={(e) => setFormData({...formData, parentsName: e.target.value})}
                              />
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              <div className="space-y-4">
                                 <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Nomor Telepon Orang Tua</Label>
                                 <Input 
                                   placeholder="08xxxxxxxxxx" 
                                   className="rounded-2xl h-14 border-slate-100 bg-slate-50/50 font-medium"
                                   value={formData.parentsPhone}
                                   onChange={(e) => setFormData({...formData, parentsPhone: e.target.value})}
                                 />
                              </div>
                              <div className="space-y-4">
                                 <Label className="text-xs uppercase font-black tracking-widest text-slate-400">Pekerjaan</Label>
                                 <Input 
                                   placeholder="Contoh: Wiraswasta, PNS, dsb." 
                                   className="rounded-2xl h-14 border-slate-100 bg-slate-50/50 font-medium"
                                   value={formData.parentsJob}
                                   onChange={(e) => setFormData({...formData, parentsJob: e.target.value})}
                                 />
                              </div>
                           </div>
                        </div>
                      )}

                      {currentStep === 4 && (
                        <div className="space-y-8 text-center py-6">
                           <div className="w-24 h-24 bg-brand/10 text-brand rounded-full flex items-center justify-center mx-auto mb-8">
                             <ShieldCheck className="w-12 h-12" />
                           </div>
                           <h2 className="text-4xl font-black text-slate-900 leading-tight">Konfirmasi Data Akhir</h2>
                           <p className="text-slate-500 max-w-md mx-auto text-lg leading-relaxed">Pastikan semua informasi yang Anda isi sudah benar. Anda dapat kembali untuk memperbaiki sebelum mengirim.</p>
                           
                           <Card className="p-10 bg-slate-50 border-slate-100 rounded-[3rem] text-left max-w-2xl mx-auto mt-10">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                 <div className="space-y-4">
                                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Identitas Dasar</div>
                                    <div className="space-y-1">
                                       <p className="text-sm font-black text-slate-900">{formData.fullName || "-"}</p>
                                       <p className="text-[11px] text-slate-500">{formData.nik || "-"}</p>
                                    </div>
                                 </div>
                                 <div className="space-y-4">
                                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Kontak</div>
                                    <div className="space-y-1">
                                       <p className="text-sm font-black text-slate-900">{formData.phone || "-"}</p>
                                       <p className="text-[11px] text-slate-500">{formData.email || "-"}</p>
                                    </div>
                                 </div>
                                 <div className="space-y-4 col-span-1 md:col-span-2">
                                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Program Pilihan</div>
                                    <div className="inline-flex items-center gap-3 bg-brand/10 px-4 py-2 rounded-xl">
                                       <GraduationCap className="w-5 h-5 text-brand" />
                                       <span className="font-black text-brand text-sm">{PROGRAMS.find(p => p.id === formData.programChoice)?.name || "Silahkan pilih program studi"}</span>
                                    </div>
                                 </div>
                              </div>
                           </Card>
                        </div>
                      )}
                    </motion.div>
                 </AnimatePresence>

                 <div className="mt-16 pt-10 border-t border-slate-50 flex items-center justify-between relative z-10">
                    <Button
                      variant="ghost"
                      onClick={prevStep}
                      disabled={currentStep === 0 || isSubmitting}
                      className={`rounded-2xl h-14 px-8 font-black transition-all ${currentStep === 0 ? "opacity-0 invisible" : "opacity-100 visible"}`}
                    >
                      <ArrowLeft className="mr-3 w-5 h-5" /> Kembali
                    </Button>
                    
                    {currentStep < STEPS.length - 1 ? (
                      <Button
                        onClick={nextStep}
                        className="rounded-2xl h-14 px-12 font-black shadow-xl shadow-brand/20 bg-slate-900 hover:bg-slate-800 text-white group"
                      >
                        Tahap Selanjutnya <ChevronRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    ) : (
                      <Button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="rounded-2xl h-14 px-12 font-black shadow-xl shadow-emerald-500/20 bg-emerald-600 hover:bg-emerald-700 text-white min-w-[200px]"
                      >
                        {isSubmitting ? (
                          <><Loader2 className="mr-3 w-5 h-5 animate-spin" /> Mengirim...</>
                        ) : (
                          <><Zap className="mr-3 w-5 h-5 fill-white" /> Kirim Sekarang</>
                        )}
                      </Button>
                    )}
                 </div>
              </Card>
           </div>
        </div>
      </div>
    </div>
  );
}
