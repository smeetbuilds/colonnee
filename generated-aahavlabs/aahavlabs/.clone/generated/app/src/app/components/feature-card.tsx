export type FeatureCardData = {
  title: string;
  imgSrc: string;
  description: string;
};
/** A feature card. */
export default function FeatureCard({ d, cids }: { d: FeatureCardData; cids: string[] }) {
  return (
    <div data-cid={cids[0]} className="flex relative p-[1.9125rem] rounded-[15.3px] flex-col gap-[1.9125rem] overflow-hidden bg-color-001 max-md:p-[27.1px] max-md:rounded-[13.6px] max-md:gap-[27.1px] md:max-lg:p-7 md:max-lg:rounded-[14px] md:max-lg:gap-7 2xl:p-9 2xl:rounded-[18px] 2xl:gap-9">
      <div data-cid={cids[1]} className="flex -mt-[1.9125rem] -mx-[1.9125rem] py-[15.3px] pr-[15.3px] pl-[1.9125rem] rounded-[15.3px] justify-between items-center bg-color-001 shadow-[var(--color-004)_1px_1px_50px_0px] max-md:mt-[-27.1px] max-md:mx-[-27.1px] max-md:py-[0.85rem] max-md:pr-[0.85rem] max-md:pl-[27.1px] max-md:rounded-[13.6px] md:max-lg:-mt-7 md:max-lg:-mx-7 md:max-lg:py-3.5 md:max-lg:pr-3.5 md:max-lg:pl-7 md:max-lg:rounded-[14px] 2xl:-mt-9 2xl:-mx-9 2xl:py-4.5 2xl:pr-4.5 2xl:pl-9 2xl:rounded-[18px]">
        <h3 data-cid={cids[2]} className="block font-semibold leading-[1.0625rem] max-lg:text-sm max-lg:leading-[0.9375rem] 2xl:leading-[1.25rem]" data-component="heading">
          {d.title}
        </h3>
        {" "}
        <div data-cid={cids[3]} className="w-[2.525rem] block p-[0.1875rem] rounded-lg shrink-0 shadow-[var(--surface-2)_1px_1px_1px_0px_inset] max-md:w-9 max-md:p-[2.7px] max-md:rounded-[6.8px] md:max-lg:w-[33.5px] md:max-lg:p-[0.175rem] md:max-lg:rounded-[7px] 2xl:w-[2.975rem] 2xl:p-[0.225rem] 2xl:rounded-[9px]">
          <div data-cid={cids[4]} className="block p-[0.6rem] rounded-md bg-background shadow-[var(--clr-0)_2px_2px_4px_0px] max-md:p-[8.5px] max-md:rounded-[5px] md:max-lg:p-[0.55rem] md:max-lg:rounded-[5.3px] 2xl:p-[11.3px] 2xl:rounded-[6.8px]">
            <img data-cid={cids[5]} className="w-full h-[0.9375rem] block max-w-full shrink-0 overflow-clip object-contain aspect-square align-middle max-md:h-3.5 md:max-lg:h-[0.6875rem] 2xl:h-4.5" data-component="image" alt="" src={d.imgSrc} />
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <p data-cid={cids[6]} className="block text-muted-foreground text-[0.8125rem] max-lg:[font-size:inherit] 2xl:text-[1rem]">
        {d.description}
      </p>
      {" "}
    </div>
  );
}
