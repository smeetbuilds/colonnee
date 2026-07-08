import Tile, { type TileData } from "../components/tile";
import { Tile_meta } from "../ditto-meta";
import { Tile_styles } from "../_styles";
const Tile_data: TileData[] = [
    { text: "\n                    Modern websites & SaaS solutions that scale effortlessly.\n                  " },
    { text: "\n                    Smarter operations powered by automation & intelligence.\n                  " },
    { text: "Secure, future-focused digital transformation." }
];
/** Modern Websites Saas section. */
export default function ModernWebsitesSaasSection({ tileData = Tile_data } = {}) {
  return (
    <section className="block" id="about">
      <div className="block py-[61.1px] px-[57.3px] max-md:py-[40.7px] max-md:px-[0.85rem] md:max-lg:py-14 md:max-lg:px-7 2xl:py-18 2xl:px-[67.5px]">
        <div className="flex max-w-[71.6625rem] mx-auto flex-col max-md:max-w-[63.5875rem] md:max-lg:max-w-262.5 2xl:max-w-337.5">
          <div className="grid gap-[1.4375rem] [grid-auto-columns:1fr] grid-cols-3 max-md:gap-[0.85rem] max-md:grid-cols-1 md:max-lg:gap-3.5 2xl:gap-[1.6875rem]">
            {tileData.map((d, i) => <Tile key={i} d={d} meta={Tile_meta[i]} styles={Tile_styles[i]} />)}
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
