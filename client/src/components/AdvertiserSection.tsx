import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Megaphone } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function AdvertiserSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    companyName: '',
    representativeName: '',
    phone: '',
    email: ''
  });

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest('/api/advertiser-applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      toast({
        title: "광고 신청이 접수되었습니다",
        description: "담당자가 검토 후 연락드리겠습니다.",
      });
      setFormData({
        companyName: '',
        representativeName: '',
        phone: '',
        email: ''
      });
    },
    onError: (error: any) => {
      toast({
        title: "광고 신청 실패",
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
    <section className="py-16 md:py-24 px-6 bg-accent/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Megaphone className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">광고주 모집</h2>
            </div>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              <strong className="text-foreground">반려동물 찾기 GPS가 탑재된 디바이스에 광고를 넣어서</strong> 반려동물 찾기 서비스를 시작합니다.
              반려동물 관련 제품이나 서비스를 소개하고 싶으신가요?
            </p>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>월 평균 <strong className="text-foreground">10만+</strong> 방문자</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>반려동물을 사랑하는 타겟 고객층</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>합리적인 광고 비용</span>
              </div>
            </div>
          </div>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">광고 신청</CardTitle>
              <CardDescription>
                아래 정보를 입력해주시면 담당자가 연락드립니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="companyName" className="text-base">기업명</Label>
                  <Input
                    id="companyName"
                    type="text"
                    placeholder="회사 또는 브랜드명"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    required
                    className="h-12"
                    data-testid="input-company-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="representativeName" className="text-base">대표자명</Label>
                  <Input
                    id="representativeName"
                    type="text"
                    placeholder="담당자 성함"
                    value={formData.representativeName}
                    onChange={(e) => setFormData({ ...formData, representativeName: e.target.value })}
                    required
                    className="h-12"
                    data-testid="input-representative-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="advertiserPhone" className="text-base">전화번호</Label>
                  <Input
                    id="advertiserPhone"
                    type="tel"
                    placeholder="010-0000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="h-12"
                    data-testid="input-advertiser-phone"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="advertiserEmail" className="text-base">이메일</Label>
                  <Input
                    id="advertiserEmail"
                    type="email"
                    placeholder="contact@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="h-12"
                    data-testid="input-advertiser-email"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg"
                  data-testid="button-submit-advertiser"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? "전송 중..." : "광고 신청하기"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
