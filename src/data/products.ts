// 产品类型定义
export interface Product {
  id: string;
  name: string;
  series: string;
  category: "spc" | "lvt" | "laminate" | "wall" | "mgo";
  categoryName: string;
  scenarios: string[]; // 适用场景
  image: string;
  features: string[];
  specs: { label: string; value: string }[];
  description: string;
}

// 应用场景定义
export interface Scenario {
  id: string;
  name: string;
  nameEn: string;
  desc: string;
  image: string;
  recommendCategories: string[];
}

// 5 大应用场景
export const scenarios: Scenario[] = [
  {
    id: "living",
    name: "客厅",
    nameEn: "LIVING ROOM",
    desc: "家的门面，承载会客与休闲。精选耐磨抗压、纹理大气的地板，让每一寸空间都彰显主人的品味。",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    recommendCategories: ["spc", "laminate"],
  },
  {
    id: "bedroom",
    name: "卧室",
    nameEn: "BEDROOM",
    desc: "私密休憩之所，需要温润触感与静音舒适。柔和木纹搭配弹性脚感，营造安宁的睡眠氛围。",
    image:
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1200&q=80",
    recommendCategories: ["lvt", "laminate"],
  },
  {
    id: "kitchen",
    name: "厨房",
    nameEn: "KITCHEN",
    desc: "油烟与水渍交织的空间，必须防水防潮、易清洁。SPC 石晶地板，无惧 spills，打理轻松。",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80",
    recommendCategories: ["spc"],
  },
  {
    id: "bathroom",
    name: "卫生间",
    nameEn: "BATHROOM",
    desc: "高湿环境对地板是严苛考验。防水防滑、抗菌抗霉的 SPC 地板，让卫浴空间安全又高级。",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80",
    recommendCategories: ["spc"],
  },
  {
    id: "commercial",
    name: "商业空间",
    nameEn: "COMMERCIAL",
    desc: "高人流量的商场、办公、酒店，需要商用级耐磨与防火性能。MGO 与 SPC 商用地板，承载无限可能。",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    recommendCategories: ["mgo", "wall"],
  },
];

// 产品列表（按品类汇总）
export const products: Product[] = [
  // ===== SPC 地板 =====
  {
    id: "spc-black-tile",
    name: "黑色瓷砖纹 SPC",
    series: "BLACK TILE",
    category: "spc",
    categoryName: "SPC 石晶地板",
    scenarios: ["living", "kitchen", "bathroom", "commercial"],
    image:
      "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&w=900&q=80",
    features: ["100% 防水", "0 甲醛", "锁扣安装", "耐磨 AC4"],
    specs: [
      { label: "厚度", value: "4.5mm" },
      { label: "耐磨层", value: "0.3mm" },
      { label: "规格", value: "180×1220mm" },
    ],
    description:
      "深邃黑瓷砖纹理，沉稳大气。SPC 石晶基材 100% 防水防潮，适用于厨房、卫生间及商业空间。",
  },
  {
    id: "spc-white-marble",
    name: "白色大理石纹 SPC",
    series: "WHITE MARBLE",
    category: "spc",
    categoryName: "SPC 石晶地板",
    scenarios: ["living", "commercial"],
    image:
      "https://images.unsplash.com/photo-1582653291997-079a1c04e208?auto=format&fit=crop&w=900&q=80",
    features: ["大理石纹理", "高光泽面", "防滑 R10", "锁扣安装"],
    specs: [
      { label: "厚度", value: "5.0mm" },
      { label: "耐磨层", value: "0.3mm" },
      { label: "规格", value: "203×1219mm" },
    ],
    description:
      "天然大理石的奢华质感，搭配 SPC 的实用性能。米白底色优雅百搭，客厅与商业空间的首选。",
  },
  {
    id: "spc-natural-oak",
    name: "天然橡木 SPC",
    series: "NATURAL OAK",
    category: "spc",
    categoryName: "SPC 石晶地板",
    scenarios: ["living", "bedroom"],
    image:
      "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=80",
    features: ["橡木纹理", "哑光面", "防水防潮", "锁扣安装"],
    specs: [
      { label: "厚度", value: "5.0mm" },
      { label: "耐磨层", value: "0.3mm" },
      { label: "规格", value: "178×1219mm" },
    ],
    description: "原橡木自然纹理，温润质朴。哑光表面还原真实木质触感，营造北欧与日式风格。",
  },
  {
    id: "spc-classic-gray",
    name: "经典灰 SPC",
    series: "CLASSIC GRAY",
    category: "spc",
    categoryName: "SPC 石晶地板",
    scenarios: ["living", "bedroom", "commercial"],
    image:
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=80",
    features: ["高级灰调", "现代简约", "防水防潮", "锁扣安装"],
    specs: [
      { label: "厚度", value: "5.0mm" },
      { label: "耐磨层", value: "0.5mm" },
      { label: "规格", value: "178×1219mm" },
    ],
    description: "经典高级灰色调，与现代简约、轻奢风格完美契合。商用级耐磨层，适合高人流量空间。",
  },
  // ===== LVT 地板 =====
  {
    id: "lvt-walnut",
    name: "核桃木 LVT",
    series: "WALNUT",
    category: "lvt",
    categoryName: "LVT 弹性地板",
    scenarios: ["bedroom", "living"],
    image:
      "https://images.unsplash.com/photo-1521783548217-b3d9f9d3c1ae?auto=format&fit=crop&w=900&q=80",
    features: ["核桃木纹", "柔软脚感", "静音舒适", "粘贴安装"],
    specs: [
      { label: "厚度", value: "3.0mm" },
      { label: "耐磨层", value: "0.3mm" },
      { label: "规格", value: "152×914mm" },
    ],
    description: "精选核桃木深色纹理，奢华典雅。LVT 弹性材质带来柔软脚感，卧室铺设首选。",
  },
  {
    id: "lvt-teak",
    name: "柚木 LVT",
    series: "TEAK",
    category: "lvt",
    categoryName: "LVT 弹性地板",
    scenarios: ["bedroom", "living"],
    image:
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=900&q=80",
    features: ["柚木纹理", "温暖色调", "静音舒适", "粘贴安装"],
    specs: [
      { label: "厚度", value: "3.0mm" },
      { label: "耐磨层", value: "0.3mm" },
      { label: "规格", value: "152×914mm" },
    ],
    description: "东南亚柚木的温润色调，自然流畅的纹理。柔软脚感搭配静音层，营造温馨居家氛围。",
  },
  // ===== 强化地板 =====
  {
    id: "laminate-oak",
    name: "经典橡木强化地板",
    series: "OAK LAMINATE",
    category: "laminate",
    categoryName: "强化复合地板",
    scenarios: ["living", "bedroom"],
    image:
      "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=900&q=80",
    features: ["AC4 耐磨", "实木触感", "锁扣安装", "经济实惠"],
    specs: [
      { label: "厚度", value: "12mm" },
      { label: "耐磨等级", value: "AC4" },
      { label: "规格", value: "193×1280mm" },
    ],
    description: "高密度基材 + 三聚氰胺耐磨层，AC4 商用级耐磨。橡木仿真纹理，性价比之选。",
  },
  {
    id: "laminate-herringbone",
    name: "人字拼强化地板",
    series: "HERRINGBONE",
    category: "laminate",
    categoryName: "强化复合地板",
    scenarios: ["living"],
    image:
      "https://images.unsplash.com/photo-1556909190-eccf4a8bf97a?auto=format&fit=crop&w=900&q=80",
    features: ["人字拼花", "法式优雅", "AC4 耐磨", "锁扣安装"],
    specs: [
      { label: "厚度", value: "12mm" },
      { label: "耐磨等级", value: "AC4" },
      { label: "规格", value: "130×780mm" },
    ],
    description: "经典法式人字拼花，演绎优雅复古气质。小尺寸规格拼铺灵活，客厅背景墙之选。",
  },
  {
    id: "laminate-walnut",
    name: "深胡桃木强化地板",
    series: "WALNUT LAMINATE",
    category: "laminate",
    categoryName: "强化复合地板",
    scenarios: ["living", "bedroom"],
    image:
      "https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?auto=format&fit=crop&w=900&q=80",
    features: ["深胡桃色", "V 型槽", "AC4 耐磨", "锁扣安装"],
    specs: [
      { label: "厚度", value: "12mm" },
      { label: "耐磨等级", value: "AC4" },
      { label: "规格", value: "193×1280mm" },
    ],
    description: "深胡桃木色调沉稳大气，V 型槽强化拼缝立体感。适合书房、卧室等需要静谧氛围的空间。",
  },
  // ===== SPC 墙板 =====
  {
    id: "wall-panel-oak",
    name: "橡木纹 SPC 墙板",
    series: "WALL PANEL OAK",
    category: "wall",
    categoryName: "SPC 石晶墙板",
    scenarios: ["living", "commercial"],
    image:
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80",
    features: ["防水防潮", "防火 B1", "免漆环保", "锁扣安装"],
    specs: [
      { label: "厚度", value: "4.0mm" },
      { label: "防火", value: "B1 级" },
      { label: "规格", value: "200×1220mm" },
    ],
    description: "电视背景墙、沙发墙、餐厅墙面的理想之选。防水防潮、防火阻燃，免漆环保即装即住。",
  },
  {
    id: "wall-panel-stone",
    name: "石纹 SPC 墙板",
    series: "WALL PANEL STONE",
    category: "wall",
    categoryName: "SPC 石晶墙板",
    scenarios: ["commercial", "living"],
    image:
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=900&q=80",
    features: ["大理石纹", "防水防潮", "防火 B1", "锁扣安装"],
    specs: [
      { label: "厚度", value: "4.0mm" },
      { label: "防火", value: "B1 级" },
      { label: "规格", value: "200×1220mm" },
    ],
    description: "天然大理石纹理墙板，奢华质感。商业空间背景墙、酒店大堂高端装饰首选。",
  },
  // ===== MGO 地板 =====
  {
    id: "mgo-commercial",
    name: "商用 MGO 地板",
    series: "MGO COMMERCIAL",
    category: "mgo",
    categoryName: "MGO 镁质地板",
    scenarios: ["commercial"],
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    features: ["A级防火", "高耐磨", "防潮防腐", "商用级"],
    specs: [
      { label: "厚度", value: "6.0mm" },
      { label: "防火", value: "A 级" },
      { label: "规格", value: "200×1220mm" },
    ],
    description: "氧化镁基材，A级防火，适合商场、医院、学校、办公楼等高要求商业空间。",
  },
];

// 产品特色
export const productFeatures = [
  {
    icon: "droplets",
    title: "100% 防水",
    desc: "石晶基材彻底防水防潮，无惧水浸与高湿环境，厨卫空间亦能轻松驾驭。",
  },
  {
    icon: "leaf",
    title: "0 甲醛环保",
    desc: "全新环保原材料，无甲醛、无重金属，通过 Floorscore 与 LEED 国际绿色认证。",
  },
  {
    icon: "shield",
    title: "商用级耐磨",
    desc: "AC4-AC5 耐磨等级，0.3-0.5mm 耐磨层，承载高人流量，历久弥新。",
  },
  {
    icon: "puzzle",
    title: "锁扣免胶安装",
    desc: "Valinge / Unilin / i4F 三大锁扣专利，免胶免钉，即装即住，省时省力。",
  },
];
