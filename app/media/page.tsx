import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, ExternalLink, Newspaper, Tv, Radio } from "lucide-react";

export const metadata = {
  title: "미디어 - 트러스트 매니지",
  description: "트러스트 매니지가 언론에 소개된 기사와 미디어 보도를 확인하세요.",
};

const mediaItems = [
  {
    id: 1,
    date: "2025년 2월 15일",
    outlet: "생활 정보 미디어",
    title: "「크로와상」「크로와상 온라인」에 게재되었습니다",
    type: "magazine",
    icon: Newspaper,
  },
  {
    id: 2,
    date: "2024년 12월 7일",
    outlet: "닛케이 비즈니스 전자판",
    title: "「親の認知症への備えに失敗 大事な法定後見人・家族信託」로 기사가 게재되었습니다",
    type: "online",
    icon: Newspaper,
  },
  {
    id: 3,
    date: "2024년 11월 21일",
    outlet: "닛케이 머니",
    title: "「プロが指南する 賢い相続＆もめない相続」에서 「予測できた認知症への備えに失敗」로 기사가 게재되었습니다",
    type: "magazine",
    icon: Newspaper,
  },
  {
    id: 4,
    date: "2024년 10월 10일",
    outlet: "경제 전문지",
    title: "가족신탁의 중요성에 대한 전문가 인터뷰",
    type: "online",
    icon: Tv,
  },
  {
    id: 5,
    date: "2024년 9월 5일",
    outlet: "라디오 프로그램",
    title: "가족신탁과 재산 관리에 대한 라디오 토크",
    type: "radio",
    icon: Radio,
  },
];

export default function MediaPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              미디어
            </h1>
            <p className="text-lg md:text-xl text-gray-700">
              트러스트 매니지가 언론에 소개된 기사와 미디어 보도를 확인하세요.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {mediaItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <Icon className="h-6 w-6 text-primary" />
                            <span className="text-sm font-semibold text-primary">{item.outlet}</span>
                            <span className="text-xs px-2 py-1 bg-gray-100 rounded">
                              {item.type === "magazine" ? "잡지" : item.type === "online" ? "온라인" : "라디오"}
                            </span>
                          </div>
                          <CardTitle className="text-xl mb-2">{item.title}</CardTitle>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Calendar className="h-4 w-4" />
                            <span>{item.date}</span>
                          </div>
                        </div>
                        <ExternalLink className="h-5 w-5 text-gray-400 hover:text-primary transition-colors" />
                      </div>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>

            <Card className="mt-12 bg-primary/10">
              <CardHeader>
                <CardTitle className="text-2xl">미디어 문의</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  언론 매체에서 트러스트 매니지에 대한 보도나 인터뷰를 원하시는 경우,
                  아래로 문의해 주세요.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">
                    <strong>이메일:</strong> media@trustmanage.co.kr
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

