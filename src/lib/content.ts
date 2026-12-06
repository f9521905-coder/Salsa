export const nav = [
  { href: "/#origin", label: "起源", no: "01" },
  { href: "/#styles", label: "風格", no: "02" },
  { href: "/#steps", label: "舞步", no: "03" },
  { href: "/#benefits", label: "好處", no: "04" },
  { href: "/#studios", label: "教室", no: "05" },
  { href: "/#faq", label: "問答", no: "06" },
];

/** 起源地圖：各地點（經度, 緯度）與傳播路線 */
export const origins = [
  {
    id: "A",
    era: "1920s",
    place: "古巴東部",
    en: "Oriente, Cuba",
    coord: [-75.8, 20.0],
    title: "Son 在鄉間誕生",
    text: "古巴東部鄉間的 Son cubano，把西班牙吉他的旋律和非洲鼓的節奏接在一起，成為 Salsa 的骨架。",
  },
  {
    id: "B",
    era: "1940s",
    place: "哈瓦那",
    en: "La Habana",
    coord: [-82.4, 23.1],
    title: "Mambo 與 Cha-cha-chá",
    text: "Son 傳進哈瓦那，大樂團讓拉丁音樂更響亮、更適合跳舞，Mambo 熱潮一路燒到紐約的舞廳。",
  },
  {
    id: "C",
    era: "1950s–",
    place: "波多黎各",
    en: "San Juan",
    coord: [-66.1, 18.4],
    title: "移民帶來的節奏",
    text: "大批波多黎各移民帶著家鄉的音樂來到紐約，成為 Salsa 最重要的推手之一。",
  },
  {
    id: "D",
    era: "1960s–70s",
    place: "紐約",
    en: "New York",
    coord: [-74.0, 40.7],
    title: "在紐約取名 Salsa",
    text: "古巴與波多黎各移民在紐約把各種曲風混在一起。Fania Records 把這股聲音推向全世界，「Salsa」這個名字從此固定下來。",
  },
  {
    id: "E",
    era: "1970s–",
    place: "卡利",
    en: "Cali, Colombia",
    coord: [-76.5, 3.4],
    title: "世界 Salsa 之都",
    text: "Salsa 唱片傳到哥倫比亞卡利，舞者跳出極快、細碎的腳步，發展出獨特的 Caleña 風格。",
  },
  {
    id: "F",
    era: "1990s–",
    place: "洛杉磯",
    en: "Los Angeles",
    coord: [-118.2, 34.1],
    title: "舞台上的 LA Style",
    text: "在一條直線上來回、第 1 拍出步、旋轉華麗的 LA Style（On1）在這裡成形。",
  },
] as const;

/** 傳播路線：from → to */
export const originRoutes = [
  ["A", "B"],
  ["B", "D"],
  ["C", "D"],
  ["D", "E"],
  ["D", "F"],
] as const;

export type Family = "circular" | "linear";

export const styles: {
  name: string;
  origin: string;
  family: Family;
  text: string;
}[] = [
  {
    name: "Casino",
    origin: "古巴",
    family: "circular",
    text: "兩人繞著彼此轉圈，身體律動多，重視玩樂與即興。",
  },
  {
    name: "Rueda de Casino",
    origin: "古巴",
    family: "circular",
    text: "多對舞伴圍成圓圈，由一位帶領者喊口令，大家同時換步、交換舞伴。",
  },
  {
    name: "LA Style · On1",
    origin: "洛杉磯",
    family: "linear",
    text: "在一條直線上來回，第 1 拍出步。旋轉多、速度快，很有舞台感。",
  },
  {
    name: "New York · On2",
    origin: "紐約",
    family: "linear",
    text: "同樣是線性舞步，但在第 2 拍出步，跟著 conga 的重音，更柔順。",
  },
  {
    name: "Puerto Rican",
    origin: "波多黎各",
    family: "linear",
    text: "與紐約風格相近，流暢並強調音樂性。",
  },
  {
    name: "Caleña",
    origin: "哥倫比亞 · 卡利",
    family: "circular",
    text: "以極快、細碎的腳步聞名，上半身相對穩定。",
  },
];

/** 男步（領舞者）On1 基本步 */
export const basicCount = [
  { n: 1, foot: "左腳前進" },
  { n: 2, foot: "右腳原地踏" },
  { n: 3, foot: "左腳收回" },
  { n: 4, foot: "停" },
  { n: 5, foot: "右腳後退" },
  { n: 6, foot: "左腳原地踏" },
  { n: 7, foot: "右腳收回" },
  { n: 8, foot: "停" },
];

export const steps = [
  {
    name: "Side Step",
    zh: "側步",
    level: "入門",
    style: "通用",
    text: "把前後換成左右移動，練習重心轉換與臀部律動。",
  },
  {
    name: "Back Basic",
    zh: "後退基本步",
    level: "入門",
    style: "通用",
    text: "兩人同時往後踏，拉開距離再回到中心。",
  },
  {
    name: "Right Turn",
    zh: "右轉",
    level: "初級",
    style: "通用",
    text: "最常見的旋轉，領舞者舉手引導，舞伴順時針轉一圈。",
  },
  {
    name: "Cross Body Lead",
    zh: "交叉引導",
    level: "初級",
    style: "線性",
    text: "領舞者讓出位置，引導舞伴從身前穿過到另一側。線性風格的核心動作。",
  },
  {
    name: "Dile que no",
    zh: "對他說不",
    level: "初級",
    style: "古巴",
    text: "從面對面的閉式握姿，轉成開式並排位置。",
  },
  {
    name: "Enchufla",
    zh: "交換位置",
    level: "初級",
    style: "古巴",
    text: "兩人交換位置，常接在 Dile que no 之後。",
  },
  {
    name: "Shines",
    zh: "個人花步",
    level: "中級",
    style: "通用",
    text: "放開舞伴各自跳的腳步組合，如 Suzie Q，展現個人風格。",
  },
];

export const startTips = [
  {
    title: "先學會數拍子",
    text: "跟著音樂拍手數 1-2-3、(4)、5-6-7、(8)，耳朵先熟，腳才會跟上。",
  },
  {
    title: "選一種風格",
    text: "看附近教室教什麼。On1 較好上手；喜歡繞圈與團體，就從古巴風格開始。",
  },
  {
    title: "穿對鞋子",
    text: "鞋底要能在地板上滑轉。止滑球鞋卡地，轉圈時容易扭到膝蓋。",
  },
  {
    title: "去社交舞會",
    text: "上幾堂課後就去 social 走走，和不同舞伴跳，比練十次動作還有用。",
  },
];

export const faqs = [
  {
    q: "完全沒有舞蹈基礎可以學嗎？",
    a: "可以。大部分課程從基本步教起，也不必自己帶舞伴，課堂上通常會輪換舞伴。",
  },
  {
    q: "Salsa 和 Bachata 有什麼不同？",
    a: "Bachata 源自多明尼加，節奏較慢，第 4 拍有個點地的小動作，風格柔和；Salsa 節奏更快、旋轉更多。",
  },
  {
    q: "On1 和 On2 差在哪裡？",
    a: "差在第一個主動作踩在哪一拍。On1 在第 1 拍，跟著主旋律；On2 在第 2 拍，跟著 conga 的重音。",
  },
  {
    q: "大概多久可以去舞會跳？",
    a: "因人而異。很多人學了一兩個月、會基本步和幾個轉圈，就能參加對初學者友善的舞會。",
  },
];


/** 台北上課據點：地址整理自各教室官網或 Salsa Vida 活動頁（2026 年 12 月查詢） */
export const studios = [
  {
    name: "Bailalo 舞蹈教室",
    en: "Bailalo Dance Studio",
    district: "大安區",
    address: "台北市大安區羅斯福路三段293號8樓",
    transit: "捷運台電大樓站 2 號出口，步行約 5 分鐘",
    tags: ["NY On2", "Bachata", "Zouk", "零基礎班"],
    note: "有專為完全初學者開設的 Level 1 基礎班。",
    href: "https://bailalotaipei.com/",
    linkLabel: "官網",
    tone: 0,
  },
  {
    name: "Salud Salsa Party 莎樂藝文館",
    en: "Salud Salsa Party",
    district: "中山區",
    address: "台北市中山區南京東路三段216巷23-1號",
    transit: null,
    tags: ["Salsa", "Bachata", "入門班"],
    note: "入門課從步伐與節奏感教起，沒有舞蹈經驗也可以參加。",
    href: "https://saludsalsaparty.com/",
    linkLabel: "官網",
    tone: 1,
  },
  {
    name: "Flow Taipei",
    en: "Flow Taipei Dance Studio",
    district: "大安區",
    address: "台北市大安區復興南路一段215號",
    transit: null,
    tags: ["Salsa", "初學到進階", "中英文教學"],
    note: "每週固定開課，從初學者到團隊班都有。",
    href: "https://flowtaipei.com/",
    linkLabel: "官網",
    tone: 2,
  },
  {
    name: "台北樂騷莎",
    en: "La Salsa Taipei",
    district: "中正區",
    address: "台北市中正區新生南路一段62號4樓",
    transit: null,
    tags: ["LA Style", "Bachata", "Lady Styling", "零基礎 OK"],
    note: "不需舞伴、不需經驗，一個人也能報名。",
    href: "https://www.salsavida.com/event/taiwan/taipei/salsa-bachata-classes-at-la-salsa-taipei/",
    linkLabel: "課程資訊",
    tone: 3,
  },
] as const;
