import type { DittoNodeMetaMap } from "../ditto-meta";
import type { TileStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type TileData = {
  text: string;
};
/** A content tile. */
export default function Tile({ d, meta, styles }: { d: TileData; meta: DittoNodeMetaMap; styles: TileStyles }) {
  return (
    <div data-ditto-id={meta[0]?.anchor} className="block relative p-[1.9125rem] rounded-[15.3px] overflow-hidden bg-color-001 max-md:p-[27.1px] max-md:rounded-[13.6px] md:max-lg:p-7 md:max-lg:rounded-[14px] 2xl:p-9 2xl:rounded-[18px]">
      <div className={cn("block relative z-2", styles.className)}>
        {d.text}
      </div>
      {" "}
    </div>
  );
}
