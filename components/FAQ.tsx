"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "가족신탁에는 어떤 비용이 드나요?",
    answer:
      "초기 컨설팅 비용, 계약서 작성·계좌 개설·부동산이 있는 경우 그 등기 비용 등의 실비, 그리고 월액 비용이 듭니다. 그 외의 비용은 일체 들지 않습니다.",
  },
  {
    question: "초기 비용은 얼마인가요?",
    answer:
      "초기 비용은 100,000원부터(세금 제외) 안내해 드리고 있습니다. 자세한 정보는 트러스트 매니지 서비스 가이드를 확인해 주세요. ※ 상세 내용은 담당자에게 문의해 주세요.",
  },
  {
    question: "실비로 드는 것은 구체적으로 어떤 것인가요?",
    answer:
      "실비에는 다음이 포함됩니다. · 신탁 계약서 작성에 관한 변호사 비용 · 신탁 계약서를 공정증서화할 때의 비용 · 신탁구 계좌 개설 비용 · 부동산의 등록 면허세 · 부동산 등기에 관한 사법서사 비용 ※ 구체적인 금액은 조건에 따라 다르므로, 자세한 내용은 문의해 주세요.",
  },
  {
    question: "트러스트 매니지의 서비스를 받기 위한 조건은 무엇인가요?",
    answer:
      "자산을 맡기시는 본인에게 치매 등 의사 능력의 문제가 생긴 경우 트러스트 매니지의 서비스를 제공할 수 없습니다. 이 경우 성년후견 제도라는 제도가 있습니다. 성년후견 제도에 대해서도 안내해 드리고 있으니, 편하게 트러스트 매니지에 문의해 주세요.",
  },
  {
    question: "옵션 변경이나 트러스트 매니지의 해약은 가능한가요?",
    answer:
      "담당자로부터의 설명을 들은 후에도 옵션의 변경은 가능합니다. 가족신탁 계약의 체결 후는 가족신탁 계약의 규정에 따릅니다.",
  },
  {
    question: "이용 가능한 지역의 제한 등은 있나요?",
    answer:
      "없습니다. 전국에 걸쳐 서비스를 전개하고 있습니다. 다만, 고객님의 요망이나 상황에 따라 필요하게 된 경우는 일반적인 교통비를 받습니다. 자세한 내용은 편하게 문의해 주세요.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">자주 묻는 질문</h2>
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="cursor-pointer" onClick={() => toggleFAQ(index)}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg pr-8">{faq.question}</CardTitle>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                  )}
                </div>
              </CardHeader>
              {openIndex === index && (
                <CardContent>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

