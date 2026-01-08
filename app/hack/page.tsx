import ModuleRack from "@/components/ModuleRack";

export default function HackPage() {
  const items = [
    { 
      id: "14", 
      title: "CONVERSATION COCKPIT", 
      jp: "対話設計ツール", 
      platforms: ["LINE"], 
      stage: "DEV", 
      desc: "通話や対面の「カンペ」。リアルタイムで話題を組み立て、沈黙をハックする。" 
    },
    { 
      id: "15", 
      title: "LOGIC & IDEA TRAINER", 
      jp: "思考・発想力鍛錬", 
      platforms: ["LINE"], 
      stage: "READY", 
      desc: "スパーリング、点と点繋ぎ、具体抽象エレベーター。アイデアの飛距離を伸ばす。" 
    },
    { 
      id: "16", 
      title: "WORDS & HUMOR LAB", 
      jp: "言語・ユーモア鍛錬", 
      platforms: ["LINE"], 
      stage: "READY", 
      desc: "あたまおしり、例えツッコミ、愛されコンボ。ふじき流の「間」と「笑い」を習得。" 
    },
    { 
      id: "17", 
      title: "SCENARIO WORKSHOP", 
      jp: "シナリオ・構成力鍛錬", 
      platforms: ["LINE"], 
      stage: "READY", 
      desc: "猫救済、ビターエンド、Show Don't Tell。物語を「構造」で捉え、描写する。" 
    },
    { 
      id: "18", 
      title: "WORLD BUILDING HACK", 
      jp: "世界観構築・SF発想法", 
      platforms: ["LINE"], 
      stage: "READY", 
      desc: "概念フリマ、ディストピア発明。日常にノイズを混ぜ、異界の風景を創り出す。" 
    },
    { 
      id: "19", 
      title: "KNOWLEDGE MINING", 
      jp: "基礎体力・知識の実装", 
      platforms: ["LINE"], 
      stage: "READY", 
      desc: "ワードインプロ、トリビアの種。自分の行動を比喩に変え、語彙を武器にする。" 
    }
  ];

  return (
    <ModuleRack 
      category="hack" 
      subtitle="「準備」で、あらゆる課題を攻略する。" 
      items={items} 
    />
  );
}