import ModuleRack from "@/components/ModuleRack";

export default function ArtPage() {
  const items = [
    { id: "11", title: "ACCIDENT PROPERTY", jp: "高級事故物件", platforms: ["MOBILE", "PC"], stage: "READY", desc: "幽霊を連れてくる不動産屋。逃げ場のないループホラー。" },
    { id: "12", title: "SUNDAY DUSK", jp: "夕暮れの日曜日", platforms: ["MOBILE", "PC"], stage: "READY", desc: "赤い風船と透明な記憶。過去の自分を許すための物語。" },
    //{ id: "13", title: "PERFECT DISTANCE", jp: "完璧な距離感", platforms: ["MOBILE", "PC"], stage: "DEV", desc: "鎧を脱ぐための僕らだけの作法。二人の共犯者を描く最新作。" }
  ];
  return <ModuleRack category="art" subtitle="感性を「物語」で表現する。" items={items} />;
}