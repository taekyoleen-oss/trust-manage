import RequestForm from "@/components/RequestForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, Clock, CheckCircle } from "lucide-react";

export const metadata = {
  title: "무료 상담 - 트러스트 매니지",
  description: "가족신탁 전문가와 무료 상담을 받아보세요.",
};

export default function ConsultationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              무료 상담
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8">
              가족신탁 전문가와 함께 고민을 해결해보세요.
              <br />
              상담은 무료이며, 전국 어디서나 가능합니다.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Phone className="h-8 w-8 text-primary" />
                    <CardTitle className="text-lg">전화 상담</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary mb-2">02-1234-5678</p>
                  <p className="text-sm text-gray-600">평일 9:00 ~ 18:00</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Mail className="h-8 w-8 text-primary" />
                    <CardTitle className="text-lg">이메일 상담</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-semibold mb-2">info@trustmanage.co.kr</p>
                  <p className="text-sm text-gray-600">24시간 접수 가능</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className="h-8 w-8 text-primary" />
                    <CardTitle className="text-lg">온라인 상담</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-semibold mb-2">화상 상담</p>
                  <p className="text-sm text-gray-600">예약 후 가능</p>
                </CardContent>
              </Card>
            </div>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">상담 안내</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">무료 상담</h3>
                      <p className="text-sm text-gray-600">
                        초기 상담은 무료입니다. 가족신탁에 대한 궁금한 점을 편하게 물어보세요.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">전문가 상담</h3>
                      <p className="text-sm text-gray-600">
                        가족신탁 전문가가 고객님의 상황에 맞는 최적의 솔루션을 제안해드립니다.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">전국 대응</h3>
                      <p className="text-sm text-gray-600">
                        전국 어디서나 상담이 가능합니다. 온라인 상담도 가능합니다.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">비밀 보장</h3>
                      <p className="text-sm text-gray-600">
                        상담 내용은 철저히 비밀로 보장되며, 개인정보 보호에 최선을 다합니다.
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <div>
              <h2 className="text-2xl font-bold mb-6 text-center">온라인 상담 신청</h2>
              <RequestForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

