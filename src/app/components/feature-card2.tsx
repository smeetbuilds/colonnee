import type { FeatureCard2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type FeatureCard2Data = {
  title: string;
  text: string;
  kind?: string;
  alt: string;
  imgSrc: string;
};
/** A feature card. */
export default function FeatureCard2({ d, cids, styles }: { d: FeatureCard2Data; cids: string[]; styles: FeatureCard2Styles }) {
  return (
    <div data-cid={cids[0]} className={cn("flex relative p-[1.9125rem] rounded-[15.3px] gap-[15.3px] bg-color-001 max-md:p-[0.85rem] max-md:rounded-[13.6px] max-md:gap-[0.85rem] max-lg:pointer-events-none md:max-lg:p-7 md:max-lg:rounded-[14px] md:max-lg:gap-3.5 2xl:p-9 2xl:rounded-[18px] 2xl:gap-4.5", styles.className)} role="listitem">
      <div data-cid={cids[1]} className={cn("flex flex-col max-lg:pointer-events-none", styles.className2)}>
        <h3 data-cid={cids[2]} className="block text-[1.4375rem] font-semibold leading-[1.5625rem] max-md:text-[1.0625rem] max-lg:leading-[1.1875rem] max-lg:pointer-events-none md:max-lg:text-lg 2xl:text-[1.6875rem] 2xl:leading-[1.875rem]" data-component="heading">
          {d.title}
        </h3>
        {" "}
        <div data-cid={cids[3]} className="block pt-[0.475rem] max-md:pt-[0.425rem] max-lg:pointer-events-none md:max-lg:pt-[0.4375rem] 2xl:pt-[0.5625rem]" />
        {" "}
        <div data-cid={cids[4]} className="block text-muted-foreground max-lg:pointer-events-none">
          {d.text}
        </div>
        {" "}
      </div>
      {" "}
      <div data-cid={cids[5]} className="block p-[0.1875rem] rounded-lg self-start shrink-0 shadow-[var(--surface-2)_1px_1px_1px_0px_inset] max-md:p-[2.7px] max-md:rounded-[6.8px] max-lg:pointer-events-none md:max-lg:p-[0.175rem] md:max-lg:rounded-[7px] 2xl:p-[0.225rem] 2xl:rounded-[9px]">
        <img data-cid={cids[6]} className="w-[1.9375rem] h-[1.9375rem] block max-w-full rounded-md overflow-clip aspect-square align-middle shadow-[var(--clr-0)_2px_2px_4px_0px] max-md:w-[1.6875rem] max-md:h-[1.6875rem] max-md:rounded-[5px] max-lg:pointer-events-none md:max-lg:w-7 md:max-lg:h-7 md:max-lg:rounded-[5.3px] 2xl:w-9 2xl:h-9 2xl:rounded-[6.8px]" data-component={d.kind} alt={d.alt} src={d.imgSrc} />
        {" "}
      </div>
      {" "}
    </div>
  );
}
