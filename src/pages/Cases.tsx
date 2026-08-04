import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Maximize2, X } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionTitle from "@/components/SectionTitle";
import { cases, caseCategories, type CaseItem } from "@/data/cases";
import { cn } from "@/lib/utils";

/* ============== Hero ============== */
function Hero() {
  return (
    <section className="relative flex min-h-[55vh] items-center overflow-hidden pt-32 pb-20">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=2400&q=85')",
        }}
      />
      <div className="absolute inset-0 bg-ink-900/85" />
      <div className="noise-overlay absolute inset-0" />

      <div className="wrap relative">
        <div className="max-w-3xl">
          <ScrollReveal>
            <p className="eyebrow mb-5">
              <span>PROJECT CASES</span>
            </p>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <h1 className="font-zhSerif text-display-2 font-black leading-[1.1] text-ink-50">
              工程案例
              <br />
              <span className="text-gold-gradient">真实呈现，品质见证</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-100/90 lg:text-lg">
              从现代极简到经典复古，从家庭空间到商业项目，
              <br />
              每一个案例都是 demo 页面结构和视觉效果的展示。
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ============== 案例网格 ============== */
function CasesGrid() {
  const [active, setActive] = useState("all");
  const [selected, setSelected] = useState<CaseItem | null>(null);

  const filtered =
    active === "all" ? cases : cases.filter((c) => c.category === active);

  return (
    <section className="section">
      <div className="wrap">
        <SectionTitle
          eyebrow="FILTER BY STYLE"
          title={
            <>
              按风格<span className="text-gold-gradient">筛选案例</span>
            </>
          }
          subtitle="9 种主流风格，总有一款能触动您对家的想象。"
        />

        {/* 风格筛选 */}
        <ScrollReveal className="mt-12">
          <div className="flex flex-wrap justify-center gap-3">
            {caseCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActive(c.id)}
                className={cn(
                  "group flex items-baseline gap-2 border px-5 py-2.5 text-xs uppercase tracking-widest transition-all duration-300",
                  c.id === active
                    ? "border-gold-500 bg-gold-gradient text-ink-900"
                    : "border-ink-500/50 text-ink-100 hover:border-gold-600/60 hover:text-gold-300"
                )}
              >
                <span className="font-zh">{c.name}</span>
                <span className="text-[10px] opacity-70">{c.nameEn}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* 案例网格 - Masonry 风格 */}
        <div
          key={active}
          className="mt-14 columns-1 gap-5 md:columns-2 lg:columns-3 [&>*]:mb-5"
        >
          {filtered.map((c, idx) => (
            <ScrollReveal
              key={c.id}
              delay={idx * 60}
              as="article"
              className="group relative block w-full overflow-hidden border border-ink-500/50 break-inside-avoid card-hover"
            >
              <button
                type="button"
                onClick={() => setSelected(c)}
                className="block w-full text-left"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/95 via-ink-900/20 to-transparent" />

                  {/* hover 放大图标 */}
                  <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-gold-600/40 bg-ink-900/70 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4 text-gold-400" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[10px] uppercase tracking-ultra text-gold-500">
                      {c.styleEn}
                    </p>
                    <h3 className="mt-2 font-zhSerif text-xl font-bold text-ink-50">
                      {c.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-100/80">
                      {c.desc}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-ink-200">
                      {c.area && (
                        <span className="border border-gold-600/30 px-2 py-0.5 text-gold-300">
                          {c.area}
                        </span>
                      )}
                      {c.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {c.location}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 py-16 text-center text-ink-300">
            <p>暂无该风格案例</p>
          </div>
        )}
      </div>

      {/* 详情 Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/95 p-4 backdrop-blur-md lg:p-8"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-gold-600/30 bg-ink-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-gold-600/40 bg-ink-900/80 text-gold-400 backdrop-blur-sm transition-colors hover:bg-gold-gradient hover:text-ink-900"
              aria-label="关闭"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative">
              <img
                src={selected.image}
                alt={selected.title}
                className="max-h-[60vh] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-transparent" />
            </div>

            <div className="p-8 lg:p-12">
              <p className="text-[10px] uppercase tracking-ultra text-gold-500">
                {selected.styleEn}
              </p>
              <h3 className="mt-2 font-zhSerif text-3xl font-bold text-ink-50">
                {selected.title}
              </h3>
              <p className="mt-5 text-base leading-relaxed text-ink-200">{selected.desc}</p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-ink-500/40 pt-8 sm:grid-cols-3">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-ink-300">风格</div>
                  <div className="mt-2 font-zhSerif text-base text-gold-300">{selected.style}</div>
                </div>
                {selected.area && (
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-ink-300">面积</div>
                    <div className="mt-2 font-zhSerif text-base text-gold-300">{selected.area}</div>
                  </div>
                )}
                {selected.location && (
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-ink-300">地点</div>
                    <div className="mt-2 font-zhSerif text-base text-gold-300">
                      {selected.location}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8">
                <Link to="/contact" className="btn-gold-solid">
                  <span>咨询同类方案</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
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
            想要<span className="text-gold-gradient">同款效果</span>？
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-200">
            告诉我们您喜欢的风格，我们为您的空间量身定制地板方案。
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-gold-solid">
              <span>免费咨询</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/products" className="btn-dark">
              <span>浏览产品</span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default function Cases() {
  return (
    <>
      <Hero />
      <CasesGrid />
      <CTA />
    </>
  );
}
