import Tile, { type TileData } from "../components/tile";
import { Tile_cids } from "../_cids";
import { Tile_styles } from "../_styles";
const Tile_data: TileData[] = [
    { text: "\n                    Modern websites & SaaS solutions that scale effortlessly.\n                  " },
    { text: "\n                    Smarter operations powered by automation & intelligence.\n                  " },
    { text: "Secure, future-focused digital transformation." }
];
/** Modern Websites Saas section. */
export default function ModernWebsitesSaasSection({ tileData = Tile_data } = {}) {
  return (
    <section className="block" data-cid="n44" id="about">
      <div className="block py-[61.1px] px-[57.3px] max-md:py-[40.7px] max-md:px-[0.85rem] md:max-lg:py-14 md:max-lg:px-7 2xl:py-18 2xl:px-[67.5px]" data-cid="n45">
        <div className="flex max-w-[71.6625rem] mx-auto flex-col max-md:max-w-[63.5875rem] md:max-lg:max-w-262.5 2xl:max-w-337.5" data-cid="n46">
          <div className="grid gap-[1.4375rem] [grid-auto-columns:1fr] grid-cols-3 max-md:gap-[0.85rem] max-md:grid-cols-1 md:max-lg:gap-3.5 2xl:gap-[1.6875rem]" data-cid="n47">
            {tileData.map((d, i) => <Tile key={i} d={d} cids={Tile_cids[i]} styles={Tile_styles[i]} />)}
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
