import { useState, type FormEvent } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  QrCode,
  Factory,
  Globe2,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionTitle from "@/components/SectionTitle";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";

/* ============== Hero ============== */
function Hero() {
  return (
    <section className="relative flex min-h-[50vh] items-center overflow-hidden pt-32 pb-20">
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
              <span>CONTACT US</span>
            </p>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <h1 className="font-zhSerif text-display-2 font-black leading-[1.1] text-ink-50">
              让我们
              <br />
              <span className="text-gold-gradient">开始一段对话</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-100/90 lg:text-lg">
              无论您是经销商、工程承包商还是个人装修业主，
              <br />
              我们都将以专业服务回应您的每一次咨询。
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ============== 联系方式卡片 ============== */
function ContactCards() {
  const cards = [
    {
      icon: Phone,
      label: "电话咨询",
      value: company.phone,
      href: `tel:${company.phone}`,
      sub: "工作日 8:30 - 17:30",
      en: "PHONE",
    },
    {
      icon: Mail,
      label: "邮箱咨询",
      value: company.email,
      href: `mailto:${company.email}`,
      sub: "24 小时内回复",
      en: "EMAIL",
    },
    {
      icon: MapPin,
      label: "公司地址",
      value: company.address,
      href: "#map",
      sub: "欢迎莅临参观",
      en: "ADDRESS",
    },
  ];

  return (
    <section className="section">
      <div className="wrap">
        <SectionTitle
          eyebrow="GET IN TOUCH"
          title={
            <>
              三种方式，<span className="text-gold-gradient">任您选择</span>
            </>
          }
          subtitle="无论哪种方式，我们都在这里等您。"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map((c, idx) => {
            const Icon = c.icon;
            return (
              <ScrollReveal
                key={c.label}
                delay={idx * 120}
                className="group relative border border-ink-500/50 bg-ink-900/60 p-8 transition-all duration-500 hover:border-gold-600/60 hover:bg-ink-900"
              >
                <div className="flex h-14 w-14 items-center justify-center border border-gold-600/40 bg-ink-800 transition-colors duration-500 group-hover:bg-gold-gradient">
                  <Icon className="h-6 w-6 text-gold-400 transition-colors duration-500 group-hover:text-ink-900" />
                </div>
                <p className="mt-6 text-[10px] uppercase tracking-ultra text-gold-600">{c.en}</p>
                <h3 className="mt-1 font-zhSerif text-xl font-bold text-ink-50">{c.label}</h3>
                <a
                  href={c.href}
                  className="mt-3 block font-medium text-ink-100 transition-colors hover:text-gold-300"
                >
                  {c.value}
                </a>
                <p className="mt-2 text-xs text-ink-300">{c.sub}</p>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============== 询盘表单 + 微信二维码 ============== */
function FormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: "家庭装修",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "请输入您的姓名";
    if (!form.phone.trim()) e.phone = "请输入手机号码";
    else if (!/^1[3-9]\d{9}$/.test(form.phone.trim()))
      e.phone = "请输入正确的 11 位手机号";
    if (!form.message.trim()) e.message = "请简单描述您的需求";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    // 兜底方案：mailto 提交
    const subject = encodeURIComponent(`【官网询盘】${form.type} - ${form.name}`);
    const body = encodeURIComponent(
      `姓名：${form.name}\n手机：${form.phone}\n需求类型：${form.type}\n\n需求描述：\n${form.message}`
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const inputClass = (field: string) =>
    cn(
      "peer w-full border-b border-ink-500/60 bg-transparent px-0 py-3 text-ink-50 placeholder-transparent transition-colors focus:border-gold-500 focus:outline-none",
      errors[field] && "border-red-500/60 focus:border-red-500"
    );

  const labelClass =
    "pointer-events-none absolute left-0 top-3 text-sm text-ink-300 transition-all duration-300 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-gold-500 peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:text-xs";

  return (
    <section className="relative bg-ink-800 py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* 左侧 - 表单 */}
          <div className="lg:col-span-7">
            <ScrollReveal>
              <p className="eyebrow mb-5">INQUIRY FORM</p>
              <h2 className="font-zhSerif text-display-3 font-bold text-ink-50">
                提交您的<span className="text-gold-gradient">询盘</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-200">
                填写下方表单，我们的专业顾问将在 24 小时内主动与您联系。
              </p>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              {submitted ? (
                <div className="mt-10 border border-gold-600/40 bg-ink-900/80 p-10 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-gold-500" />
                  <h3 className="mt-4 font-zhSerif text-2xl font-bold text-ink-50">
                    提交成功
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-200">
                    感谢您的咨询，我们将尽快与您联系。
                    <br />
                    如需紧急沟通，请直接拨打{" "}
                    <a
                      href={`tel:${company.phone}`}
                      className="text-gold-400 underline underline-offset-4"
                    >
                      {company.phone}
                    </a>
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", phone: "", type: "家庭装修", message: "" });
                    }}
                    className="mt-6 btn-dark !py-2.5"
                  >
                    <span>再次提交</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="mt-10 space-y-8" noValidate>
                  {/* 姓名 */}
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      placeholder="姓名"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass("name")}
                    />
                    <label htmlFor="name" className={labelClass}>
                      姓名 *
                    </label>
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>

                  {/* 手机 */}
                  <div className="relative">
                    <input
                      type="tel"
                      id="phone"
                      placeholder="手机"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputClass("phone")}
                    />
                    <label htmlFor="phone" className={labelClass}>
                      手机号码 *
                    </label>
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
                    )}
                  </div>

                  {/* 需求类型 */}
                  <div>
                    <label className="mb-3 block text-xs uppercase tracking-widest text-gold-600">
                      需求类型
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {["家庭装修", "工程项目", "经销商合作", "其他咨询"].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setForm({ ...form, type: t })}
                          className={cn(
                            "border px-4 py-2 text-sm transition-all duration-300",
                            form.type === t
                              ? "border-gold-500 bg-gold-gradient text-ink-900"
                              : "border-ink-500/50 text-ink-100 hover:border-gold-600/60"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 留言 */}
                  <div className="relative">
                    <textarea
                      id="message"
                      placeholder="留言"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={cn(
                        inputClass("message"),
                        "resize-none border border-ink-500/60 px-3 focus:border-gold-500"
                      )}
                    />
                    <label
                      htmlFor="message"
                      className="pointer-events-none absolute left-3 top-3 text-sm text-ink-300 transition-all duration-300 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-gold-500 peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:text-xs"
                    >
                      请描述您的需求 *
                    </label>
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                    )}
                  </div>

                  <button type="submit" className="btn-gold-solid w-full sm:w-auto">
                    <Send className="h-4 w-4" />
                    <span>提交咨询</span>
                  </button>

                  <p className="text-xs text-ink-300">
                    * 提交后将通过邮件客户端发送至 {company.email}，我们会在 24 小时内回复。
                  </p>
                </form>
              )}
            </ScrollReveal>
          </div>

          {/* 右侧 - 微信二维码 + 信息 */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={200}>
              <div className="border border-gold-600/30 bg-ink-900/60 p-8 backdrop-blur-sm lg:p-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center border border-gold-600/40 bg-ink-800">
                    <QrCode className="h-5 w-5 text-gold-500" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-ultra text-gold-600">WECHAT</p>
                    <h3 className="font-zhSerif text-xl font-bold text-ink-50">微信咨询</h3>
                  </div>
                </div>

                {/* 二维码占位 */}
                <div className="mt-6 flex aspect-square items-center justify-center border border-gold-600/30 bg-ink-50 p-8">
                  <div className="flex flex-col items-center gap-3 text-ink-900">
                    <QrCode className="h-32 w-32" strokeWidth={1} />
                    <p className="text-xs font-medium">扫码添加客服微信</p>
                  </div>
                </div>

                <p className="mt-4 text-center text-xs text-ink-300">
                  扫描上方二维码，查看 XiaoFloor Demo 联系入口
                </p>

                <div className="mt-8 space-y-4 border-t border-ink-500/40 pt-6 text-sm">
                  <div className="flex items-start gap-3 text-ink-100">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                    <div>
                      <div className="text-xs uppercase tracking-widest text-ink-300">服务时间</div>
                      <div className="mt-1">周一至周六 8:30 - 17:30</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-ink-100">
                    <Factory className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                    <div>
                      <div className="text-xs uppercase tracking-widest text-ink-300">公司主体</div>
                      <div className="mt-1">{company.name}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-ink-100">
                    <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                    <div>
                      <div className="text-xs uppercase tracking-widest text-ink-300">官方网站</div>
                      <div className="mt-1">
                        <a
                          href={`https://${company.website}`}
                          className="text-gold-400 underline-offset-4 hover:underline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {company.website}
                        </a>
                      </div>
                    </div>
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

/* ============== 地图位置 ============== */
function MapSection() {
  return (
    <section id="map" className="relative h-[480px] overflow-hidden border-t border-gold-600/15">
      {/* 地图占位 - 使用一张工厂/地图相关图片 */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=2400&q=85')",
        }}
      />
      <div className="absolute inset-0 bg-ink-900/75" />

      <div className="relative flex h-full items-center">
        <div className="wrap">
          <ScrollReveal className="max-w-xl">
            <p className="eyebrow mb-4">
              <span>FIND US</span>
            </p>
            <h2 className="font-zhSerif text-display-3 font-bold text-ink-50">
              欢迎查看<span className="text-gold-gradient">XiaoFloor</span>
            </h2>
            <div className="mt-6 space-y-3 text-base text-ink-100">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" />
                <span>{company.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-gold-500" />
                <a href={`tel:${company.phone}`} className="hover:text-gold-300">
                  {company.phone}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-gold-500" />
                <a href={`mailto:${company.email}`} className="hover:text-gold-300">
                  {company.email}
                </a>
              </p>
            </div>

            <a
              href={`https://uri.amap.com/marker?position=120.0,31.7&name=${encodeURIComponent(
                company.name
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 border border-gold-600/50 px-6 py-3 text-xs uppercase tracking-widest text-gold-300 transition-colors hover:bg-gold-gradient hover:text-ink-900"
            >
              <MapPin className="h-4 w-4" />
              <span>高德地图导航</span>
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <>
      <Hero />
      <ContactCards />
      <FormSection />
      <MapSection />
    </>
  );
}
