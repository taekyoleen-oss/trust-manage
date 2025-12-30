"use client";

import { Button } from "@/components/ui/button";
import { Phone, FileText } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            혼자 고민해도 가족의 재산 문제는 해결되지 않습니다.
            <br />
            <span className="text-primary">가족신탁 전문가</span>에게 맡기세요!
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8">
            고객님의 상황에 맞춰 최적의 방법을 폭넓게 제안·지원해드립니다.
            <br />
            언제든지 편하게 상담해 주세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link href="/consultation">
                <Phone className="mr-2 h-5 w-5" />
                무료 상담하기
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
              <Link href="/request">
                <FileText className="mr-2 h-5 w-5" />
                자료 요청하기
              </Link>
            </Button>
          </div>
          <p className="text-sm text-gray-600 mt-6">
            평일 9:00 ~ 18:00 상담 접수 중
          </p>
        </div>
      </div>
    </section>
  );
}

