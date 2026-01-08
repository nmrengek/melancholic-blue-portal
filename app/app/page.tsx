import ModuleRack from "@/components/ModuleRack";

export default function AppPage() {
  const items = [
    { id: "01", title: "MEDICATION LOG", jp: "お薬管理・記録", platforms: ["MOBILE", "PC"], stage: "READY", desc: "マイナ連携で自動記録。スライドで楽に共有・管理。" },
    { id: "02", title: "LIGHTNING INPUT", jp: "爆速入力・思考直結", platforms: ["MOBILE"], stage: "DEV", desc: "打鍵を削り、思考を止めずに画面へ写し出す。" },
    { id: "03", title: "MNEMONIC LINK", jp: "連想学習・記憶支援", platforms: ["MOBILE"], stage: "DEV", desc: "物語で覚える。忘却の不安をシステムで消す。" },
    { id: "04", title: "ALCHEMY NOTES", jp: "ナレッジ管理・AI錬金", platforms: ["MOBILE", "PC"], stage: "DEV", desc: "メモから価値を抽出。アイデアを確信に変える拠点。" },
    { id: "05", title: "TEXT SHAPER", jp: "テキスト置換・整形", platforms: ["PC"], stage: "READY", desc: "機密を守り、文字を一瞬で整える。機械に任せる。" },
    { id: "06", title: "MECE FLOW", jp: "思考標準化・業務フロー", platforms: ["PC"], stage: "DEV", desc: "型に従うだけで、迷わない「仕事の地図」ができる。" },
    { id: "07", title: "COMM ALIGN", jp: "意思疎通・誤解防止", platforms: ["PC"], stage: "DEV", desc: "報告を型で最適化。チームの情報のズレをなくす。" }
  ];
  return <ModuleRack category="app" subtitle="不便を「システム」でカバーする。" items={items} />;
}