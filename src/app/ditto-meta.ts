// Per-instance Ditto metadata. Validation-only node ids stay in .clone/generated.
export type DittoNodeMeta = { anchor?: string };
export type DittoNodeMetaMap = Record<number, DittoNodeMeta | undefined>;

export const Tile_meta: DittoNodeMetaMap[] = [
    { 0: { anchor: "style-1" } },
    { 0: { anchor: "style-2" } },
    { 0: { anchor: "style-3" } }
];
export const FeatureCard_meta: DittoNodeMetaMap[] = [
    { 0: { anchor: "style-11" } },
    { 0: { anchor: "style-12" } },
    { 0: { anchor: "style-13" } },
    { 0: { anchor: "style-14" } },
    { 0: { anchor: "style-15" } },
    { 0: { anchor: "style-16" } }
];
export const MediaTile_meta: DittoNodeMetaMap[] = [
    { 0: { anchor: "style-25" } },
    { 0: { anchor: "style-26" } },
    { 0: { anchor: "style-27" } },
    { 0: { anchor: "style-28" } },
    { 0: { anchor: "style-29" } },
    { 0: { anchor: "style-30" } },
    { 0: { anchor: "style-31" } },
    { 0: { anchor: "style-32" } },
    { 0: { anchor: "style-33" } }
];
export const FeatureCard2_meta: DittoNodeMetaMap[] = [
    { 0: { anchor: "style-37" } },
    { 0: { anchor: "style-38" } },
    { 0: { anchor: "style-39" } },
    { 0: { anchor: "style-40" } }
];
