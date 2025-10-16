import { useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import ThemeToggle from "@/components/ThemeToggle";
import { PawPrint, LogOut, Mail, Phone } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { PetReport, AdvertiserApplication } from "@shared/schema";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (!isLoggedIn) {
      setLocation('/admin/login');
    }
  }, [setLocation]);

  const { data: petReports = [], isLoading: isPetReportsLoading } = useQuery<PetReport[]>({
    queryKey: ['/api/pet-reports'],
  });

  const { data: advertiserApplications = [], isLoading: isAdvertisersLoading } = useQuery<AdvertiserApplication[]>({
    queryKey: ['/api/advertiser-applications'],
  });

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    setLocation('/admin/login');
  };

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="border-b bg-background px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PawPrint className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">관리자 대시보드</span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button 
              variant="ghost" 
              onClick={handleLogout}
              data-testid="button-logout"
            >
              <LogOut className="h-5 w-5 mr-2" />
              로그아웃
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">신청 관리</h1>
          <p className="text-muted-foreground">제출된 신청서를 확인하고 관리하세요</p>
        </div>

        <Tabs defaultValue="pets" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="pets" data-testid="tab-pet-reports">
              반려동물 신청 ({petReports.length})
            </TabsTrigger>
            <TabsTrigger value="advertisers" data-testid="tab-advertisers">
              광고 신청 ({advertiserApplications.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pets">
            <Card>
              <CardHeader>
                <CardTitle>반려동물 찾기 신청</CardTitle>
                <CardDescription>
                  접수된 실종 반려동물 신고 목록입니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isPetReportsLoading ? (
                  <div className="text-center py-8 text-muted-foreground">데이터를 불러오는 중...</div>
                ) : petReports.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">아직 접수된 신청이 없습니다</div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>실종 날짜</TableHead>
                          <TableHead>실종 지역</TableHead>
                          <TableHead>반려동물 정보</TableHead>
                          <TableHead>연락처</TableHead>
                          <TableHead>상태</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {petReports.map((report) => (
                          <TableRow key={report.id} data-testid={`row-pet-report-${report.id}`}>
                            <TableCell className="font-medium">{report.lostDate}</TableCell>
                            <TableCell>{report.lostLocation}</TableCell>
                            <TableCell>
                              <div>
                                <div className="font-medium">{report.petName}</div>
                                <div className="text-sm text-muted-foreground">{report.petSpecies}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2 text-sm">
                                  <Mail className="h-3 w-3" />
                                  {report.email}
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <Phone className="h-3 w-3" />
                                  {report.phone}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="secondary">접수완료</Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advertisers">
            <Card>
              <CardHeader>
                <CardTitle>광고 신청</CardTitle>
                <CardDescription>
                  접수된 광고 신청 목록입니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isAdvertisersLoading ? (
                  <div className="text-center py-8 text-muted-foreground">데이터를 불러오는 중...</div>
                ) : advertiserApplications.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">아직 접수된 신청이 없습니다</div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>기업명</TableHead>
                          <TableHead>대표자명</TableHead>
                          <TableHead>연락처</TableHead>
                          <TableHead>상태</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {advertiserApplications.map((advertiser) => (
                          <TableRow key={advertiser.id} data-testid={`row-advertiser-${advertiser.id}`}>
                            <TableCell className="font-medium">{advertiser.companyName}</TableCell>
                            <TableCell>{advertiser.representativeName}</TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2 text-sm">
                                  <Mail className="h-3 w-3" />
                                  {advertiser.email}
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <Phone className="h-3 w-3" />
                                  {advertiser.phone}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="secondary">접수완료</Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
