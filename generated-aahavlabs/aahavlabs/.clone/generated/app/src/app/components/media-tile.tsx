import type { MediaTileStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaTileData = {
  text: string;
  alt: string;
  imgSrc: string;
};
/** A media tile. */
export default function MediaTile({ d, cids, styles }: { d: MediaTileData; cids: string[]; styles: MediaTileStyles }) {
  return (
    <div data-cid={cids[0]} className="flex relative py-[1.9125rem] pl-[1.9125rem] rounded-[15.3px] justify-between items-center grid-cols-[1fr_1fr] grid-rows-[auto] [grid-auto-columns:1fr] overflow-hidden whitespace-nowrap text-nowrap bg-color-001 max-md:mr-[0.85rem] max-md:py-[27.1px] max-md:pl-[27.1px] max-md:rounded-[13.6px] md:max-lg:py-7 md:max-lg:pl-7 md:max-lg:rounded-[14px] 2xl:py-9 2xl:pl-9 2xl:rounded-[18px]">
      <div data-cid={cids[1]} className="h-full block">
        {d.text}
      </div>
      {" "}
      <div data-cid={cids[2]} className="flex relative -my-[1.9125rem] justify-center items-center self-stretch aspect-square max-md:my-[-27.1px] md:max-lg:-my-7 2xl:-my-9">
        <div data-cid={cids[3]} className={cn("w-[5.7125rem] h-[5.7125rem] flex absolute right-0 min-w-0 rounded-[100%] justify-center items-center aspect-square shadow-[var(--clr-11)_0px_0px_10px_0px_inset] transform-[matrix(1,0,0,1,13.7063,-45.6875)] md:max-lg:w-[81.3px] md:max-lg:h-[81.3px] md:max-lg:transform-[matrix(1,0,0,1,12.1945,-40.6484)] 2xl:w-[6.725rem] 2xl:h-[6.725rem] 2xl:transform-[matrix(1,0,0,1,16.1437,-53.8125)]", styles.className)}>
          <div data-cid={cids[4]} className="flex p-[13.7px] rounded-[100%] justify-center items-center aspect-square shadow-[var(--clr-11)_0px_0px_10px_0px_inset] max-lg:p-3 2xl:p-4">
            <img data-cid={cids[5]} className="w-[1.4375rem] h-[1.4375rem] block max-w-full overflow-clip align-middle max-md:w-5 max-md:h-5 md:max-lg:w-[1.3125rem] md:max-lg:h-[1.3125rem] 2xl:w-[1.6875rem] 2xl:h-[1.6875rem]" data-component="image" alt={d.alt} src={d.imgSrc} />
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div>
  );
}
