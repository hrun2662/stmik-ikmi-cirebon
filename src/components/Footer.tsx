import { Link } from "react-router-dom";
import { Shield, Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-surface text-slate-800 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <img 
                src="https://ikmi.ac.id/wp-content/uploads/2026/04/logo-ikmi.png" 
                alt="STMIK IKMI Logo" 
                className="h-10 md:h-12 w-auto object-contain group-hover:scale-110 transition-transform"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="text-slate-600 text-sm leading-relaxed mb-8">
              STMIK IKMI Cirebon berkomitmen menghasilkan lulusan berstandar global dalam bidang IT dan Manajemen Digital.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-200 hover:bg-brand transition-colors rounded-lg text-slate-600 hover:text-white">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-200 hover:bg-brand transition-colors rounded-lg text-slate-600 hover:text-white">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-200 hover:bg-brand transition-colors rounded-lg text-slate-600 hover:text-white">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-200 hover:bg-brand transition-colors rounded-lg text-slate-600 hover:text-white">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-slate-900">Tautan Cepat</h4>
            <ul className="space-y-4 text-slate-600 text-sm">
              <li><Link to="/programs" className="hover:text-brand transition-colors">Program Studi</Link></li>
              <li><Link to="/admission-info" className="hover:text-brand transition-colors">Informasi PMB</Link></li>
              <li><Link to="/tuition" className="hover:text-brand transition-colors">Biaya Studi</Link></li>
              <li><Link to="/scholarship" className="hover:text-brand transition-colors">Beasiswa</Link></li>
              <li><Link to="/contact" className="hover:text-brand transition-colors">Hubungi Kami</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-slate-900">Program Studi</h4>
            <ul className="space-y-4 text-slate-600 text-sm">
              <li>S1 Rekayasa Perangkat Lunak</li>
              <li>S1 Sistem Informasi</li>
              <li>S1 Informatika</li>
              <li>S1 Manajemen</li>
              <li>D3 Komputerisasi Akuntansi</li>
              <li>D3 Manajemen Informatika</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-slate-900">Kontak</h4>
            <ul className="space-y-5 text-slate-600 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-brand shrink-0" />
                <span>Jl. Perjuangan No. 10B, Karyamulya, Kec. Kesambi, Kota Cirebon, Jawa Barat</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-brand shrink-0" />
                <span>+62 811 2345 6789</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-brand shrink-0" />
                <span>pmb@ikmi.ac.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
          <p>© 2026 STMIK IKMI Cirebon. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-brand transition-colors">Kebijakan Privasi</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
