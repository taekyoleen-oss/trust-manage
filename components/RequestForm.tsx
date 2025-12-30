"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

export default function RequestForm() {
  const [formData, setFormData] = useState({
    lastName: "",
    firstName: "",
    lastNameKana: "",
    firstNameKana: "",
    phone: "",
    email: "",
    postalCode: "",
    prefecture: "",
    city: "",
    address: "",
    inquiry: "",
    deliveryMethod: "email" as "email" | "post",
    privacyConsent: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Server Action으로 처리
    console.log("Form submitted:", formData);
    alert("자료 요청이 접수되었습니다. 감사합니다.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">자료 요청</h2>
          <p className="text-center text-gray-600 mb-8">
            만약의 일이 발생하기 전에 대응해 두는 것으로, 가족의 유대나 행복을 이어받아
            가족신탁으로 소중한 사람들을 지킵니다. 혼자 고민하지 말고 먼저 전문가에게 상담해 보시지 않겠습니까?
          </p>

          <Card>
            <CardHeader>
              <CardTitle>24시간 언제든지 고민을 상담해 주세요</CardTitle>
              <CardDescription>원하시는 자료 전달 방법을 선택해 주세요</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex gap-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="email"
                      checked={formData.deliveryMethod === "email"}
                      onChange={handleChange}
                    />
                    <span>이메일</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="post"
                      checked={formData.deliveryMethod === "post"}
                      onChange={handleChange}
                    />
                    <span>우편</span>
                  </label>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="lastName">성 (필수)</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="firstName">이름 (필수)</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="lastNameKana">성 (가나) (필수)</Label>
                    <Input
                      id="lastNameKana"
                      name="lastNameKana"
                      value={formData.lastNameKana}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="firstNameKana">이름 (가나) (필수)</Label>
                    <Input
                      id="firstNameKana"
                      name="firstNameKana"
                      value={formData.firstNameKana}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone">전화번호 (필수)</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    ※ 자료 발송 확인을 위해 전화를 드릴 수 있습니다.
                  </p>
                </div>

                <div>
                  <Label htmlFor="email">이메일 (필수)</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    ※ 이메일 수신 설정에 따라 이메일을 수신할 수 없는 경우가 있습니다.
                    미리 도메인 지정 수신 설정 등을 부탁드립니다.
                  </p>
                </div>

                <div>
                  <Label htmlFor="postalCode">우편번호 (필수)</Label>
                  <Input
                    id="postalCode"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    우편번호에서 주소가 자동 입력됩니다
                  </p>
                </div>

                <div>
                  <Label htmlFor="prefecture">도/도시</Label>
                  <Input
                    id="prefecture"
                    name="prefecture"
                    value={formData.prefecture}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Label htmlFor="city">시/군/구</Label>
                  <Input
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Label htmlFor="address">나머지 주소</Label>
                  <Input
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Label htmlFor="inquiry">문의 내용 (선택)</Label>
                  <Textarea
                    id="inquiry"
                    name="inquiry"
                    value={formData.inquiry}
                    onChange={handleChange}
                    rows={4}
                  />
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="privacyConsent"
                    checked={formData.privacyConsent}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({ ...prev, privacyConsent: checked === true }))
                    }
                    required
                    className="mt-1"
                  />
                  <Label htmlFor="privacyConsent" className="text-sm">
                    자료 요청 시 개인정보 처리에 대해 동의했습니다. (필수)
                  </Label>
                </div>

                <p className="text-xs text-gray-500">
                  당사에서는 본 양식에 입력해 주신 고객님의 개인정보에 대해, 아래 목적으로 이용させていただ습니다.
                  <br />
                  · 전화, SMS, 이메일로의 자료 발송·도착 확인의 연락
                  <br />
                  · 전화, SMS, 이메일로의 세미나·서비스의 안내
                  <br />
                  · 입력해 주신 정보의 확인
                  <br />
                  <br />
                  고객님의 개인정보의 조회, 수정을 희망하시는 경우는 아래까지 문의해 주세요.
                  <br />
                  트러스트 매니지 주식회사
                  <br />
                  E-mail: info@trustmanage.co.kr
                  <br />
                  당사의 개인정보 처리에 관해서는 개인정보처리방침을 봐 주세요.
                </p>

                <Button type="submit" size="lg" className="w-full">
                  지금 바로 무료 상담하기
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

