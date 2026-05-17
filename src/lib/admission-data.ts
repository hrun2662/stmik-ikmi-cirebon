import { 
  Code, 
  Database, 
  Globe, 
  BarChart, 
  Settings, 
  Cpu, 
  Users, 
  Zap, 
  Shield, 
  GraduationCap,
  BookOpen,
  Monitor
} from "lucide-react";

export const PROGRAMS = [
  {
    id: "rpl",
    name: "S1 Rekayasa Perangkat Lunak",
    alias: "Software Engineering",
    icon: Code,
    description: "Fokus pada pengembangan perangkat lunak skala besar, mobile apps, dan AI.",
    benefits: ["Fullstack Development", "AI & Data Science", "Cloud Computing"],
    color: "from-blue-500 to-indigo-600"
  },
  {
    id: "si",
    name: "S1 Sistem Informasi",
    alias: "Information Systems",
    icon: Database,
    description: "Menghubungkan bisnis dengan teknologi melalui analisis sistem dan manajemen data.",
    benefits: ["Business Analytics", "IT Governance", "E-Commerce"],
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: "if",
    name: "S1 Informatika",
    alias: "Computer Science",
    icon: Cpu,
    description: "Mempelajari algoritma, keamanan jaringan, dan komputasi cerdas.",
    benefits: ["Cyber Security", "Networking", "Artificial Intelligence"],
    color: "from-indigo-500 to-purple-600"
  },
  {
    id: "manajemen",
    name: "S1 Manajemen",
    alias: "Business Management",
    icon: BarChart,
    description: "Manajemen bisnis modern berbasis teknologi informasi.",
    benefits: ["Digital Marketing", "Entrepreneurship", "Human Resource"],
    color: "from-orange-500 to-red-600"
  },
  {
    id: "ka",
    name: "D3 Komputerisasi Akuntansi",
    alias: "Accounting Information",
    icon: Settings,
    description: "Menggabungkan keahlian akuntansi dengan teknologi sistem informasi.",
    benefits: ["Taxation Tech", "Financial Audit", "SAP/ERP Systems"],
    color: "from-emerald-500 to-teal-600"
  },
  {
    id: "mi",
    name: "D3 Manajemen Informatika",
    alias: "Information Management",
    icon: Globe,
    description: "Keahlian praktis dalam manajemen sistem informasi dan multimedia.",
    benefits: ["Graphic Design", "System Support", "Web Development"],
    color: "from-rose-500 to-pink-600"
  }
];

export const ADMISSION_STEPS = [
  {
    title: "Registrasi Online",
    description: "Daftar akun melalui portal smart admission IKMI.",
    icon: Users
  },
  {
    title: "Lengkapi Data",
    description: "Unggah dokumen pendukung (ijazah, rapor, KTP).",
    icon: BookOpen
  },
  {
    title: "Tes Seleksi",
    description: "Ikuti ujian masuk berbasis komputer atau jalur prestasi.",
    icon: Zap
  },
  {
    title: "Lulus & Registrasi",
    description: "Cetak surat kelulusan dan lakukan daftar ulang.",
    icon: GraduationCap
  }
];

export const FACILITIES = [
  { name: "Laboratorium Multimedia & AI", icon: Monitor },
  { name: "Sertifikasi Internasional", icon: Shield },
  { name: "Smart Classroom", icon: Globe },
  { name: "Career Development Center", icon: Users }
];
