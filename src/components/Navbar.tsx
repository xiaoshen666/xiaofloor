import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { company } from "@/data/company";

const navItems = [
  { to: "/", label: "首页", labelEn: "HOME" },
  { to: "/about", label: "关于我们", labelEn: "ABOUT" },
  { to: "/products", label: "产品中心", labelEn: "PRODUCTS" },
  { to: "/cases", label: "工程案例", labelEn: "CASES" },
  { to: "/contact", label: "联系我们", labelEn: "CONTACT" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 路由切换时关闭移动端菜单
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // 移动端菜单开启时锁定 body 滚动
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-ink-900/85 backdrop-blur-md border-b border-gold-600/15 py-3"
            : "bg-transparent py-5"
        )}
      >
        <nav className="wrap flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center border border-gold-600/60 bg-ink-900/60 backdrop-blur-sm transition-all duration-500 group-hover:border-gold-500 group-hover:bg-ink-800">
              <span className="font-display text-xl font-bold text-gold-gradient">X</span>
            </div>
            <div className="leading-none">
              <div className="font-zhSerif text-lg font-bold tracking-wider text-ink-50">
                XiaoFloor Demo
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-ultra text-gold-600">
                XIAOFLOOR · SINCE 2026
              </div>
            </div>
          </Link>

          {/* 桌面端导航 */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "group relative px-5 py-2 text-sm font-medium tracking-wider transition-colors duration-300",
                      isActive ? "text-gold-400" : "text-ink-100 hover:text-gold-300"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="font-zh">{item.label}</span>
                      <span
                        className={cn(
                          "absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-gold-500 transition-all duration-500",
                          isActive ? "w-6" : "w-0 group-hover:w-6"
                        )}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* CTA 按钮 */}
          <div className="hidden lg:block">
            <a href={`tel:${company.phone}`} className="btn-gold-solid !px-6 !py-2.5 !text-xs">
              <Phone className="h-3.5 w-3.5" />
              <span>立即咨询</span>
            </a>
          </div>

          {/* 移动端菜单按钮 */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center border border-gold-600/40 text-gold-400 transition-colors hover:border-gold-500 lg:hidden"
            aria-label="菜单"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* 移动端全屏菜单 */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-ink-900/95 backdrop-blur-xl transition-all duration-500 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="mt-24 flex-1 overflow-y-auto px-8">
          <ul className="flex flex-col gap-2">
            {navItems.map((item, idx) => (
              <li
                key={item.to}
                style={{ transitionDelay: `${open ? 100 + idx * 60 : 0}ms` }}
                className={cn(
                  "border-b border-ink-500/40 transition-all duration-500",
                  open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                )}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "flex items-baseline justify-between py-5 transition-colors",
                      isActive ? "text-gold-400" : "text-ink-50"
                    )
                  }
                >
                  <span className="font-zhSerif text-2xl font-bold">{item.label}</span>
                  <span className="text-[10px] uppercase tracking-ultra text-gold-600/70">
                    {item.labelEn}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <a href={`tel:${company.phone}`} className="btn-gold-solid w-full">
              <Phone className="h-4 w-4" />
              <span>{company.phone}</span>
            </a>
          </div>

          <div className="mt-8 text-center text-xs leading-relaxed text-ink-200">
            <p className="font-zhSerif text-base text-gold-300">{company.brand}</p>
            <p className="mt-1">{company.name}</p>
            <p className="mt-3 text-ink-300">{company.address}</p>
            <p className="mt-1 text-gold-600">{company.email}</p>
          </div>
        </div>
      </div>
    </>
  );
}
