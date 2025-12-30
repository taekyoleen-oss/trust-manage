import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function About() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            가족신탁의 트러스트 매니지
          </h2>
          <p className="text-center text-gray-600 mb-12">
            가족신탁은 영어로 <strong>&quot;Family Trust&quot;</strong>입니다.
            <br />
            트러스트 매니지라는 회사명은 가족신탁의 영어 표기인 &quot;Family Trust&quot;에서 유래되었습니다.
            <br />
            실은 이 &quot;가족신탁&quot;이 바로 최근 주목받고 있는 새로운 재산 관리 방법입니다.
          </p>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>부모님의 재산 관리나 상속으로 고민하고 계신가요?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                &quot;치매가 되면 계좌가 동결된다&quot;, &quot;유언장만으로는 자산의 승계가 어렵다&quot; 등,
                미래에 대한 불안을 안고 계신 분들이 늘어나고 있습니다.
              </p>
              <p>
                그럴 때의 새로운 선택지가 가족신탁입니다. 신탁을 활용함으로써 재산을 원활하게 관리·승계할 수 있는
                시스템을 만들 수 있습니다.
              </p>
              <p>
                트러스트 매니지라면, 가족신탁 전문가가 지원하여 복잡한 절차도 순조롭게 진행할 수 있습니다.
                처음이신 분들도 안심하고 진행할 수 있도록, 이해하기 쉬운 설명과 지원을 제공합니다.
              </p>
            </CardContent>
          </Card>

          <div className="bg-primary/10 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">
              고령의 부모님과 관련된 돈 관리로 고민이신 분들
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              무료 상담·자료 요청을 이용해 주세요
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

