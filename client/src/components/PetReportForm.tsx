import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Calendar } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function PetReportForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    lostDate: '',
    lostLocation: '',
    petName: '',
    petSpecies: '',
    email: '',
    phone: ''
  });

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest('/api/pet-reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      toast({
        title: "신청이 접수되었습니다",
        description: "빠른 시일 내에 연락드리겠습니다.",
      });
      setFormData({
        lostDate: '',
        lostLocation: '',
        petName: '',
        petSpecies: '',
        email: '',
        phone: ''
      });
    },
    onError: (error: any) => {
      toast({
        title: "신청 접수 실패",
        description: error.message || "다시 시도해주세요.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <section id="pet-report-form" className="py-16 md:py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-3xl md:text-4xl font-bold mb-2">실종 반려동물 신고</CardTitle>
            <CardDescription className="text-base">
              소중한 가족을 찾을 수 있도록 정확한 정보를 입력해주세요
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="lostDate" className="text-base">실종 날짜</Label>
                  <div className="relative">
                    <Input
                      id="lostDate"
                      type="date"
                      value={formData.lostDate}
                      onChange={(e) => setFormData({ ...formData, lostDate: e.target.value })}
                      required
                      className="h-12"
                      data-testid="input-lost-date"
                    />
                    <Calendar className="absolute right-3 top-3 h-5 w-5 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lostLocation" className="text-base">실종 지역</Label>
                  <Input
                    id="lostLocation"
                    type="text"
                    placeholder="예: 서울시 강남구 역삼동"
                    value={formData.lostLocation}
                    onChange={(e) => setFormData({ ...formData, lostLocation: e.target.value })}
                    required
                    className="h-12"
                    data-testid="input-lost-location"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="petName" className="text-base">반려동물 이름</Label>
                  <Input
                    id="petName"
                    type="text"
                    placeholder="예: 뽀삐"
                    value={formData.petName}
                    onChange={(e) => setFormData({ ...formData, petName: e.target.value })}
                    required
                    className="h-12"
                    data-testid="input-pet-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="petSpecies" className="text-base">반려동물 종</Label>
                  <Input
                    id="petSpecies"
                    type="text"
                    placeholder="예: 골든 리트리버"
                    value={formData.petSpecies}
                    onChange={(e) => setFormData({ ...formData, petSpecies: e.target.value })}
                    required
                    className="h-12"
                    data-testid="input-pet-species"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base">이메일</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="h-12"
                    data-testid="input-email"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-base">전화번호</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="010-0000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="h-12"
                    data-testid="input-phone"
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-lg"
                data-testid="button-submit-pet-report"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? "전송 중..." : "신청하기"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
