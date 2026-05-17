import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles, Zap, Shield, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "bot";
  content: string;
}

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Selamat datang di Konsultasi AI IKMI. Saya di sini untuk membantu Anda memilih program studi yang tepat, memberikan info biaya, dan jalur pendaftaran. Ada yang ingin ditanyakan?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = scrollRef.current?.querySelector('[data-radix-scroll-area-viewport]');
    if (viewport) {
      viewport.scrollTop = viewport.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: "bot", content: data.text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: "bot", content: "Maaf, sistem sedang sibuk. Silakan coba lagi nanti." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-50 flex flex-col">
      <div className="max-w-5xl mx-auto w-full px-6 py-10 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link to="/" className="text-slate-500 hover:text-brand flex items-center gap-2 text-sm font-medium transition-colors mb-2">
              <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
            </Link>
            <h1 className="text-4xl font-black">Konsultasi <span className="text-brand">AI Counselor.</span></h1>
          </div>
          <div className="hidden md:flex items-center gap-4">
             <div className="px-4 py-2 bg-emerald-100 text-emerald-600 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live Now
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 flex-1">
          {/* Chat area */}
          <div className="lg:col-span-8 flex flex-col">
            <Card className="flex-1 flex flex-col overflow-hidden rounded-[2.5rem] border-transparent shadow-2xl bg-white">
              <div className="p-6 border-b bg-slate-50/50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand text-white flex items-center justify-center shadow-lg shadow-brand/20">
                  <Bot className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-bold">IKMI Assistant</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">AI Powered Counselor</p>
                </div>
              </div>

              <ScrollArea className="flex-1 p-6 h-[500px]" ref={scrollRef}>
                <div className="space-y-6">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={cn(
                        "flex gap-4 max-w-[85%]",
                        msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                      )}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs",
                        msg.role === "user" ? "bg-slate-100" : "bg-brand text-white"
                      )}>
                        {msg.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                      </div>
                      <div className={cn(
                        "p-4 rounded-2xl text-sm leading-relaxed shadow-xs",
                        msg.role === "user" 
                          ? "bg-brand text-white rounded-tr-none" 
                          : "bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/50"
                      )}>
                        {msg.content}
                      </div>
                    </motion.div>
                  ))}
                  {isLoading && (
                    <div className="flex gap-4 max-w-[85%] mr-auto">
                      <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none flex gap-1 items-center">
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              <div className="p-6 bg-slate-50/50 border-t">
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                  className="relative"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Tanyakan tentang beasiswa, prodi, atau pendaftaran..."
                    className="w-full bg-white border-2 border-slate-100 rounded-[1.5rem] pl-6 pr-20 py-4 text-sm focus:outline-hidden focus:border-brand/40 transition-all shadow-lg shadow-slate-200/50"
                  />
                  <Button 
                    type="submit" 
                    disabled={isLoading} 
                    className="absolute right-2 top-2 bottom-2 rounded-[1.2rem] px-5 shadow-lg shadow-brand/20"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
                <div className="flex items-center gap-6 mt-4 px-2">
                   <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1.5 uppercase tracking-widest">
                     <Sparkles className="w-3 h-3 text-amber-500" /> Powered by Gemini AI
                   </span>
                   <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1.5 uppercase tracking-widest">
                     <Zap className="w-3 h-3 text-blue-500" /> Instant Response
                   </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Info sidebar */}
          <div className="lg:col-span-4 space-y-8">
             <Card className="p-8 rounded-[2.5rem] border-transparent shadow-xl bg-white">
                <h4 className="font-bold text-lg mb-6 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-brand" /> Topik Populer
                </h4>
                <Accordion type="single" collapsible className="w-full space-y-2">
                   {[
                     { q: "Berapa biaya kuliah per semester?", a: "Biaya kuliah bervariasi mulai dari Rp 600.000 per bulan tergantung skema yang diambil. Cek halaman Biaya Kuliah untuk detailnya." },
                     { q: "Jalur beasiswa apa saja yang tersedia?", a: "Kami menyediakan Beasiswa Prestasi, KIP-Kuliah, dan Beasiswa Yayasan bagi warga Cirebon dan sekitarnya." },
                     { q: "Bagaimana cara daftar online?", a: "Cukup klik tombol 'Daftar Sekarang' di menu utama dan lengkapi formulir 5 langkah kami." },
                     { q: "Apa perbedaan S1 Informatika dan RPL?", a: "Informatika lebih luas mencakup AI & Network, sedangkan RPL (Rekayasa Perangkat Lunak) fokus pada pembuatan software." },
                     { q: "Lokasi kampus IKMI Cirebon?", a: "Kampus utama kami berlokasi di Jl. Perjuangan No. 10B, Kota Cirebon." }
                   ].map((faq, i) => (
                     <AccordionItem key={i} value={`faq-${i}`} className="border-none bg-slate-50 rounded-2xl px-4">
                        <AccordionTrigger className="hover:no-underline text-left text-xs font-bold text-slate-700 py-3">
                          {faq.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-[11px] text-slate-500 pb-3 leading-relaxed">
                          {faq.a}
                          <button 
                            onClick={() => setInput(faq.q)}
                            className="block mt-2 text-brand font-black uppercase tracking-tighter"
                          >
                            Tanyakan lebih lanjut →
                          </button>
                        </AccordionContent>
                     </AccordionItem>
                   ))}
                </Accordion>
             </Card>

             <div className="bg-surface border-2 border-brand/10 rounded-[2.5rem] p-8 text-slate-900 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 blur-3xl" />
                <h4 className="font-bold text-lg mb-4 text-slate-900">Siap untuk bergabung?</h4>
                <p className="text-slate-600 text-xs leading-relaxed mb-6">Jangan tunda masa depanmu. Daftar sekarang dan amankan kursimu di IKMI.</p>
                <Button asChild className="w-full rounded-2xl py-6 font-bold shadow-lg shadow-brand/20 bg-brand text-white hover:bg-brand-dark">
                  <Link to="/register">Daftar Online Sekarang</Link>
                </Button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
