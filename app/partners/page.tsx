import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Handshake } from "lucide-react";

export const metadata = {
  title: "제휴사 - 트러스트 매니지",
  description: "트러스트 매니지와 함께하는 제휴사들을 확인하세요.",
};

const partners = [
  {
    id: 1,
    name: "T&D 이노베이션 펀드",
    description: "금융 서비스 및 재산 관리 전문 펀드",
    category: "투자사",
  },
  {
    id: 2,
    name: "간포 NEXT 파트너즈",
    description: "보험 및 자산 관리 전문 기관",
    category: "금융기관",
  },
  {
    id: 3,
    name: "전국 보증 이노베이션 펀드",
    description: "중소기업 지원 및 보증 전문 기관",
    category: "보증기관",
  },
  {
    id: 4,
    name: "법무법인 한강",
    description: "신탁 및 상속 전문 법무법인",
    category: "법무법인",
  },
  {
    id: 5,
    name: "세무법인 대성",
    description: "세무 및 재산 관리 전문 세무법인",
    category: "세무법인",
  },
  {
    id: 6,
    name: "부동산 관리 전문 기관",
    description: "부동산 등기 및 관리 전문 기관",
    category: "부동산",
  },
];

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              제휴사
            </h1>
            <p className="text-lg md:text-xl text-gray-700">
              트러스트 매니지는 다양한 기업과 제휴하여 고객님께 최고의 서비스를 제공합니다.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Card className="mb-8 bg-primary/10">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Handshake className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">제휴사 소개</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  트러스트 매니지는 다음 기업들로부터 지원을 받고 있으며,
                  다양한 기업과 제휴하고 있습니다. 전문적인 네트워크를 통해
                  고객님께 최상의 서비스를 제공하기 위해 노력하고 있습니다.
                </p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {partners.map((partner) => (
                <Card key={partner.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <Building2 className="h-6 w-6 text-primary" />
                      <CardTitle className="text-lg">{partner.name}</CardTitle>
                    </div>
                    <span className="text-xs px-2 py-1 bg-gray-100 rounded inline-block">
                      {partner.category}
                    </span>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">{partner.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="mt-12">
              <CardHeader>
                <CardTitle className="text-2xl">제휴 문의</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  트러스트 매니지와의 제휴를 희망하시는 기업은 아래로 문의해 주세요.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">
                    <strong>이메일:</strong> partners@trustmanage.co.kr
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>전화:</strong> 02-1234-5678 (평일 9:00 ~ 18:00)
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

