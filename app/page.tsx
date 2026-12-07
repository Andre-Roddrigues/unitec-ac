import { Hero } from "@/components/hero/hero";
import {  WhySubscribe } from "@/components/sections/how-to-subscribe";
import { UnitecBusiness } from "@/components/sections/unitec-business";
import { AboutUs } from "@/components/sections/about-us";
import { Testimonials } from "@/components/sections/testimonials";
import { HomeNewCourses, HomePopularCourses } from "@/components/home/home-course-sections";
import { AreasAprendizagem } from "@/components/sections/home/Areasaprendizagem";
import { BannerLanguageCenter } from "@/components/sections/home/Bannerlanguagecenter";
import { ModalidadesFormacao } from "@/components/sections/home/Modalidadesformacao";
import { BannerEquipa } from "@/components/sections/home/Bannerequipa";
import { CtaProximoPasso } from "@/components/sections/Ctaproximopasso";
import { CtaFinal } from "@/components/sections/home/CtaFinal";

export default function Page() {
  return (
    <>
      {/* <HomeMotion> */}
        <Hero />
        <ModalidadesFormacao />
        <AreasAprendizagem />
        <BannerLanguageCenter />
        <HomePopularCourses />
        <HomeNewCourses />
        <WhySubscribe />
        <BannerEquipa />
        <AboutUs />
        <UnitecBusiness />
        <CtaProximoPasso />
        <Testimonials />
        <CtaFinal />
    </>
  );
}
