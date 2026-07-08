export type Tile4Data = {
  value: string;
  text: string;
};
/** A content tile. */
export default function Tile4({ d }: { d: Tile4Data }) {
  return (
    <option className="min-h-6 block min-w-6 pb-px px-0.5 items-center gap-[0.475rem] whitespace-nowrap" value={d.value}>
      {d.text}
    </option>
  );
}
