import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Heart, Users } from "lucide-react";

const benefits = [
  {
    icon: MapPin,
    title: "위치 기반 신속 대응",
    description: "실종 지역을 중심으로 빠르게 정보를 공유하고, 주변 사람들의 도움을 받을 수 있어요."
  },
  {
    icon: Heart,
    title: "함께라면 가능해요",
    description: "혼자가 아니에요. 우리 모두가 당신의 소중한 가족을 찾는 데 함께할게요."
  },
  {
    icon: Users,
    title: "커뮤니티의 힘",
    description: "같은 마음을 가진 사람들이 모여 실종 반려동물을 찾는 확률을 높여요."
  }
];

export default function WhyUseSection() {
  return (
    <section className="py-16 md:py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">왜 이 서비스를 사용해야 할까요?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            반려동물은 가족이에요. 잃어버린 가족을 찾는 건 혼자서는 어려워요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="hover-elevate transition-all duration-200">
              <CardContent className="pt-8 pb-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground">
            지금까지 <span className="text-primary font-bold text-2xl">287마리</span>의 반려동물을 찾았어요 ✨
          </p>
        </div>
      </div>
    </section>
  );
}
