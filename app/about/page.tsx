import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Users, FileText, Home, Heart } from "lucide-react";

export const metadata = {
  title: "가족신탁이란 - 트러스트 매니지",
  description: "가족신탁에 대한 상세한 설명과 장점을 알아보세요.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              가족신탁이란?
            </h1>
            <p className="text-lg md:text-xl text-gray-700">
              가족신탁은 영어로 <strong>&quot;Family Trust&quot;</strong>입니다.
              <br />
              재산을 안전하게 관리하고 원하는 방식으로 상속할 수 있는 새로운 재산 관리 방법입니다.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">가족신탁이 필요한 이유</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700">
                  부모님의 재산 관리나 상속으로 고민하고 계신가요? &quot;치매가 되면 계좌가 동결된다&quot;,
                  &quot;유언장만으로는 자산의 승계가 어렵다&quot; 등, 미래에 대한 불안을 안고 계신 분들이 늘어나고 있습니다.
                </p>
                <p className="text-gray-700">
                  그럴 때의 새로운 선택지가 가족신탁입니다. 신탁을 활용함으로써 재산을 원활하게 관리·승계할 수 있는
                  시스템을 만들 수 있습니다.
                </p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Shield className="h-8 w-8 text-primary" />
                    <CardTitle>재산 보호</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    치매 등으로 인한 재산 관리 문제를 미리 예방할 수 있습니다.
                    신탁을 통해 재산을 안전하게 보호하고 관리할 수 있습니다.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="h-8 w-8 text-primary" />
                    <CardTitle>유연한 상속</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    유언장보다 더 유연하게 재산을 원하는 방식으로 상속할 수 있습니다.
                    단계별 상속이나 조건부 상속도 가능합니다.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Home className="h-8 w-8 text-primary" />
                    <CardTitle>부동산 관리</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    상속받은 부동산이나 빈집 문제를 효율적으로 관리할 수 있습니다.
                    전문가가 함께 관리하여 부담을 줄일 수 있습니다.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Heart className="h-8 w-8 text-primary" />
                    <CardTitle>가족의 안심</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    미래에 대한 불안을 해소하고 가족 간의 갈등을 예방할 수 있습니다.
                    명확한 계획으로 가족의 유대를 지킬 수 있습니다.
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-primary/10">
              <CardHeader>
                <CardTitle className="text-2xl">가족신탁의 작동 방식</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">1. 신탁 설정</h3>
                  <p className="text-gray-700">
                    재산을 맡길 사람(위탁자)과 재산을 관리할 사람(수탁자)을 정하고,
                    신탁 계약서를 작성합니다.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">2. 재산 이전</h3>
                  <p className="text-gray-700">
                    위탁자의 재산을 신탁 계좌로 이전합니다. 부동산이 있는 경우 등기 절차를 진행합니다.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">3. 재산 관리</h3>
                  <p className="text-gray-700">
                    수탁자가 신탁 목적에 따라 재산을 관리합니다. 수익이 발생하면 수익자에게 분배됩니다.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">4. 상속</h3>
                  <p className="text-gray-700">
                    계약서에 명시된 조건에 따라 재산이 상속됩니다. 유연한 상속 계획을 실행할 수 있습니다.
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

