import HeroSection from "@/components/HeroSection";
import PetReportForm from "@/components/PetReportForm";
import WhyUseSection from "@/components/WhyUseSection";
import AdvertiserSection from "@/components/AdvertiserSection";
import ThemeToggle from "@/components/ThemeToggle";
import { PawPrint } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="absolute top-0 left-0 right-0 z-20 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <PawPrint className="h-8 w-8" />
            <span className="text-xl font-bold">반려동물 찾기</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <HeroSection />
      <WhyUseSection />
      <PetReportForm />
      <AdvertiserSection />

      <footer className="bg-muted/30 py-8 px-6 text-center text-muted-foreground">
        <p>© 2024 반려동물 찾기 서비스. 소중한 가족을 함께 찾아요.</p>
      </footer>
    </div>
  );
}
