import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Users, Video, CheckCircle } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "무료 세미나 - 트러스트 매니지",
  description: "가족신탁에 대한 무료 온라인 세미나에 참여하세요.",
};

export default function SeminarPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              가족신탁 무료 온라인 세미나
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8">
              가족신탁에 대해 자세히 알아보고 싶으신가요?
              <br />
              전문가가 직접 설명해드리는 무료 온라인 세미나에 참여하세요.
            </p>
            <Button size="lg" asChild>
              <Link href="/consultation">지금 바로 신청하기</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Video className="h-8 w-8 text-primary" />
                    <CardTitle>온라인 세미나</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    집에서 편하게 참여할 수 있는 온라인 세미나입니다.
                    화상 회의 플랫폼을 통해 실시간으로 질문하고 답변을 받을 수 있습니다.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">실시간 질의응답</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">전문가 직접 설명</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">자료 제공</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="h-8 w-8 text-primary" />
                    <CardTitle>세미나 내용</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">가족신탁이란 무엇인가?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">가족신탁의 장점과 활용 방법</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">후견 제도와의 차이점</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">실제 사례 소개</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">비용 및 절차 안내</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">세미나 일정</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Calendar className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">일정</h3>
                      <p className="text-gray-600">매주 화요일, 목요일 오후 2시</p>
                      <p className="text-gray-600">매주 토요일 오전 10시</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">소요 시간</h3>
                      <p className="text-gray-600">약 60분 (설명 40분 + 질의응답 20분)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Users className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">참가 인원</h3>
                      <p className="text-gray-600">최대 10명 (소규모로 개인 맞춤 상담 가능)</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/10">
              <CardHeader>
                <CardTitle className="text-2xl">참가 신청 방법</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">1. 온라인 신청</h3>
                  <p className="text-gray-700">
                    아래 버튼을 클릭하여 무료 상담 신청 폼을 작성해주세요.
                    원하시는 세미나 일정을 선택하실 수 있습니다.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">2. 확인 연락</h3>
                  <p className="text-gray-700">
                    신청하신 내용을 확인한 후 담당자가 연락을 드립니다.
                    세미나 참여 방법과 필요한 자료를 안내해드립니다.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">3. 세미나 참여</h3>
                  <p className="text-gray-700">
                    안내받은 날짜와 시간에 온라인으로 접속하여 세미나에 참여하세요.
                    질문이 있으시면 언제든지 말씀해주세요.
                  </p>
                </div>
                <div className="pt-4">
                  <Button size="lg" asChild>
                    <Link href="/consultation">무료 세미나 신청하기</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

