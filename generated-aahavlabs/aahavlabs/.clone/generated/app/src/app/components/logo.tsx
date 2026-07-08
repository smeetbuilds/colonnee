export type LogoData = {
  imgSrc: string;
};
/** A logo. */
export default function Logo({ d, cids }: { d: LogoData; cids: string[] }) {
  return (
    <img data-cid={cids[0]} className="w-21 h-21 block max-w-full rounded-lg overflow-clip align-middle max-md:rounded-[6.8px] md:max-lg:w-15.5 md:max-lg:h-15.5 md:max-lg:rounded-[7px] 2xl:w-[6.1875rem] 2xl:h-[6.1875rem] 2xl:rounded-[9px]" data-component="image" alt="" src={d.imgSrc} />
  );
}
