import FeatureCard2 from "../components/feature-card2";
import { FeatureCard2_meta } from "../ditto-meta";
import { FeatureCard2_styles } from "../_styles";
import { features2 as featuresContent } from "../content";
/** Feature Grid section. */
export default function FeatureGridSection2({ features = featuresContent } = {}) {
  return (
    <section className="block relative" id="skills">
      <div className="block py-[61.1px] px-[57.3px] max-md:py-[40.7px] max-md:px-[0.85rem] md:max-lg:py-14 md:max-lg:px-7 2xl:py-18 2xl:px-[67.5px]">
        <div className="flex max-w-[71.6625rem] mx-auto flex-col max-md:max-w-[63.5875rem] md:max-lg:max-w-262.5 2xl:max-w-337.5">
          <div className="flex justify-center items-center gap-[15.3px] max-md:gap-[0.85rem] md:max-lg:gap-3.5 2xl:gap-4.5">
            <h2 className="block font-semibold whitespace-nowrap text-nowrap max-lg:text-sm max-md:leading-[1rem] md:max-lg:leading-[1.0625rem]" data-component="heading">
              Skills and tools
            </h2>
            {" "}
            <div className="w-full h-px block" style={{ backgroundImage: "linear-gradient(270deg, var(--background), var(--clr-1))" }} />
            {" "}
          </div>
          {" "}
          <div className="block pt-[122.3px] max-md:pt-[40.7px] md:max-lg:pt-21 2xl:pt-36" />
          {" "}
          <div className="block">
            <div className="w-2/5 block max-md:w-4/5 md:max-lg:w-1/2">
              <div className="block text-[1.9375rem] font-semibold leading-[2.125rem] max-md:text-xl max-md:leading-[1.375rem] md:max-lg:text-[1.5625rem] md:max-lg:leading-[1.6875rem] 2xl:text-4xl 2xl:leading-[2.5rem]">
                {" Powered by cutting-edge technology. "}
              </div>
              {" "}
              <div className="block pt-[15.3px] max-md:pt-[0.85rem] md:max-lg:pt-3.5 2xl:pt-4.5" />
              {" "}
              <p className="block text-muted-foreground">
                {" We leverage modern AI-powered tools and proven platforms to deliver exceptional results: "}
              </p>
              {" "}
            </div>
            {" "}
            <div className="block pt-[61.1px] max-md:pt-[27.1px] md:max-lg:pt-10.5 2xl:pt-18" />
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <div className="h-full block absolute top-0 inset-x-0 -z-10 [background-size:auto,_cover] [background-position:0px_0px,_100%_50%] [background-repeat:repeat,_no-repeat] [background-clip:border-box,_border-box] [background-origin:padding-box,_padding-box] [background-attachment:scroll,_scroll] [background-blend-mode:normal,_normal] [filter:blur(5px)] [-webkit-background-clip:border-box,_border-box]" style={{ backgroundImage: "linear-gradient(var(--background), var(--clr-2) 20%, var(--clr-2) 80%, var(--background)), url(\"/assets/cloned/images/67e96b32c97f.png\")" }} />
      {" "}
      <div className="flex pb-[61.1px] gap-[1.4375rem] overflow-hidden max-md:pb-[54.3px] max-md:gap-[20.3px] max-lg:pointer-events-none md:max-lg:pb-14 md:max-lg:gap-[1.3125rem] 2xl:pb-18 2xl:gap-[1.6875rem]">
        <div className="flex gap-[1.4375rem] grid-cols-[1fr_1fr] grid-rows-[auto_auto] [grid-auto-columns:1fr] transform-[matrix(1,0,0,1,-143.68,0)] max-md:gap-[0.85rem] max-md:transform-[matrix(1,0,0,1,-7.84,0)] max-lg:pointer-events-none md:max-lg:gap-3.5 md:max-lg:transform-[matrix(1,0,0,1,-8.42,0)] 2xl:gap-[1.6875rem] 2xl:transform-[matrix(1,0,0,1,-219.64,0)]" role="list">
          {features.map((d, i) => <FeatureCard2 key={i} d={d} meta={FeatureCard2_meta[i]} styles={FeatureCard2_styles[i]} />)}
          <div className="flex relative p-[1.9125rem] rounded-[15.3px] gap-[15.3px] bg-color-001 max-md:p-[0.85rem] max-md:rounded-[13.6px] max-md:gap-[0.85rem] max-lg:pointer-events-none md:max-lg:p-7 md:max-lg:rounded-[14px] md:max-lg:gap-3.5 2xl:p-9 2xl:rounded-[18px] 2xl:gap-4.5" data-ditto-id="style-div-17" role="listitem">
            <div className="w-[17.2rem] flex flex-col max-md:w-[15.2625rem] max-lg:pointer-events-none md:max-lg:w-63 2xl:w-81">
              <h3 className="block text-[1.4375rem] font-semibold leading-[1.5625rem] max-md:text-[1.0625rem] max-lg:leading-[1.1875rem] max-lg:pointer-events-none md:max-lg:text-lg 2xl:text-[1.6875rem] 2xl:leading-[1.875rem]">
                v0
              </h3>
              {" "}
              <div className="block pt-[0.475rem] max-md:pt-[0.425rem] max-lg:pointer-events-none md:max-lg:pt-[0.4375rem] 2xl:pt-[0.5625rem]" />
              {" "}
              <div className="block text-muted-foreground max-lg:pointer-events-none">
                {" Generate UI with simple text prompts "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
