import RequestForm from "@/components/RequestForm";

export const metadata = {
  title: "자료 요청 - 트러스트 매니지",
  description: "가족신탁에 대한 상세 자료를 무료로 요청하세요.",
};

export default function RequestPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              자료 요청
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8">
              가족신탁에 대한 상세 자료를 무료로 요청하세요.
              <br />
              이메일 또는 우편으로 발송해드립니다.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <RequestForm />
          </div>
        </div>
      </section>
    </div>
  );
}

