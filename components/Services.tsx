import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Home, Users, FileCheck, Heart } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "고령 부모님의 생전 재산 관리",
    description: "부모님의 재산을 안전하게 관리하고 보호합니다.",
  },
  {
    icon: Shield,
    title: "후견 제도와 가족신탁 비교",
    description: "어떤 제도가 더 적합한지 전문가가 상담해드립니다.",
  },
  {
    icon: Home,
    title: "부모님 부동산 상속 관리",
    description: "상속받은 부동산을 효율적으로 관리할 수 있습니다.",
  },
  {
    icon: FileCheck,
    title: "빈집 대응",
    description: "실가가 빈집이 되어 대응에 곤란하신 경우를 지원합니다.",
  },
  {
    icon: Heart,
    title: "치매로 인한 예금 동결 대비",
    description: "치매로 인한 예금 동결에 대한 불안을 해소합니다.",
  },
];

export default function Services() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          가족신탁 무료 상담
        </h2>
        <p className="text-center text-gray-600 mb-12">
          아래와 같은 고민이 있으신 분들은 언제든지 무료 상담을 이용해 주세요.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <p className="text-lg text-gray-700 mb-4">
            전국 대응·상담 무료
          </p>
          <p className="text-sm text-gray-600">
            먼저 편하게 자료 요청 또는 무료 상담을 이용해 주세요 (전국 대응·상담은 무료)
          </p>
        </div>
      </div>
    </section>
  );
}

