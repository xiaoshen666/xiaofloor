import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowUp } from "lucide-react";
import { company } from "@/data/company";

const quickLinks = [
  { to: "/", label: "首页" },
  { to: "/about", label: "关于我们" },
  { to: "/products", label: "产品中心" },
  { to: "/cases", label: "工程案例" },
  { to: "/contact", label: "联系我们" },
];

const productLinks = [
  { to: "/products#spc", label: "SPC 石晶地板" },
  { to: "/products#lvt", label: "LVT 弹性地板" },
  { to: "/products#laminate", label: "强化复合地板" },
  { to: "/products#wall", label: "SPC 石晶墙板" },
  { to: "/products#mgo", label: "MGO 镁质地板" },
];

export default function Footer() {
  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-gold-600/15 bg-ink-900 pt-20">
      {/* 顶部金色装饰线 */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-600/60 to-transparent" />

      <div className="wrap pb-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* 品牌区 */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center border border-gold-600/60">
                <span className="font-display text-2xl font-bold text-gold-gradient">X</span>
              </div>
              <div>
                <div className="font-zhSerif text-xl font-bold tracking-wider text-ink-50">
                  XiaoFloor Demo
                </div>
                <div className="text-[10px] uppercase tracking-ultra text-gold-600">
                  XIAOFLOOR · SINCE 2026
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-ink-200">
              {company.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["CE", "ISO9001", "FloorScore", "BV"].map((c) => (
                <span
                  key={c}
                  className="border border-gold-600/30 px-3 py-1 text-[10px] uppercase tracking-widest text-gold-300"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* 快捷链接 */}
          <div className="lg:col-span-2">
            <h4 className="eyebrow mb-6">NAVIGATION</h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group flex items-center gap-2 text-sm text-ink-200 transition-colors hover:text-gold-300"
                  >
                    <span className="h-px w-0 bg-gold-600 transition-all duration-300 group-hover:w-4" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 产品链接 */}
          <div className="lg:col-span-3">
            <h4 className="eyebrow mb-6">PRODUCTS</h4>
            <ul className="space-y-3">
              {productLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group flex items-center gap-2 text-sm text-ink-200 transition-colors hover:text-gold-300"
                  >
                    <span className="h-px w-0 bg-gold-600 transition-all duration-300 group-hover:w-4" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 联系方式 */}
          <div className="lg:col-span-3">
            <h4 className="eyebrow mb-6">CONTACT</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-ink-100">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <span>{company.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${company.phone}`}
                  className="flex items-center gap-3 text-ink-100 transition-colors hover:text-gold-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-500" />
                  <span className="font-medium">{company.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-3 text-ink-100 transition-colors hover:text-gold-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-500" />
                  <span>{company.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 底部版权 */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-ink-500/40 pt-8 lg:flex-row">
          <p className="text-xs leading-relaxed text-ink-300">
            © {new Date().getFullYear()} {company.name} · All Rights Reserved ·{" "}
            <span>{company.icp}</span>
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="group flex items-center gap-2 text-xs uppercase tracking-widest text-ink-200 transition-colors hover:text-gold-300"
          >
            <span>返回顶部</span>
            <span className="flex h-9 w-9 items-center justify-center border border-gold-600/40 transition-colors group-hover:border-gold-500">
              <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
