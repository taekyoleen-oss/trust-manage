import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";

const newsItems = [
  {
    date: "2025년 9월 15일",
    category: "공지사항",
    title: "고객 만족도 조사 결과 발표",
    type: "notice",
  },
  {
    date: "2025년 8월 20일",
    category: "공지사항",
    title: "새로운 파트너사와의 제휴 발표",
    type: "notice",
  },
  {
    date: "2025년 7월 15일",
    category: "공지사항",
    title: "서비스 업그레이드 안내",
    type: "notice",
  },
  {
    date: "2025년 2월 15일",
    category: "미디어",
    title: "주요 경제지에 기사 게재",
    type: "media",
  },
  {
    date: "2024년 12월 7일",
    category: "미디어",
    title: "가족신탁의 중요성에 대한 전문가 인터뷰",
    type: "media",
  },
  {
    date: "2024년 11월 21일",
    category: "미디어",
    title: "상속 관련 전문 매거진에 기고",
    type: "media",
  },
];

export default function News() {
  const notices = newsItems.filter((item) => item.type === "notice");
  const media = newsItems.filter((item) => item.type === "media");

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">뉴스</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div>
            <h3 className="text-xl font-semibold mb-6 text-primary">공지사항</h3>
            <div className="space-y-4">
              {notices.map((item, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4" />
                      <span>{item.date}</span>
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-6 text-primary">미디어</h3>
            <div className="space-y-4">
              {media.map((item, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4" />
                      <span>{item.date}</span>
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

