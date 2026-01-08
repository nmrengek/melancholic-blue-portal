import ModuleRack from "@/components/ModuleRack";

export default function ServicePage() {
  const items = [
    { id: "08", title: "BUS-STOP ESTATE", jp: "バス停不動産サーチ", platforms: ["MOBILE", "PC"], stage: "DEV", desc: "「バス停徒歩圏内」を可視化。広島の街に最適化した住まい探し。" },
    { id: "09", title: "PICTURE BOOK CYCLE", jp: "中古絵本EC", platforms: ["MOBILE"], stage: "DEV", desc: "善意をゴミにしない。AI査定で次世代へ繋ぐ絵本のリレー。" },
    { id: "10", title: "ONE PLAYLIST", jp: "楽曲共有SNS", platforms: ["MOBILE"], stage: "DEV", desc: "言葉を介さず「今の一曲」で繋がる。孤独を肯定する優しい場所。" }
  ];
  return <ModuleRack category="service" subtitle="社会を支える、新しい「仕組み」。" items={items} />;
}