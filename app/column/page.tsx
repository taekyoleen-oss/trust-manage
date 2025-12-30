import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, BookOpen, Image, MessageSquare, FileText } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "컬럼 - 트러스트 매니지",
  description: "가족신탁에 관한 다양한 정보와 컬럼을 확인하세요.",
};

const columnCategories = [
  {
    id: "general",
    title: "컬럼",
    description: "가족신탁에 관한 트러블이나 문제점 등, 다양한 정보를 모은 컬럼을 소개합니다.",
    icon: FileText,
    color: "text-blue-600",
  },
  {
    id: "illustrated",
    title: "일러스트 컬럼",
    description: "고객님들로부터 자주 받는 질문·가족신탁의 주의점 등을 만화나 일러스트로 쉽게 설명합니다.",
    icon: Image,
    color: "text-purple-600",
  },
  {
    id: "interview",
    title: "인터뷰",
    description: "인터뷰 기사를 소개합니다.",
    icon: MessageSquare,
    color: "text-green-600",
  },
];

const sampleArticles = [
  {
    id: 1,
    category: "general",
    title: "가족신탁과 후견 제도의 차이점",
    date: "2025-01-15",
    excerpt: "가족신탁과 후견 제도는 어떤 차이가 있을까요? 각각의 장단점을 비교해봅니다.",
  },
  {
    id: 2,
    category: "illustrated",
    title: "만화로 보는 가족신탁 - 첫 번째 이야기",
    date: "2025-01-10",
    excerpt: "가족신탁이 무엇인지 만화로 쉽게 이해해보세요.",
  },
  {
    id: 3,
    category: "general",
    title: "치매 예방을 위한 재산 관리 전략",
    date: "2025-01-05",
    excerpt: "치매로 인한 재산 동결을 예방하기 위한 가족신탁의 역할에 대해 알아봅니다.",
  },
  {
    id: 4,
    category: "interview",
    title: "가족신탁 전문가 인터뷰 - 실제 사례를 통해 본 가족신탁",
    date: "2024-12-20",
    excerpt: "전문가가 직접 설명하는 가족신탁의 실제 활용 사례를 들어봅니다.",
  },
  {
    id: 5,
    category: "general",
    title: "부동산 상속과 가족신탁",
    date: "2024-12-15",
    excerpt: "부동산 상속 시 발생할 수 있는 문제점과 가족신탁을 통한 해결 방법을 소개합니다.",
  },
  {
    id: 6,
    category: "illustrated",
    title: "만화로 보는 가족신탁 - 두 번째 이야기",
    date: "2024-12-10",
    excerpt: "가족신탁 계약 체결 과정을 만화로 쉽게 설명합니다.",
  },
];

export default function ColumnPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              컬럼
            </h1>
            <p className="text-lg md:text-xl text-gray-700">
              가족신탁에 관한 다양한 정보와 전문가의 조언을 확인하세요.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {columnCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <Card key={category.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <Icon className={`h-8 w-8 ${category.color}`} />
                        <CardTitle className="text-lg">{category.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600">{category.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-6">최신 컬럼</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {sampleArticles.map((article) => {
                  const category = columnCategories.find((c) => c.id === article.category);
                  const Icon = category?.icon || FileText;
                  return (
                    <Card key={article.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                          <Icon className={`h-5 w-5 ${category?.color || "text-gray-600"}`} />
                          <span className="text-sm text-gray-500">{category?.title || "컬럼"}</span>
                        </div>
                        <CardTitle className="text-xl">{article.title}</CardTitle>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                          <Calendar className="h-4 w-4" />
                          <span>{article.date}</span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600">{article.excerpt}</p>
                        <Link
                          href={`/column/${article.id}`}
                          className="text-primary hover:underline mt-4 inline-block"
                        >
                          자세히 보기 →
                        </Link>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

