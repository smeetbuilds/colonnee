import MediaTile, { type MediaTileData } from "../components/media-tile";
import { MediaTile_cids } from "../_cids";
import { MediaTile_styles } from "../_styles";
const MediaTile_data: MediaTileData[] = [
    { text: "Domain & DNS setup", alt: "Icon — domain & DNS setup", imgSrc: "/assets/cloned/svg/c5dee61a40a3.svg" },
    { text: "A/B testing & experiments", alt: "Icon — A/B testing & experiments", imgSrc: "/assets/cloned/svg/210eda0f7bd6.svg" },
    { text: "SEO foundations", alt: "Icon — SEO foundations", imgSrc: "/assets/cloned/svg/dfa31135b010.svg" },
    { text: "Business email setup", alt: "Icon — business email setup", imgSrc: "/assets/cloned/svg/4a1f0aa24cf2.svg" },
    { text: "Growth consulting", alt: "Icon — growth consulting", imgSrc: "/assets/cloned/svg/d5cd167d3bf6.svg" },
    { text: "Website care & administration", alt: "Icon — website care & administration", imgSrc: "/assets/cloned/svg/1160b8205d43.svg" },
    { text: "Analytics setup", alt: "Icon — analytics setup", imgSrc: "/assets/cloned/svg/6a95f23c3923.svg" },
    { text: "Workflow automation", alt: "Icon — workflow automation", imgSrc: "/assets/cloned/svg/f1f5283fd884.svg" },
    { text: "Integrations", alt: "Icon — integrations", imgSrc: "/assets/cloned/svg/3988d341ae0f.svg" }
];
/** Additional Services To section. */
export default function AdditionalServicesToSection({ mediaTileData = MediaTile_data } = {}) {
  return (
    <section className="block" data-cid="n443" id="additional-services">
      <div className="block py-[61.1px] px-[57.3px] max-md:py-[40.7px] max-md:px-[0.85rem] md:max-lg:py-14 md:max-lg:px-7 2xl:py-18 2xl:px-[67.5px]" data-cid="n444">
        <div className="flex max-w-[71.6625rem] mx-auto flex-col max-md:max-w-[63.5875rem] md:max-lg:max-w-262.5 2xl:max-w-337.5" data-cid="n445">
          <div className="flex justify-center items-center gap-[15.3px] max-md:gap-[0.85rem] md:max-lg:gap-3.5 2xl:gap-4.5" data-cid="n446">
            <h2 className="block font-semibold whitespace-nowrap text-nowrap max-lg:text-sm max-md:leading-[1rem] md:max-lg:leading-[1.0625rem]" data-cid="n447" data-component="heading">
              Additional services to accelerate your growth
            </h2>
            {" "}
            <div className="w-full h-px block" style={{ backgroundImage: "linear-gradient(270deg, var(--background), var(--clr-1))" }} data-cid="n448" />
            {" "}
          </div>
          {" "}
          <div className="block pt-[122.3px] max-md:pt-[40.7px] md:max-lg:pt-21 2xl:pt-36" data-cid="n449" />
          {" "}
          <div className="block max-md:-mx-[0.85rem] max-md:overflow-x-auto max-md:overflow-y-hidden" data-cid="n450">
            <div className="grid gap-[1.4375rem] [grid-auto-columns:1fr] font-semibold grid-cols-3 max-md:pl-[0.85rem] max-md:grid-cols-[334.297px_334.297px_334.297px_334.297px_334.297px_334.297px_334.297px_334.297px_334.297px] max-md:gap-[initial] md:max-lg:gap-3.5 md:max-lg:grid-cols-2 2xl:gap-[1.6875rem]" data-cid="n451">
              {mediaTileData.map((d, i) => <MediaTile key={i} d={d} cids={MediaTile_cids[i]} styles={MediaTile_styles[i]} />)}
              {" "}
            </div>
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
