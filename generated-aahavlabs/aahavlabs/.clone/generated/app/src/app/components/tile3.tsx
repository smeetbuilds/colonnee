import type { Tile3Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type Tile3Data = {
  id: string;
  id2: string;
  name: string;
  type: string;
  htmlFor: string;
  text: string;
};
/** A content tile. */
export default function Tile3({ d, cids, styles }: { d: Tile3Data; cids: string[]; styles: Tile3Styles }) {
  return (
    <div data-cid={cids[0]} className={cn("block relative", styles.className)} id={d.id}>
      <input data-cid={cids[1]} className="w-full h-19 min-h-[4.775rem] border border-solid border-color-001 block pt-[2.15rem] pb-[11.5px] px-[15.3px] rounded-lg overflow-clip align-middle leading-[1.375rem] bg-background shadow-[var(--surface-2)_0px_0px_5px_0px] cursor-text max-md:h-17 max-md:min-h-[4.2375rem] max-md:pt-[30.5px] max-md:pb-2.5 max-md:px-[0.85rem] max-md:rounded-[6.8px] max-lg:text-sm max-md:leading-[1.1875rem] md:max-lg:h-17.5 md:max-lg:min-h-17.5 md:max-lg:pt-[31.5px] md:max-lg:pb-[10.5px] md:max-lg:px-3.5 md:max-lg:rounded-[7px] md:max-lg:leading-5 2xl:h-22.5 2xl:min-h-22.5 2xl:pt-[40.5px] 2xl:pb-[13.5px] 2xl:px-4.5 2xl:rounded-[9px] 2xl:leading-[1.625rem] focus:border-clr-24 focus:border-0 focus:transform-[matrix(1.001,0,0,1.001,0,0)]" data-component="input" id={d.id2} name={d.name} type={d.type} />
      <label data-cid={cids[2]} className={cn("h-[18.3px] block absolute top-[0.475rem] left-[15.3px] text-muted-foreground text-[0.75rem] cursor-default max-md:h-[14.3px] max-md:top-[0.425rem] max-md:left-[0.85rem] max-md:text-[0.625rem] md:max-lg:h-[14.7px] md:max-lg:top-[0.4375rem] md:max-lg:left-3.5 md:max-lg:text-[0.6875rem] 2xl:h-[1.35rem] 2xl:top-[0.5625rem] 2xl:left-4.5 2xl:text-[0.875rem]", styles.className2)} htmlFor={d.htmlFor}>
        {d.text}
      </label>
      {" "}
    </div>
  );
}
