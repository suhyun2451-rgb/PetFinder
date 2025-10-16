import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Reunited_pet_owner_hero_image_c58f009b.png";

export default function HeroSection() {
  const scrollToForm = () => {
    const formElement = document.getElementById('pet-report-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-[85vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          잃어버린 우리 아이,<br />함께 찾아요
        </h1>
        <p className="text-lg md:text-xl mb-8 text-white/90 max-w-2xl mx-auto">
          위치 기반 반려동물 찾기 서비스로 소중한 가족을 다시 만날 수 있어요
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground px-8 py-6 text-lg"
            onClick={scrollToForm}
            data-testid="button-report-pet"
          >
            실종 신고하기
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="backdrop-blur-md bg-white/20 border-white/30 text-white hover:bg-white/30 px-8 py-6 text-lg"
            onClick={scrollToForm}
            data-testid="button-learn-more"
          >
            자세히 알아보기
          </Button>
        </div>
      </div>
    </section>
  );
}
