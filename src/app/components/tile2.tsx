import type { Tile2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type Tile2Data = {
  text: string;
  text2: string;
  ariahidden?: string;
};
/** A content tile. */
export default function Tile2({ d, cids, styles }: { d: Tile2Data; cids: string[]; styles: Tile2Styles }) {
  return (
    <div data-cid={cids[0]} className="border border-solid border-border flex p-[0.475rem] rounded-lg items-center gap-[0.475rem] bg-surface-2 max-md:p-[0.425rem] max-md:rounded-[6.8px] max-md:gap-[0.425rem] md:max-lg:p-[0.4375rem] md:max-lg:rounded-[7px] md:max-lg:gap-[0.4375rem] 2xl:p-[0.5625rem] 2xl:rounded-[9px] 2xl:gap-[0.5625rem]" aria-hidden={d.ariahidden}>
      <div data-cid={cids[1]} className={cn("w-[10.5%] h-[1.675rem] block rounded-[999px] bg-surface max-md:w-[9.5%] max-md:h-[23.7px] md:max-lg:h-[24.5px] 2xl:h-[31.5px]", styles.className)} />
      {" "}
      <div data-cid={cids[2]} className="block">
        <div data-cid={cids[3]} className="block text-[0.75rem] max-md:text-[0.625rem] md:max-lg:text-[0.6875rem] 2xl:text-[0.875rem]">
          {d.text}
        </div>
        {" "}
        <div data-cid={cids[4]} className="block text-muted-foreground text-[0.6875rem] max-lg:text-[0.625rem] 2xl:text-[0.8125rem]">
          {d.text2}
        </div>
        {" "}
      </div>
      {" "}
      <div data-cid={cids[5]} className={cn("border border-solid border-border block py-[2.3px] px-1.5 rounded-md text-[0.6875rem] bg-background max-lg:py-0.5 max-md:px-[0.3375rem] max-md:rounded-[5px] max-lg:text-[0.625rem] md:max-lg:px-[0.35rem] md:max-lg:rounded-[5.3px] md:max-lg:ml-0 2xl:py-[2.7px] 2xl:px-[0.45rem] 2xl:rounded-[6.8px] 2xl:text-[0.8125rem]", styles.className2)}>
        Verified
      </div>
      {" "}
    </div>
  );
}
