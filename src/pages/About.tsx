import { Link } from "react-router-dom";
import { ArrowRight, Target, Compass, Factory, Globe2, Users, Package } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import Counter from "@/components/Counter";
import SectionTitle from "@/components/SectionTitle";
import { company, milestones } from "@/data/company";
import { cn } from "@/lib/utils";

/* ============== Hero ============== */
function Hero() {
  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden pt-32 pb-20">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1556909190-eccf4a8bf97a?auto=format&fit=crop&w=2400&q=85')",
        }}
      />
      <div className="absolute inset-0 bg-ink-900/85" />
      <div className="noise-overlay absolute inset-0" />

      <div className="wrap relative">
        <div className="max-w-3xl">
          <ScrollReveal>
            <p className="eyebrow mb-5">
              <span>ABOUT XIAOFLOOR</span>
            </p>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <h1 className="font-zhSerif text-display-2 font-black leading-[1.1] text-ink-50">
              24 年深耕
              <br />
              <span className="text-gold-gradient">只为一片好地板</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-100/90 lg:text-lg">
              XiaoFloor Demo 展示项目（XIAOFLOOR）
              <br />
              以工匠精神，将品质刻入每一片地板的基因。
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ============== 公司简介 ============== */
function Intro() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* 左侧图片 */}
          <ScrollReveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden border border-gold-600/20">
              <img
                src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=85"
                alt="XiaoFloor Demo 展示空间"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent" />
            </div>
            {/* 浮动卡片 */}
            <div className="absolute -bottom-8 -right-4 hidden border border-gold-600/40 bg-ink-900/95 p-6 backdrop-blur lg:block">
              <div className="font-display text-4xl font-bold text-gold-gradient">
                <Counter end={2026} duration={2500} />
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest text-ink-200">
                ESTABLISHED
              </div>
            </div>
          </ScrollReveal>

          {/* 右侧文字 */}
          <div>
            <ScrollReveal>
              <p className="eyebrow mb-5">OUR STORY</p>
              <h2 className="font-zhSerif text-display-3 font-bold text-ink-50">
                您的<span className="text-gold-gradient">首选制造商</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-200">
                <p>
                  XiaoFloor Demo 是一个用于 GitHub Pages 部署演示的地板展示型官网项目，使用示例数据呈现
                  SPC 地板、LVT 地板、强化复合地板、SPC 墙板及 MGO 地板等内容模块。
                </p>
                <p>
                  二十余年来，我们秉承「追求卓越、精益求精」的工匠精神，将江南水乡传承千年的细腻精致与对美的极致追求融入产品之中。如今，我们已构建起涵盖绿色、环保、健康、可持续发展的完整产业链体系，持续为全球客户提供高品质地板产品。
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="mt-8 flex flex-wrap gap-8 border-t border-ink-500/50 pt-8">
                <div>
                  <div className="font-display text-2xl font-bold text-gold-gradient">
                    {company.registeredCapital}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-ink-300">
                    注册资本
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-gold-gradient">30,000㎡</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-ink-300">
                    厂房面积
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-gold-gradient">
                    {company.industry.split("/")[0].trim()}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-ink-300">
                    主营业务
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== 愿景与信念 ============== */
function Vision() {
  return (
    <section className="relative overflow-hidden bg-ink-800 py-24 lg:py-32">
      <div className="absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold-600/5 blur-3xl" />
      <div className="wrap relative">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* 愿景 */}
          <ScrollReveal className="group relative overflow-hidden border border-gold-600/30 bg-ink-900/60 p-10 backdrop-blur-sm transition-colors duration-500 hover:border-gold-600/60 lg:p-14">
            <div className="flex h-14 w-14 items-center justify-center border border-gold-600/50 bg-ink-800 transition-colors duration-500 group-hover:bg-gold-gradient">
              <Target className="h-6 w-6 text-gold-400 transition-colors duration-500 group-hover:text-ink-900" />
            </div>
            <p className="mt-6 text-[11px] uppercase tracking-ultra text-gold-500">OUR VISION</p>
            <h3 className="mt-2 font-zhSerif text-3xl font-bold text-ink-50">我们的愿景</h3>
            <p className="mt-5 text-base leading-relaxed text-ink-200">{company.vision}</p>
          </ScrollReveal>

          {/* 信念 */}
          <ScrollReveal delay={150} className="group relative overflow-hidden border border-gold-600/30 bg-ink-900/60 p-10 backdrop-blur-sm transition-colors duration-500 hover:border-gold-600/60 lg:p-14">
            <div className="flex h-14 w-14 items-center justify-center border border-gold-600/50 bg-ink-800 transition-colors duration-500 group-hover:bg-gold-gradient">
              <Compass className="h-6 w-6 text-gold-400 transition-colors duration-500 group-hover:text-ink-900" />
            </div>
            <p className="mt-6 text-[11px] uppercase tracking-ultra text-gold-500">OUR BELIEF</p>
            <h3 className="mt-2 font-zhSerif text-3xl font-bold text-ink-50">我们的信念</h3>
            <p className="mt-5 text-base leading-relaxed text-ink-200">{company.belief}</p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ============== 发展历程 ============== */
function Milestones() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionTitle
          eyebrow="OUR JOURNEY"
          title={
            <>
              24 年发展<span className="text-gold-gradient">里程碑</span>
            </>
          }
          subtitle="从 2026 到 2026，每一步都印刻着对品质的坚守与对创新的追求。"
        />

        <div className="relative mt-16 lg:mt-20">
          {/* 中线（桌面端） */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold-600/40 to-transparent lg:block" />

          <div className="space-y-12 lg:space-y-20">
            {milestones.map((m, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <ScrollReveal
                  key={m.year}
                  className={cn(
                    "relative grid items-center gap-6 lg:grid-cols-2 lg:gap-16",
                    isLeft ? "" : "lg:[direction:rtl]"
                  )}
                >
                  {/* 节点 */}
                  <div className="absolute left-1/2 top-0 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 lg:block">
                    <span className="block h-full w-full rounded-full border-2 border-gold-500 bg-ink-900" />
                    <span className="absolute inset-0 m-auto h-2 w-2 rounded-full bg-gold-500" />
                  </div>

                  {/* 年份 */}
                  <div className={cn("lg:[direction:ltr]", isLeft ? "lg:text-right" : "")}>
                    <div className="font-display text-5xl font-bold text-gold-gradient lg:text-7xl">
                      {m.year}
                    </div>
                  </div>

                  {/* 内容卡片 */}
                  <div className="lg:[direction:ltr]">
                    <div className="group border border-ink-500/50 bg-ink-900/60 p-6 transition-colors duration-500 hover:border-gold-600/60 lg:p-8">
                      <h3 className="font-zhSerif text-xl font-bold text-ink-50">{m.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-200">{m.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== 企业实力 ============== */
function Strength() {
  const items = [
    { icon: Factory, value: 30, suffix: "000㎡", label: "厂房面积", desc: "现代化生产基地" },
    { icon: Package, value: 80, suffix: "万㎡", label: "月产能", desc: "稳定供应保障" },
    { icon: Users, value: 100, suffix: "+", label: "专业团队", desc: "熟练技工团队" },
    { icon: Globe2, value: 30, suffix: "+", label: "出口国家", desc: "全球市场覆盖" },
  ];

  return (
    <section className="relative overflow-hidden bg-ink-800 py-20">
      <div className="wrap">
        <ScrollReveal className="text-center">
          <p className="eyebrow mb-4 inline-flex">OUR STRENGTH</p>
          <h2 className="font-zhSerif text-display-3 font-bold text-ink-50">企业实力</h2>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-ink-500/40 bg-ink-500/40 lg:grid-cols-4">
          {items.map((it, idx) => {
            const Icon = it.icon;
            return (
              <ScrollReveal
                key={it.label}
                delay={idx * 100}
                className="group bg-ink-900 p-8 text-center transition-colors duration-500 hover:bg-ink-800"
              >
                <Icon className="mx-auto h-8 w-8 text-gold-500" />
                <div className="mt-5 font-display text-4xl font-bold text-gold-gradient">
                  <Counter end={it.value} suffix={it.suffix} duration={2200} />
                </div>
                <div className="mt-2 font-zhSerif text-base font-bold text-ink-50">{it.label}</div>
                <div className="mt-1 text-xs text-ink-300">{it.desc}</div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============== CTA ============== */
function CTA() {
  return (
    <section className="section">
      <div className="wrap">
        <ScrollReveal className="relative overflow-hidden border border-gold-600/30 bg-ink-900/80 p-10 text-center lg:p-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-600/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-gold-600/10 blur-3xl" />

          <div className="relative">
            <h2 className="font-zhSerif text-display-3 font-bold text-ink-50">
              与<span className="text-gold-gradient">XiaoFloor</span>携手
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-200">
              让我们以 24 年制造经验，为您打造理想中的空间质感。
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link to="/products" className="btn-gold-solid">
                <span>浏览产品</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-dark">
                <span>联系我们</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <Hero />
      <Intro />
      <Vision />
      <Milestones />
      <Strength />
      <CTA />
    </>
  );
}
