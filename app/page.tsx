import Hero from "@/components/Hero";
import News from "@/components/News";
import About from "@/components/About";
import Services from "@/components/Services";
import FAQ from "@/components/FAQ";
import RequestForm from "@/components/RequestForm";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <News />
      <About />
      <Services />
      <FAQ />
      <RequestForm />
    </div>
  );
}

