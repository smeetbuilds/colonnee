import FeatureCard from "../components/feature-card";
import { FeatureCard_meta } from "../ditto-meta";
import { features as featuresContent } from "../content";
/** Feature Grid section. */
export default function FeatureGridSection({ features = featuresContent } = {}) {
  return (
    <section className="block" id="our-work">
      <div className="block py-[61.1px] px-[57.3px] max-md:py-[40.7px] max-md:px-[0.85rem] md:max-lg:py-14 md:max-lg:px-7 2xl:py-18 2xl:px-[67.5px]">
        <div className="flex max-w-[71.6625rem] mx-auto flex-col max-md:max-w-[63.5875rem] md:max-lg:max-w-262.5 2xl:max-w-337.5">
          <div className="flex justify-center items-center gap-[15.3px] max-md:gap-[0.85rem] md:max-lg:gap-3.5 2xl:gap-4.5">
            <h2 className="block font-semibold whitespace-nowrap text-nowrap max-lg:text-sm max-md:leading-[1rem] md:max-lg:leading-[1.0625rem]" data-component="heading">
              How we work
            </h2>
            {" "}
            <div className="w-full h-px block" style={{ backgroundImage: "linear-gradient(270deg, var(--background), var(--clr-1))" }} />
            {" "}
          </div>
          {" "}
          <div className="block pt-[122.3px] max-md:pt-[40.7px] md:max-lg:pt-21 2xl:pt-36" />
          {" "}
          <div className="w-full grid gap-[1.4375rem] [grid-auto-columns:1fr] max-md:gap-[0.85rem] md:max-lg:gap-3.5 2xl:gap-[1.6875rem] grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {features.map((d, i) => <FeatureCard key={i} d={d} meta={FeatureCard_meta[i]} />)}
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
