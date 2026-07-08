import Header from "./sections/header";
import HeroSection from "./sections/hero-section";
import ModernWebsitesSaasSection from "./sections/modern-websites-saas-section";
import VisionToRealitySection from "./sections/vision-to-reality-section";
import CommitmentToQualitySection from "./sections/commitment-to-quality-section";
import FeatureGridSection from "./sections/feature-grid-section";
import GalleryShowcaseSection from "./sections/gallery-showcase-section";
import AdditionalServicesToSection from "./sections/additional-services-to-section";
import TechStackSection from "./sections/tech-stack-section";
import FrameworksWeUseSection from "./sections/frameworks-we-use-section";
import FeatureGridSection2 from "./sections/feature-grid-section2";
import DevelopmentProcessSection from "./sections/development-process-section";
import FaqSection from "./sections/faq-section";
import ContactsSection from "./sections/contacts-section";
import CtaSection from "./sections/cta-section";
import Footer from "./sections/footer";

export default function Page() {
  return (
    <>
      <div className="block" data-cid="n1">
        {" "}
        <div className="block" data-cid="n2">
          {" "}
        </div>
        <Header />
      </div>
      {" "}
      <div className="block" data-cid="n22">
        <div className="block" data-cid="n23" role="list">
          <div className="block" data-cid="n24" role="listitem">
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <div className="h-0 block fixed inset-x-0 z-950 mt-22.5 max-md:mt-[5.3125rem] md:max-lg:mt-[5.1875rem] 2xl:mt-26.5" data-cid="n25">
        <div className="block px-[57.3px] max-md:px-[0.85rem] md:max-lg:px-7 2xl:px-[67.5px]" data-cid="n26">
          <div className="flex max-w-[71.6625rem] mx-auto flex-col max-md:max-w-[63.5875rem] md:max-lg:max-w-262.5 2xl:max-w-337.5" data-cid="n27">
            <div className="flex justify-end items-start" data-cid="n28">
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <main className="block relative" data-cid="n29">
        <HeroSection />
        <ModernWebsitesSaasSection />
        <VisionToRealitySection />
        <CommitmentToQualitySection />
        <FeatureGridSection />
        <GalleryShowcaseSection />
        <AdditionalServicesToSection />
        <TechStackSection />
        <FrameworksWeUseSection />
        <FeatureGridSection2 />
        <DevelopmentProcessSection />
        <FaqSection />
        <ContactsSection />
        <CtaSection />
        {" "}
      </main>
      <Footer />
      {" "}
    </>
  );
}
