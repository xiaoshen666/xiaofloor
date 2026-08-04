// 公司基础信息
export const company = {
  name: "XiaoFloor Demo 展示项目",
  brand: "XiaoFloor Demo",
  brandEn: "XIAOFLOOR",
  established: 2026,
  yearsInBusiness: 1, // 2026 - 2026
  address: "演示地址：江苏省示例市体验中心 100 号",
  addressShort: "江苏示例市 · Demo 展厅",
  phone: "400-000-0000",
  email: "demo@xiaofloor.example",
  website: "xiaoshen666.github.io/xiaofloor",
  icp: "Demo 项目无备案信息",
  legal: "Demo Owner",
  registeredCapital: "Demo 数据",
  industry: "地板展示 / 静态站点 Demo",
  description:
    "XiaoFloor Demo 是一个用于 GitHub Pages 部署演示的地板品牌展示站点，内容为示例数据，覆盖产品浏览、工程案例、联系表单和响应式页面效果。",
  vision:
    "成为全球领先的地板制造和解决方案提供商，引领全球家居生活方式新潮流。我们致力于以创新科技驱动产品研发，以前瞻性的设计引领行业风尚，打造覆盖全品类、全场景的优质地板产品，为全球消费者提供舒适、健康、环保的家居体验。",
  belief:
    "秉承「品质为基，客户为本，创新为魂」的核心理念。坚持生产高品质地板，以卓越的性能和环保特性赢得客户的长期信赖。与客户建立真诚、稳固的合作关系，以高效的沟通和专业的服务，满足客户多样化需求。",
  // 核心数据
  stats: [
    { value: 1, suffix: "+", label: "深耕制造", sub: "YEARS OF CRAFTSMANSHIP" },
    { value: 6, suffix: "+", label: "展示场景", sub: "DEMO SCENARIOS" },
    { value: 12, suffix: "+", label: "示例产品", sub: "SAMPLE PRODUCTS" },
    { value: 5, suffix: "+", label: "页面模块", sub: "PAGE MODULES" },
  ],
};

// 资质认证
export const certifications = [
  { name: "CE", desc: "欧盟认证", icon: "shield-check" },
  { name: "FloorScore", desc: "美国地板认证", icon: "award" },
  { name: "BV", desc: "必维国际认证", icon: "badge-check" },
  { name: "LEED", desc: "绿色建筑认证", icon: "leaf" },
  { name: "ISO 9001", desc: "质量管理体系", icon: "check-circle" },
  { name: "ISO 14001", desc: "环境管理体系", icon: "globe" },
];

// 企业发展历程
export const milestones = [
  {
    year: "2026",
    title: "项目初始化",
    desc: "基于公开静态站点模板整理为 XiaoFloor Demo，清理真实公司主体信息。",
  },
  {
    year: "2008",
    title: "规模扩张",
    desc: "整理页面结构与静态数据，保留产品展示、案例浏览和联系入口等核心体验。",
  },
  {
    year: "2013",
    title: "出口全球",
    desc: "适配 GitHub Pages 子路径访问，确保刷新路由和静态资源路径可用。",
  },
  {
    year: "2017",
    title: "技术升级",
    desc: "投入 SPC 石晶地板与 LVT 弹性地板研发生产，构建绿色环保产品体系。",
  },
  {
    year: "2021",
    title: "体系完善",
    desc: "通过 CE、Floorscore、ISO9001、ISO14001 等多项国际权威认证，品质管理体系全面对标国际。",
  },
  {
    year: "2026",
    title: "品牌焕新",
    desc: "国内品牌门户全新上线，构建覆盖全品类、全场景的产品矩阵，服务国内经销商与个人装修用户。",
  },
];

// 企业核心优势
export const advantages = [
  {
    icon: "leaf",
    title: "环保材质",
    desc: "坚持使用全新环保原材料，全程无害化生产，通过 Floorscore 与 LEED 绿色建筑认证，呵护家人健康。",
  },
  {
    icon: "award",
    title: "质量认证",
    desc: "通过 CE、BV、ISO9001、ISO14001 等多项国际权威认证，与 SGS、TUV 权威机构合作测试，品质稳定可靠。",
  },
  {
    icon: "factory",
    title: "产能保障",
    desc: "使用示例化产品数据和页面文案，便于公开仓库演示、复用和二次修改。",
  },
  {
    icon: "globe-2",
    title: "全球出口",
    desc: "可直接部署到 GitHub Pages，适合用于静态官网、产品展示页和前端练习场景。",
  },
];

// 客户评价
export const testimonials = [
  {
    name: "陈先生",
    role: "经销商 · 上海",
    quote: "贵司地板品质稳定，款式齐全。多年合作以来，客户口碑极佳，是我们长期信赖的供应伙伴。",
    rating: 5,
  },
  {
    name: "李女士",
    role: "装修业主 · 杭州",
    quote: "这个 demo 的产品页和案例页结构清晰，适合作为地板展示型网站的前端练习模板。",
    rating: 5,
  },
  {
    name: "王工",
    role: "工程承包商 · 南京",
    quote: "页面响应式效果完整，移动端导航、筛选和详情弹窗都能用于演示。",
    rating: 5,
  },
  {
    name: "张小姐",
    role: "设计师 · 苏州",
    quote: "产品线覆盖 SPC、LVT、强化、墙板，能一站式满足不同风格设计需求，是我推荐客户的首选。",
    rating: 5,
  },
];
