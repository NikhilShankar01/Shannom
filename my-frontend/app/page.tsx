import Navbar from "@/component/Navbar";
import Hero from "../component/Hero";
import Footer from "@/component/Footer";
import PoweringGov from "@/component/home/PoweringGov";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <PoweringGov />
      <Footer />
    
    </main>
  );
}
