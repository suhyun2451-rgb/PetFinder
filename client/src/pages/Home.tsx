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

      <footer className="bg-muted/30 py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-semibold mb-2">사업자 정보</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>사업자명: 로케팻</p>
                <p>개인정보책임자: 박수현</p>
                <p>주소: 성북구 정릉로 77 국민대학교 경영관</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-muted-foreground">
                © 2024 로케팻. 소중한 가족을 함께 찾아요.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
