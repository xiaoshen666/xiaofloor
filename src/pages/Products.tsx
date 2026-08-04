import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Droplets,
  Leaf,
  Shield,
  Puzzle,
  Check,
  X,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionTitle from "@/components/SectionTitle";
import { scenarios, products, productFeatures, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

/* ============== Hero ============== */
function Hero() {
  return (
    <section className="relative flex min-h-[55vh] items-center overflow-hidden pt-32 pb-20">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?auto=format&fit=crop&w=2400&q=85')",
        }}
      />
      <div className="absolute inset-0 bg-ink-900/85" />
      <div className="noise-overlay absolute inset-0" />

      <div className="wrap relative">
        <div className="max-w-3xl">
          <ScrollReveal>
            <p className="eyebrow mb-5">
              <span>PRODUCT CENTER</span>
            </p>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <h1 className="font-zhSerif text-display-2 font-black leading-[1.1] text-ink-50">
              全品类地板
              <br />
              <span className="text-gold-gradient">满足每一种空间想象</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-100/90 lg:text-lg">
              SPC 石晶地板 · LVT 弹性地板 · 强化复合地板 · SPC 石晶墙板 · MGO 镁质地板
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ============== 产品特色 ============== */
function Features() {
  const iconMap = {
    droplets: Droplets,
    leaf: Leaf,
    shield: Shield,
    puzzle: Puzzle,
  } as const;

  return (
    <section className="border-b border-gold-600/15 bg-ink-800 py-16">
      <div className="wrap">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {productFeatures.map((f, idx) => {
            const Icon = iconMap[f.icon as keyof typeof iconMap] || Shield;
            return (
              <ScrollReveal
                key={f.title}
                delay={idx * 80}
                className="flex flex-col items-start"
              >
                <div className="flex h-12 w-12 items-center justify-center border border-gold-600/40 bg-ink-900">
                  <Icon className="h-5 w-5 text-gold-500" />
                </div>
                <h3 className="mt-4 font-zhSerif text-lg font-bold text-ink-50">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-200">{f.desc}</p>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============== 产品卡片 ============== */
function ProductCard({ product, idx }: { product: Product; idx: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <ScrollReveal
      delay={idx * 80}
      as="article"
      className="group relative flex flex-col overflow-hidden border border-ink-500/50 bg-ink-900/60 transition-all duration-500 hover:border-gold-600/60 hover:shadow-gold"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
        {/* 系列标签 */}
        <div className="absolute left-4 top-4 border border-gold-600/40 bg-ink-900/80 px-3 py-1 text-[10px] uppercase tracking-widest text-gold-400 backdrop-blur-sm">
          {product.series}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[10px] uppercase tracking-ultra text-gold-600">
          {product.categoryName}
        </p>
        <h3 className="mt-2 font-zhSerif text-xl font-bold text-ink-50">{product.name}</h3>

        {/* 特性标签 */}
        <div className="mt-4 flex flex-wrap gap-2">
          {product.features.slice(0, 3).map((f) => (
            <span
              key={f}
              className="border border-ink-500/60 px-2.5 py-1 text-[11px] text-ink-100 transition-colors group-hover:border-gold-600/40"
            >
              {f}
            </span>
          ))}
        </div>

        <p
          className={cn(
            "mt-4 text-sm leading-relaxed text-ink-200",
            !expanded && "line-clamp-2"
          )}
        >
          {product.description}
        </p>

        {/* 规格 */}
        {expanded && (
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-ink-500/40 pt-4">
            {product.specs.map((s) => (
              <div key={s.label}>
                <div className="text-[10px] uppercase tracking-widest text-ink-300">
                  {s.label}
                </div>
                <div className="mt-1 text-sm font-medium text-gold-300">{s.value}</div>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-5 inline-flex items-center gap-2 self-start text-xs uppercase tracking-widest text-gold-400 transition-all hover:gap-3"
        >
          {expanded ? "收起" : "查看详情"}
          <ArrowRight className={cn("h-3.5 w-3.5 transition-transform", expanded && "rotate-90")} />
        </button>
      </div>
    </ScrollReveal>
  );
}

/* ============== 按场景推荐 ============== */
function ByScenario() {
  const [activeScenario, setActiveScenario] = useState(scenarios[0].id);
  const current = scenarios.find((s) => s.id === activeScenario) || scenarios[0];
  const recommended = products.filter((p) =>
    current.recommendCategories.includes(p.category)
  );

  return (
    <section className="section">
      <div className="wrap">
        <SectionTitle
          eyebrow="BY SPACES"
          title={
            <>
              按场景<span className="text-gold-gradient">精选推荐</span>
            </>
          }
          subtitle="不同空间对地板有不同需求，我们为每一个场景甄选最合适的产品。"
        />

        {/* 场景切换 */}
        <ScrollReveal className="mt-12">
          <div className="flex flex-wrap justify-center gap-3">
            {scenarios.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveScenario(s.id)}
                className={cn(
                  "border px-5 py-2.5 text-xs uppercase tracking-widest transition-all duration-300",
                  s.id === activeScenario
                    ? "border-gold-500 bg-gold-gradient text-ink-900"
                    : "border-ink-500/50 text-ink-100 hover:border-gold-600/60 hover:text-gold-300"
                )}
              >
                <span className="font-zh">{s.name}</span>
                <span className="ml-2 text-[10px] opacity-70">{s.nameEn}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* 当前场景说明 */}
        <ScrollReveal key={current.id} className="mt-12 text-center">
          <div className="mx-auto max-w-2xl">
            <p className="text-base leading-relaxed text-ink-200">{current.desc}</p>
          </div>
        </ScrollReveal>

        {/* 推荐产品 */}
        <div
          key={activeScenario}
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {recommended.map((p, idx) => (
            <ProductCard key={p.id} product={p} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== 按品类筛选全部产品 ============== */
function AllProducts() {
  const categories = [
    { id: "all", name: "全部", nameEn: "ALL" },
    { id: "spc", name: "SPC 石晶地板", nameEn: "SPC" },
    { id: "lvt", name: "LVT 弹性地板", nameEn: "LVT" },
    { id: "laminate", name: "强化复合地板", nameEn: "LAMINATE" },
    { id: "wall", name: "SPC 石晶墙板", nameEn: "WALL PANEL" },
    { id: "mgo", name: "MGO 镁质地板", nameEn: "MGO" },
  ];
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? products : products.filter((p) => p.category === active);

  // 同步 hash 高亮
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && categories.find((c) => c.id === hash)) {
      setActive(hash);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="all-products" className="relative bg-ink-800 py-24 lg:py-32">
      <div className="wrap">
        <SectionTitle
          eyebrow="ALL PRODUCTS"
          title={
            <>
              全部<span className="text-gold-gradient">产品矩阵</span>
            </>
          }
          subtitle="5 大品类，覆盖家用与商用全场景。点击下方分类筛选您需要的产品。"
        />

        {/* 品类切换 */}
        <ScrollReveal className="mt-12">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((c) => (
              <button
                key={c.id}
                id={c.id}
                type="button"
                onClick={() => setActive(c.id)}
                className={cn(
                  "border px-5 py-2.5 text-xs uppercase tracking-widest transition-all duration-300",
                  c.id === active
                    ? "border-gold-500 bg-gold-gradient text-ink-900"
                    : "border-ink-500/50 text-ink-100 hover:border-gold-600/60 hover:text-gold-300"
                )}
              >
                <span className="font-zh">{c.name}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* 产品列表 */}
        <div
          key={active}
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filtered.map((p, idx) => (
            <ProductCard key={p.id} product={p} idx={idx} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 flex flex-col items-center justify-center gap-4 py-16 text-ink-300">
            <X className="h-12 w-12 text-gold-600/50" />
            <p>暂无该分类产品</p>
          </div>
        )}
      </div>
    </section>
  );
}

/* ============== 产品对比表 ============== */
function ComparisonTable() {
  const rows = [
    { label: "防水性能", spc: "100% 防水", lvt: "防水", laminate: "不防水", wall: "100% 防水", mgo: "防潮" },
    { label: "防火等级", spc: "B1 级", lvt: "B1 级", laminate: "B2 级", wall: "B1 级", mgo: "A 级" },
    { label: "环保性", spc: "★★★★★", lvt: "★★★★★", laminate: "★★★★", wall: "★★★★★", mgo: "★★★★★" },
    { label: "脚感", spc: "硬", lvt: "柔软", laminate: "中等", wall: "—", mgo: "硬" },
    { label: "耐磨等级", spc: "AC4-AC5", lvt: "T 级", laminate: "AC3-AC5", wall: "—", mgo: "AC5" },
    { label: "适用场景", spc: "全场景", lvt: "卧室客厅", laminate: "客厅卧室", wall: "墙面", mgo: "商业" },
    { label: "安装方式", spc: "锁扣", lvt: "粘贴", laminate: "锁扣", wall: "锁扣", mgo: "锁扣" },
    { label: "性价比", spc: "★★★★", lvt: "★★★", laminate: "★★★★★", wall: "★★★★", mgo: "★★★" },
  ];

  return (
    <section className="section">
      <div className="wrap">
        <SectionTitle
          eyebrow="COMPARISON"
          title={
            <>
              产品<span className="text-gold-gradient">对比一览</span>
            </>
          }
          subtitle="不同品类地板的核心差异，助您快速选择适合的产品。"
        />

        <ScrollReveal className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-gold-600/40">
                <th className="px-4 py-5 text-left font-zhSerif text-base text-ink-100">对比项</th>
                <th className="px-4 py-5 text-center font-display text-base text-gold-gradient">SPC</th>
                <th className="px-4 py-5 text-center font-display text-base text-gold-gradient">LVT</th>
                <th className="px-4 py-5 text-center font-display text-base text-gold-gradient">Laminate</th>
                <th className="px-4 py-5 text-center font-display text-base text-gold-gradient">Wall</th>
                <th className="px-4 py-5 text-center font-display text-base text-gold-gradient">MGO</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={row.label}
                  className={cn(
                    "border-b border-ink-500/40 transition-colors hover:bg-ink-800",
                    idx % 2 === 0 && "bg-ink-800/40"
                  )}
                >
                  <td className="px-4 py-4 text-left font-medium text-ink-100">{row.label}</td>
                  <td className="px-4 py-4 text-center text-ink-200">{row.spc}</td>
                  <td className="px-4 py-4 text-center text-ink-200">{row.lvt}</td>
                  <td className="px-4 py-4 text-center text-ink-200">{row.laminate}</td>
                  <td className="px-4 py-4 text-center text-ink-200">{row.wall}</td>
                  <td className="px-4 py-4 text-center text-ink-200">{row.mgo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollReveal>

        <ScrollReveal className="mt-8 flex items-center justify-center gap-3 text-xs text-ink-300">
          <Check className="h-4 w-4 text-gold-500" />
          <span>以上数据为常规参考值，具体以产品技术数据表为准</span>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ============== CTA ============== */
function CTA() {
  return (
    <section className="relative overflow-hidden border-t border-gold-600/15 bg-ink-800 py-20">
      <div className="wrap">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-zhSerif text-display-3 font-bold text-ink-50">
            不确定选哪一款？
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-200">
            告诉我们您的空间和需求，专业顾问将为您推荐最合适的产品方案。
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-gold-solid">
              <span>咨询顾问</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/cases" className="btn-dark">
              <span>查看案例</span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default function Products() {
  return (
    <>
      <Hero />
      <Features />
      <ByScenario />
      <AllProducts />
      <ComparisonTable />
      <CTA />
    </>
  );
}
