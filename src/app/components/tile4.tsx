export type Tile4Data = {
  value: string;
  text: string;
};
/** A content tile. */
export default function Tile4({ d, cids }: { d: Tile4Data; cids: string[] }) {
  return (
    <option data-cid={cids[0]} className="min-h-6 block min-w-6 pb-px px-0.5 items-center gap-[0.475rem] whitespace-nowrap" value={d.value}>
      {d.text}
    </option>
  );
}
