import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, MapPin, Phone, Mail, Users, Target, Award } from "lucide-react";

export const metadata = {
  title: "회사소개 - 트러스트 매니지",
  description: "트러스트 매니지의 회사 정보와 비전을 확인하세요.",
};

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              회사소개
            </h1>
            <p className="text-lg md:text-xl text-gray-700">
              가족신탁 전문 서비스로 가족의 재산을 안전하게 관리하고 상속합니다.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">회사 개요</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-primary" />
                      회사명
                    </h3>
                    <p className="text-gray-700">주식회사 트러스트 매니지</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      본사 주소
                    </h3>
                    <p className="text-gray-700">서울특별시 강남구 테헤란로 123</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Phone className="h-5 w-5 text-primary" />
                      전화번호
                    </h3>
                    <p className="text-gray-700">02-1234-5678</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Mail className="h-5 w-5 text-primary" />
                      이메일
                    </h3>
                    <p className="text-gray-700">info@trustmanage.co.kr</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">회사 비전</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  트러스트 매니지는 가족신탁 전문 서비스를 통해 가족의 재산을 안전하게 관리하고,
                  원하는 방식으로 상속할 수 있도록 지원합니다.
                </p>
                <div className="grid md:grid-cols-3 gap-4 mt-6">
                  <div className="text-center">
                    <Target className="h-12 w-12 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">전문성</h3>
                    <p className="text-sm text-gray-600">
                      가족신탁 전문가가 고객님의 상황에 맞는 최적의 솔루션을 제안합니다.
                    </p>
                  </div>
                  <div className="text-center">
                    <Users className="h-12 w-12 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">신뢰성</h3>
                    <p className="text-sm text-gray-600">
                      투명한 비용 구조와 명확한 절차로 고객님의 신뢰를 받고 있습니다.
                    </p>
                  </div>
                  <div className="text-center">
                    <Award className="h-12 w-12 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">안정성</h3>
                    <p className="text-sm text-gray-600">
                      안전한 재산 관리와 체계적인 상속 계획을 제공합니다.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">주요 서비스</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold">가족신탁 컨설팅</h3>
                      <p className="text-sm text-gray-600">
                        고객님의 상황에 맞는 가족신탁 계획 수립 및 컨설팅
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold">신탁 계약서 작성</h3>
                      <p className="text-sm text-gray-600">
                        전문 변호사와 함께 신탁 계약서 작성 및 공정증서화
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold">재산 관리 지원</h3>
                      <p className="text-sm text-gray-600">
                        신탁 계좌 개설 및 부동산 등기 등 재산 관리 전반 지원
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold">무료 세미나</h3>
                      <p className="text-sm text-gray-600">
                        가족신탁에 대한 이해를 돕는 정기 무료 온라인 세미나
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">연혁</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="text-sm font-semibold text-gray-500 w-24 flex-shrink-0">2024년</div>
                    <div>
                      <h3 className="font-semibold mb-1">회사 설립</h3>
                      <p className="text-sm text-gray-600">주식회사 트러스트 매니지 설립</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-sm font-semibold text-gray-500 w-24 flex-shrink-0">2024년</div>
                    <div>
                      <h3 className="font-semibold mb-1">서비스 시작</h3>
                      <p className="text-sm text-gray-600">가족신탁 전문 서비스 개시</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-sm font-semibold text-gray-500 w-24 flex-shrink-0">2025년</div>
                    <div>
                      <h3 className="font-semibold mb-1">전국 확장</h3>
                      <p className="text-sm text-gray-600">전국 서비스 확대 및 온라인 세미나 시작</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

