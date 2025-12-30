"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary">트러스트 매니지</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              홈
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
              가족신탁이란
            </Link>
            <Link href="/seminar" className="text-sm font-medium hover:text-primary transition-colors">
              무료 세미나
            </Link>
            <Link href="/column" className="text-sm font-medium hover:text-primary transition-colors">
              컬럼
            </Link>
            <Link href="/media" className="text-sm font-medium hover:text-primary transition-colors">
              미디어
            </Link>
            <Link href="/company" className="text-sm font-medium hover:text-primary transition-colors">
              회사소개
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" size="sm" asChild>
              <Link href="/consultation">
                <Phone className="mr-2 h-4 w-4" />
                무료 상담
              </Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/request">자료 요청</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="메뉴 열기"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                홈
              </Link>
              <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
                가족신탁이란
              </Link>
              <Link href="/seminar" className="text-sm font-medium hover:text-primary transition-colors">
                무료 세미나
              </Link>
              <Link href="/column" className="text-sm font-medium hover:text-primary transition-colors">
                컬럼
              </Link>
              <Link href="/media" className="text-sm font-medium hover:text-primary transition-colors">
                미디어
              </Link>
              <Link href="/company" className="text-sm font-medium hover:text-primary transition-colors">
                회사소개
              </Link>
              <div className="flex flex-col space-y-2 pt-4">
                <Button variant="outline" size="sm" asChild>
                  <Link href="/consultation">
                    <Phone className="mr-2 h-4 w-4" />
                    무료 상담
                  </Link>
                </Button>
                <Button size="sm" asChild>
                  <Link href="/request">자료 요청</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

