// 工程案例类型定义
export interface CaseItem {
  id: string;
  title: string;
  style: string;
  styleEn: string;
  category: string; // 风格分类 ID
  image: string;
  desc: string;
  area?: string;
  location?: string;
}

// 风格分类
export const caseCategories = [
  { id: "all", name: "全部", nameEn: "ALL" },
  { id: "modern", name: "现代风格", nameEn: "MODERN" },
  { id: "minimalist", name: "极简风格", nameEn: "MINIMALIST" },
  { id: "classic", name: "经典风格", nameEn: "CLASSIC" },
  { id: "colonial", name: "美式风格", nameEn: "COLONIAL" },
  { id: "country", name: "乡村风格", nameEn: "COUNTRY" },
  { id: "english", name: "英式风格", nameEn: "ENGLISH" },
  { id: "herringbone", name: "人字拼", nameEn: "HERRINGBONE" },
  { id: "variation", name: "双拼色", nameEn: "VARIATION" },
  { id: "wallpanel", name: "墙板应用", nameEn: "WALL PANEL" },
];

// 案例列表
export const cases: CaseItem[] = [
  // 现代风格
  {
    id: "case-modern-1",
    title: "都市平层 · 灰调客厅",
    style: "现代风格",
    styleEn: "MODERN",
    category: "modern",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80",
    desc: "经典灰 SPC 地板通铺客厅，搭配金属线条与皮质家具，呈现都市精英的克制与高级。",
    area: "138㎡",
    location: "上海 · 静安区",
  },
  {
    id: "case-modern-2",
    title: "江景公寓 · 大理石质感",
    style: "现代风格",
    styleEn: "MODERN",
    category: "modern",
    image:
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=900&q=80",
    desc: "白色大理石纹 SPC 通铺全屋，落地窗外江景一览无余，奢华质感扑面而来。",
    area: "210㎡",
    location: "杭州 · 滨江区",
  },
  // 极简风格
  {
    id: "case-minimalist-1",
    title: "北欧极简 · 橡木原色",
    style: "极简风格",
    styleEn: "MINIMALIST",
    category: "minimalist",
    image:
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=900&q=80",
    desc: "天然橡木 SPC 搭配白墙与原木家具，少即是多的设计哲学在这里被完美诠释。",
    area: "96㎡",
    location: "苏州 · 工业园区",
  },
  {
    id: "case-minimalist-2",
    title: "日式侘寂 · 留白之美",
    style: "极简风格",
    styleEn: "MINIMALIST",
    category: "minimalist",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
    desc: "哑光橡木 LVT 营造静谧氛围，自然光与木质共鸣，回归生活的本真。",
    area: "120㎡",
    location: "南京 · 鼓楼区",
  },
  // 经典风格
  {
    id: "case-classic-1",
    title: "新中式 · 胡桃木书房",
    style: "经典风格",
    styleEn: "CLASSIC",
    category: "classic",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    desc: "深胡桃木强化地板铺陈书房，搭配博古架与水墨画，东方韵味悠然。",
    area: "28㎡",
    location: "北京 · 朝阳区",
  },
  {
    id: "case-classic-2",
    title: "欧式古典 · 柚木会客厅",
    style: "经典风格",
    styleEn: "CLASSIC",
    category: "classic",
    image:
      "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?auto=format&fit=crop&w=900&q=80",
    desc: "柚木 LVT 地板深色调配以欧式沙发与水晶吊灯，演绎经典欧式的奢华典雅。",
    area: "45㎡",
    location: "上海 · 徐汇区",
  },
  // 美式风格
  {
    id: "case-colonial-1",
    title: "美式乡村 · 暖橡厨房",
    style: "美式风格",
    styleEn: "COLONIAL",
    category: "colonial",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80",
    desc: "橡木纹 SPC 防水地板铺贴厨房，搭配白色橱柜与铜质五金，温暖实用的美式生活。",
    area: "22㎡",
    location: "成都 · 锦江区",
  },
  {
    id: "case-colonial-2",
    title: "美式经典 · 核桃木餐厅",
    style: "美式风格",
    styleEn: "COLONIAL",
    category: "colonial",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    desc: "核桃木 LVT 餐厅地面，深色实木餐桌配皮质座椅，呈现美式大户人家的厚重气韵。",
    area: "30㎡",
    location: "广州 · 天河区",
  },
  // 乡村风格
  {
    id: "case-country-1",
    title: "法式乡村 · 米色客厅",
    style: "乡村风格",
    styleEn: "COUNTRY",
    category: "country",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
    desc: "经典灰 SPC 配亚麻沙发与原木茶几，法式乡村的慵懒与浪漫于此交融。",
    area: "55㎡",
    location: "厦门 · 思明区",
  },
  // 英式风格
  {
    id: "case-english-1",
    title: "英式古典 · 深色书斋",
    style: "英式风格",
    styleEn: "ENGLISH",
    category: "english",
    image:
      "https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=900&q=80",
    desc: "深胡桃强化地板通铺书斋，深色书架与皮质单椅，绅士的英伦时光缓缓流淌。",
    area: "32㎡",
    location: "上海 · 长宁区",
  },
  // 人字拼
  {
    id: "case-herringbone-1",
    title: "法式人字拼 · 玄关艺术",
    style: "人字拼",
    styleEn: "HERRINGBONE",
    category: "herringbone",
    image:
      "https://images.unsplash.com/photo-1556909190-eccf4a8bf97a?auto=format&fit=crop&w=900&q=80",
    desc: "人字拼强化地板铺贴玄关，几何之美在脚下延展，归家的第一眼便是惊艳。",
    area: "12㎡",
    location: "杭州 · 西湖区",
  },
  {
    id: "case-herringbone-2",
    title: "人字拼 · 大平层客厅",
    style: "人字拼",
    styleEn: "HERRINGBONE",
    category: "herringbone",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80",
    desc: "橡木人字拼 SPC 通铺大平层客厅，辽阔空间里细节见真章，每一寸都是匠心。",
    area: "75㎡",
    location: "深圳 · 南山区",
  },
  // 双拼色
  {
    id: "case-variation-1",
    title: "双拼色 · 开放式餐厨",
    style: "双拼色",
    styleEn: "VARIATION",
    category: "variation",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
    desc: "深浅双拼色 SPC 区分餐厨空间，几何边界代替墙体，开放通透又有秩序感。",
    area: "40㎡",
    location: "上海 · 浦东新区",
  },
  {
    id: "case-variation-2",
    title: "双拼色 · 客厅过道过渡",
    style: "双拼色",
    styleEn: "VARIATION",
    category: "variation",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
    desc: "客厅与过道采用双拼色过渡，灰色与橡木色对话，丰富层次又不失整体感。",
    area: "60㎡",
    location: "北京 · 海淀区",
  },
  // 墙板应用
  {
    id: "case-wallpanel-1",
    title: "SPC 墙板 · 电视背景墙",
    style: "墙板应用",
    styleEn: "WALL PANEL",
    category: "wallpanel",
    image:
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80",
    desc: "橡木纹 SPC 墙板打造电视背景墙，免漆环保即装即住，质感远超乳胶漆。",
    area: "16㎡",
    location: "苏州 · 吴中区",
  },
  {
    id: "case-wallpanel-2",
    title: "SPC 墙板 · 商业空间背景",
    style: "墙板应用",
    styleEn: "WALL PANEL",
    category: "wallpanel",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    desc: "石纹 SPC 墙板应用于高端商业空间背景，防火防潮、奢华大气，彰显品牌格调。",
    area: "200㎡",
    location: "上海 · 陆家嘴",
  },
];
