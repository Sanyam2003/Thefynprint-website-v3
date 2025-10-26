import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EditorLetter from "@/components/EditorLetter";
import FinancialCompass from "@/components/FinancialCompass";
import StartLearning from "@/components/StartLearning";
import FeaturedContent from "@/components/FeaturedContent";
import FAQSection from "@/components/FAQSection.tsx";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button"; // Assuming this path
import { Link } from "wouter"; // Assuming you use wouter for routing
import { Calendar, Users, User } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <EditorLetter />
      <FinancialCompass />
      <div id="start-learning">
        <StartLearning />
      </div>
      <FeaturedContent />
      <FAQSection />
      <Footer />
    </div>
  );
}
