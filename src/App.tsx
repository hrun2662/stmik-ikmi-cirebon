import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Programs from "./pages/Programs";
import Register from "./pages/Register";
import Tuition from "./pages/Tuition";
import AdmissionInfo from "./pages/AdmissionInfo";
import ChatPage from "./pages/ChatPage";
import Contact from "./pages/Contact";
import Scholarship from "./pages/Scholarship";
import ProgramDetail from "./pages/ProgramDetail";
import AiCounselor from "./components/AiCounselor";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/:id" element={<ProgramDetail />} />
            <Route path="/admission-info" element={<AdmissionInfo />} />
            <Route path="/tuition" element={<Tuition />} />
            <Route path="/scholarship" element={<Scholarship />} />
            <Route path="/register" element={<Register />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/chat" element={<ChatPage />} />
          </Routes>
        </main>
        <Footer />
        <AiCounselor />
        <Toaster />
      </div>
    </Router>
  );
}
