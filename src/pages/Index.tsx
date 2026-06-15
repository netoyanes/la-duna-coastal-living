import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import ThePlace from "@/components/landing/ThePlace";
import ChooseYourWayIn from "@/components/landing/ChooseYourWayIn";
import InvestmentValue from "@/components/landing/InvestmentValue";
import WhyItsReal from "@/components/landing/WhyItsReal";
import Experience from "@/components/landing/Experience";
import DesignSustainability from "@/components/landing/DesignSustainability";
import Team from "@/components/landing/Team";
import Invitation from "@/components/landing/Invitation";
import Footer from "@/components/landing/Footer";
import { Seo } from "@/components/Seo";

const Index = () => {
  return (
    <>
      <Seo />
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <ThePlace />
        <ChooseYourWayIn />
        <InvestmentValue />
        <WhyItsReal />
        <Experience />
        <DesignSustainability />
        <Team />
        <Invitation />
      </main>
      <Footer />
    </>
  );
};

export default Index;
