import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

export const metadata = {
  title: "이용자 후기 - 트러스트 매니지",
  description: "트러스트 매니지 서비스를 이용하신 고객님들의 후기를 확인하세요.",
};

const testimonials = [
  {
    id: 1,
    name: "김○○님 (60대, 서울)",
    rating: 5,
    title: "안심하고 재산을 맡길 수 있어서 좋았습니다",
    content:
      "부모님의 재산 관리가 걱정되어 가족신탁을 알아보게 되었습니다. 트러스트 매니지의 전문가분들이 자세히 설명해주시고, 복잡한 절차도 순조롭게 진행해주셔서 정말 감사했습니다. 이제 안심하고 부모님의 재산을 관리할 수 있습니다.",
    date: "2025년 1월",
  },
  {
    id: 2,
    name: "이○○님 (50대, 경기)",
    rating: 5,
    title: "치매 예방을 위한 최선의 선택이었습니다",
    content:
      "치매로 인한 예금 동결이 걱정되어 가족신탁을 검토하게 되었습니다. 무료 세미나에 참여한 후 전문가 상담을 받았는데, 제 상황에 맞는 최적의 솔루션을 제안해주셔서 만족스럽습니다. 이제 미래에 대한 불안이 많이 줄었습니다.",
    date: "2024년 12월",
  },
  {
    id: 3,
    name: "박○○님 (70대, 부산)",
    rating: 5,
    title: "자식들에게 부담을 주지 않고 재산을 상속할 수 있어서 좋습니다",
    content:
      "유언장만으로는 부족하다고 생각하여 가족신탁을 선택했습니다. 트러스트 매니지의 도움으로 원하는 방식으로 재산을 상속할 수 있게 되어 기쁩니다. 자식들에게도 부담을 주지 않고, 명확한 계획을 세울 수 있어서 만족합니다.",
    date: "2024년 11월",
  },
  {
    id: 4,
    name: "최○○님 (40대, 인천)",
    rating: 5,
    title: "부동산 상속 문제를 해결할 수 있었습니다",
    content:
      "상속받은 부동산 관리가 어려워서 고민이 많았습니다. 가족신탁을 통해 전문가의 도움을 받아 효율적으로 관리할 수 있게 되었고, 빈집 문제도 해결할 수 있었습니다. 전문가분들의 친절한 상담에 감사드립니다.",
    date: "2024년 10월",
  },
  {
    id: 5,
    name: "정○○님 (55대, 대전)",
    rating: 5,
    title: "후견 제도와 비교 후 가족신탁을 선택했습니다",
    content:
      "후견 제도와 가족신탁 중 어떤 것이 좋을지 고민이 많았습니다. 트러스트 매니지에서 두 제도를 자세히 비교 설명해주셔서, 저에게 맞는 가족신탁을 선택할 수 있었습니다. 투명한 비용 구조도 마음에 들었습니다.",
    date: "2024년 9월",
  },
  {
    id: 6,
    name: "강○○님 (65대, 광주)",
    rating: 5,
    title: "전국 어디서나 서비스를 받을 수 있어서 편리했습니다",
    content:
      "지방에 거주하고 있어서 걱정이 많았는데, 전국 어디서나 서비스를 받을 수 있어서 편리했습니다. 온라인 세미나와 화상 상담을 통해 충분히 도움을 받을 수 있었고, 필요시 현지 방문도 가능하다고 하셔서 안심이 되었습니다.",
    date: "2024년 8월",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              이용자 후기
            </h1>
            <p className="text-lg md:text-xl text-gray-700">
              트러스트 매니지 서비스를 이용하신 고객님들의 솔직한 후기를 확인하세요.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <Quote className="h-6 w-6 text-gray-300" />
                    </div>
                    <CardTitle className="text-lg">{testimonial.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4">{testimonial.content}</p>
                    <div className="flex items-center justify-between pt-4 border-t">
                      <span className="text-sm font-semibold text-gray-900">
                        {testimonial.name}
                      </span>
                      <span className="text-sm text-gray-500">{testimonial.date}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="mt-12 bg-primary/10">
              <CardHeader>
                <CardTitle className="text-2xl">후기 작성</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  트러스트 매니지 서비스를 이용하신 후기를 남겨주시면,
                  다른 고객님들에게 큰 도움이 됩니다.
                </p>
                <p className="text-sm text-gray-600">
                  후기 작성은 고객센터로 문의해 주세요.
                  <br />
                  <strong>이메일:</strong> info@trustmanage.co.kr
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

