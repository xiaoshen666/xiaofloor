import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowDown,
  Leaf,
  Award,
  Factory,
  Globe2,
  Droplets,
  Shield,
  Puzzle,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
  MapPin,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import Counter from "@/components/Counter";
import SectionTitle from "@/components/SectionTitle";
import { company, certifications, advantages, testimonials } from "@/data/company";
import { scenarios, productFeatures } from "@/data/products";
import { cases } from "@/data/cases";
import { cn } from "@/lib/utils";
import { useState } from "react";

/* ============== Hero 主视觉 ============== */
function Hero() {
  return (
    <section className="relative h-screen min-h-[680px] w-full overflow-hidden">
      {/* 背景图 */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2400&q=85')",
        }}
      />
      {/* 渐变遮罩 */}
      <div className="absolute inset-0 bg-hero-overlay" />
      {/* 噪点纹理 */}
      <div className="noise-overlay absolute inset-0" />

      {/* 顶部装饰文字 */}
      <div className="absolute left-0 top-32 hidden w-full lg:block">
        <div className="wrap">
          <p className="text-[11px] uppercase tracking-ultra text-gold-500/60">
            XiaoFloor Demo · XIAOFLOOR · EST. 2026 · GITHUB PAGES
          </p>
        </div>
      </div>

      {/* 主内容 - 左下对齐 */}
      <div className="relative z-10 flex h-full items-end pb-24 lg:pb-32">
        <div className="wrap">
          <div className="max-w-4xl">
            <ScrollReveal delay={0}>
              <p className="eyebrow mb-6">
                <span>PREMIUM FLOORING MANUFACTURER</span>
              </p>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <h1 className="font-zhSerif text-display-1 font-black leading-[1.05] text-ink-50">
                以匠心造<span className="text-gold-gradient">好地板</span>
                <br />
                让生活更有质感
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={350}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-100/90 lg:text-lg">
                24 年专注 SPC / LVT / 强化地板 / SPC 墙板制造
                <br />
                产品远销 30+ 国家，以国际品质服务国内客户
              </p>
            </ScrollReveal>

            <ScrollReveal delay={550}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link to="/products" className="btn-gold-solid">
                  <span>探索产品</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="btn-dark">
                  <span>预约咨询</span>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* 右下角滚动指示 */}
      <div className="absolute bottom-8 right-8 z-10 hidden flex-col items-center gap-3 lg:flex">
        <span className="text-[10px] uppercase tracking-ultra text-ink-200">SCROLL</span>
        <span className="h-12 w-px bg-gradient-to-b from-gold-500/60 to-transparent" />
        <ArrowDown className="h-3 w-3 animate-bounce text-gold-400" />
      </div>

      {/* 左侧装饰竖线 */}
      <div className="absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
        <div className="flex flex-col items-center gap-4">
          <span className="text-[10px] uppercase tracking-ultra text-gold-500/60 [writing-mode:vertical-rl]">
            QUALITY · CRAFT · TRUST
          </span>
          <span className="h-16 w-px bg-gradient-to-b from-gold-500/40 to-transparent" />
        </div>
      </div>
    </section>
  );
}

/* ============== 核心数据 ============== */
function Stats() {
  return (
    <section className="relative -mt-1 border-y border-gold-600/15 bg-ink-800 py-16 lg:py-20">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {company.stats.map((stat, idx) => (
            <ScrollReveal
              key={stat.label}
              delay={idx * 120}
              className={cn(
                "relative px-4 text-center",
                idx !== 3 && "lg:border-r lg:border-gold-600/15"
              )}
            >
              <div className="font-display text-5xl font-bold text-gold-gradient lg:text-6xl">
                <Counter end={stat.value} suffix={stat.suffix} duration={2200} />
              </div>
              <div className="mt-3 font-zhSerif text-base font-medium text-ink-50 lg:text-lg">
                {stat.label}
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-ultra text-ink-300">
                {stat.sub}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== 应用场景入口 ============== */
function Scenarios() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionTitle
          eyebrow="SPACES & SCENARIOS"
          title={
            <>
              五大生活场景，<span className="text-gold-gradient">一地一世界</span>
            </>
          }
          subtitle="从客厅到卫生间，从卧室到商业空间，用示例数据展示完整的地板方案页面。"
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((s, idx) => (
            <ScrollReveal
              key={s.id}
              delay={idx * 100}
              as="article"
              className={cn(
                "group relative overflow-hidden border border-ink-500/50",
                idx === 0 && "lg:col-span-2 lg:row-span-2",
                "card-hover"
              )}
            >
              <Link to="/products" className="block">
                <div
                  className={cn(
                    "relative w-full overflow-hidden",
                    idx === 0 ? "aspect-[16/10] lg:aspect-[16/12]" : "aspect-[4/3]"
                  )}
                >
                  <img
                    src={s.image}
                    alt={s.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/30 to-transparent" />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">
                  <p className="text-[10px] uppercase tracking-ultra text-gold-500/80">
                    {s.nameEn}
                  </p>
                  <h3
                    className={cn(
                      "mt-2 font-zhSerif font-bold text-ink-50",
                      idx === 0 ? "text-3xl lg:text-4xl" : "text-2xl"
                    )}
                  >
                    {s.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-3 text-sm leading-relaxed text-ink-100/85",
                      idx === 0 ? "max-w-md" : "line-clamp-2"
                    )}
                  >
                    {s.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold-400 transition-all duration-500 group-hover:gap-3">
                    查看推荐 <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== 企业优势 ============== */
function Advantages() {
  const iconMap = {
    leaf: Leaf,
    award: Award,
    factory: Factory,
    "globe-2": Globe2,
  } as const;

  return (
    <section className="relative overflow-hidden bg-ink-800 py-24 lg:py-32">
      {/* 背景装饰 */}
      <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-gold-600/5 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-gold-600/5 blur-3xl" />

      <div className="wrap relative">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* 左侧标题 */}
          <div className="lg:col-span-5">
            <ScrollReveal>
              <p className="eyebrow mb-5">WHY XIAOFLOOR</p>
              <h2 className="font-zhSerif text-display-3 font-bold text-ink-50">
                为什么选择
                <br />
                <span className="text-gold-gradient">XiaoFloor Demo</span>？
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-ink-200">
                20 余年制造沉淀，国际权威认证背书，全球 30+ 国家客户信赖。
                我们以工匠精神对待每一片地板，让品质成为品牌的底色。
              </p>
              <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-gold-400 transition-all hover:gap-3">
                了解更多 <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>
          </div>

          {/* 右侧优势卡片 */}
          <div className="lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-2">
              {advantages.map((adv, idx) => {
                const Icon = iconMap[adv.icon as keyof typeof iconMap] || Award;
                return (
                  <ScrollReveal
                    key={adv.title}
                    delay={idx * 120}
                    className="group relative border border-ink-500/50 bg-ink-900/60 p-7 transition-all duration-500 hover:border-gold-600/60 hover:bg-ink-900"
                  >
                    <div className="flex h-12 w-12 items-center justify-center border border-gold-600/40 bg-ink-800 transition-colors duration-500 group-hover:bg-gold-gradient group-hover:text-ink-900">
                      <Icon className="h-5 w-5 text-gold-400 transition-colors duration-500 group-hover:text-ink-900" />
                    </div>
                    <h3 className="mt-5 font-zhSerif text-xl font-bold text-ink-50">
                      {adv.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-200">{adv.desc}</p>
                    <span className="mt-5 block font-display text-xs text-gold-600/40">
                      0{idx + 1}
                    </span>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== 产品特色 ============== */
function ProductFeatures() {
  const iconMap = {
    droplets: Droplets,
    leaf: Leaf,
    shield: Shield,
    puzzle: Puzzle,
  } as const;

  return (
    <section className="section">
      <div className="wrap">
        <SectionTitle
          eyebrow="PRODUCT FEATURES"
          title={
            <>
              四大产品特色，<span className="text-gold-gradient">品质看得见</span>
            </>
          }
          subtitle="从原料到工艺，从安装到使用，每一个细节都经过严苛验证。"
        />

        <div className="mt-16 grid gap-px overflow-hidden border border-ink-500/50 bg-ink-500/50 sm:grid-cols-2 lg:grid-cols-4">
          {productFeatures.map((f, idx) => {
            const Icon = iconMap[f.icon as keyof typeof iconMap] || Shield;
            return (
              <ScrollReveal
                key={f.title}
                delay={idx * 100}
                className="group relative bg-ink-900 p-8 transition-colors duration-500 hover:bg-ink-800"
              >
                <Icon className="h-8 w-8 text-gold-500" />
                <h3 className="mt-5 font-zhSerif text-lg font-bold text-ink-50">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-200">{f.desc}</p>
                <span className="mt-6 block font-display text-xs text-gold-600/40">
                  0{idx + 1} / 04
                </span>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============== 资质认证 ============== */
function Certifications() {
  return (
    <section className="relative overflow-hidden border-y border-gold-600/15 bg-ink-800 py-20">
      <div className="wrap">
        <ScrollReveal className="text-center">
          <p className="eyebrow mb-4 inline-flex">CERTIFIED QUALITY</p>
          <h2 className="font-zhSerif text-display-3 font-bold text-ink-50">
            国际权威认证背书
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-ink-200">
            通过多项国际权威认证，与 SGS、TUV 等全球顶尖检测机构长期合作
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-ink-500/40 bg-ink-500/40 md:grid-cols-3 lg:grid-cols-6">
          {certifications.map((c, idx) => (
            <ScrollReveal
              key={c.name}
              delay={idx * 80}
              className="group flex flex-col items-center justify-center gap-3 bg-ink-900 px-4 py-10 transition-colors duration-500 hover:bg-ink-800"
            >
              <div className="flex h-14 w-14 items-center justify-center border border-gold-600/40 transition-colors duration-500 group-hover:border-gold-500">
                <Award className="h-6 w-6 text-gold-500" />
              </div>
              <div className="text-center">
                <div className="font-display text-base font-bold text-ink-50">{c.name}</div>
                <div className="mt-1 text-[10px] uppercase tracking-widest text-ink-300">
                  {c.desc}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== 精选案例 ============== */
function FeaturedCases() {
  const featured = cases.slice(0, 6);
  return (
    <section className="section">
      <div className="wrap">
        <div className="flex flex-col items-end justify-between gap-8 lg:flex-row">
          <SectionTitle
            align="left"
            eyebrow="FEATURED CASES"
            title={
              <>
                精选工程案例
                <br />
                <span className="text-gold-gradient">每一寸皆是匠心</span>
              </>
            }
            className="!mx-0"
          />
          <ScrollReveal delay={200}>
            <Link
              to="/cases"
              className="inline-flex items-center gap-2 border border-gold-600/50 px-6 py-3 text-xs uppercase tracking-widest text-gold-300 transition-colors hover:bg-gold-gradient hover:text-ink-900"
            >
              查看全部案例 <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((c, idx) => (
            <ScrollReveal
              key={c.id}
              delay={idx * 80}
              as="article"
              className="group relative overflow-hidden border border-ink-500/50 card-hover"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/20 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <p className="text-[10px] uppercase tracking-ultra text-gold-500">
                    {c.styleEn}
                  </p>
                  <h3 className="mt-2 font-zhSerif text-xl font-bold text-ink-50">{c.title}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-100/80">
                    {c.desc}
                  </p>
                  <div className="mt-3 flex items-center gap-3 text-[11px] text-ink-200">
                    {c.area && <span>{c.area}</span>}
                    {c.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {c.location}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== 客户评价 ============== */
function Testimonials() {
  const [active, setActive] = useState(0);
  const next = () => setActive((i) => (i + 1) % testimonials.length);
  const prev = () => setActive((i) => (i - 1 + testimonials.length) % testimonials.length);
  const current = testimonials[active];

  return (
    <section className="relative overflow-hidden bg-ink-800 py-24 lg:py-32">
      <div className="absolute inset-0 noise-overlay" />
      <div className="wrap relative">
        <SectionTitle
          eyebrow="CLIENT VOICES"
          title={
            <>
              他们选择<span className="text-gold-gradient">XiaoFloor</span>
            </>
          }
          subtitle="来自全国经销商、装修业主、设计师的真实声音。"
        />

        <div className="mx-auto mt-14 max-w-4xl">
          <ScrollReveal>
            <div className="relative border border-gold-600/20 bg-ink-900/70 p-10 backdrop-blur-sm lg:p-16">
              <Quote className="absolute right-8 top-8 h-16 w-16 text-gold-600/15" />

              <div className="flex gap-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                ))}
              </div>

              <p className="mt-6 font-zhSerif text-2xl leading-relaxed text-ink-50 lg:text-3xl">
                「{current.quote}」
              </p>

              <div className="mt-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-gold-gradient font-display text-lg font-bold text-ink-900">
                    {current.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-zhSerif text-base font-bold text-ink-50">
                      {current.name}
                    </div>
                    <div className="text-xs text-gold-600">{current.role}</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    className="flex h-10 w-10 items-center justify-center border border-gold-600/40 text-gold-400 transition-colors hover:bg-gold-gradient hover:text-ink-900"
                    aria-label="上一条"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="flex h-10 w-10 items-center justify-center border border-gold-600/40 text-gold-400 transition-colors hover:bg-gold-gradient hover:text-ink-900"
                    aria-label="下一条"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "h-1 transition-all duration-500",
                  i === active ? "w-8 bg-gold-500" : "w-3 bg-ink-500"
                )}
                aria-label={`第 ${i + 1} 条`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== CTA 行动召唤 ============== */
function CTA() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1556909190-eccf4a8bf97a?auto=format&fit=crop&w=2400&q=85')",
        }}
      />
      <div className="absolute inset-0 bg-ink-900/80" />
      <div className="noise-overlay absolute inset-0" />

      <div className="relative wrap py-24 lg:py-32">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-5 inline-flex">START YOUR PROJECT</p>
          <h2 className="font-zhSerif text-display-2 font-bold text-ink-50">
            让 XiaoFloor Demo
            <br />
            <span className="text-gold-gradient">陪伴您的每一个空间</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-100/90">
            无论是家庭装修还是工程项目，我们的专业团队都将为您提供一对一顾问式服务。
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-gold-solid">
              <span>免费咨询</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`tel:${company.phone}`} className="btn-dark">
              <span>{company.phone}</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Scenarios />
      <Advantages />
      <ProductFeatures />
      <Certifications />
      <FeaturedCases />
      <Testimonials />
      <CTA />
    </>
  );
}
