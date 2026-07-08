import type { TileStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type TileData = {
  text: string;
};
/** A content tile. */
export default function Tile({ d, cids, styles }: { d: TileData; cids: string[]; styles: TileStyles }) {
  return (
    <div data-cid={cids[0]} className="block relative p-[1.9125rem] rounded-[15.3px] overflow-hidden bg-color-001 max-md:p-[27.1px] max-md:rounded-[13.6px] md:max-lg:p-7 md:max-lg:rounded-[14px] 2xl:p-9 2xl:rounded-[18px]">
      <div data-cid={cids[1]} className={cn("block relative z-2", styles.className)}>
        {d.text}
      </div>
      {" "}
    </div>
  );
}
