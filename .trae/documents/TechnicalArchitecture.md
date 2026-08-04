# 常州市华人机房装饰材料有限公司官网 技术架构

## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层 Frontend"
        A["React 18 + TypeScript"]
        B["React Router DOM 路由"]
        C["Tailwind CSS 样式"]
        D["Zustand 状态管理"]
    end
    subgraph "资源层 Assets"
        E["图片资源"]
        F["字体资源"]
        G["Lucide 图标"]
    end
    subgraph "构建层 Build"
        H["Vite 构建工具"]
    end
    subgraph "部署层 Deployment"
        I["静态文件服务器"]
        J["CDN 加速"]
    end
    A --> H
    B --> H
    C --> H
    H --> I
    I --> J
    A --> E
    A --> F
    A --> G
```

## 2. 技术选型说明

### 2.1 前端技术栈
- **框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS 3
- **路由**：React Router DOM 6
- **状态管理**：Zustand（用于全局状态如导航、表单等）
- **图标**：lucide-react
- **字体**：Google Fonts（Playfair Display、Cormorant Garamond、Montserrat）+ 思源黑体 CDN

### 2.2 选型理由
- **组件化**：React 组件化利于复用（导航、页脚、卡片等）
- **类型安全**：TypeScript 减少运行时错误
- **开发效率**：Vite 热更新 + Tailwind 原子化 CSS
- **现代生态**：成熟生态、社区资源丰富

### 2.3 后端
- 无后端（询盘表单使用前端验证 + mailto 链接兜底，可后续接入后端 API）

### 2.4 数据库
- 无数据库

## 3. 项目结构

```
常州华人机房装饰材料/
├── src/
│   ├── components/          # 通用组件
│   │   ├── Navbar.tsx       # 顶部导航
│   │   ├── Footer.tsx       # 页脚
│   │   ├── Layout.tsx       # 页面布局
│   │   ├── ScrollReveal.tsx # 滚动渐入
│   │   ├── Counter.tsx      # 数字计数器
│   │   └── ProductCard.tsx  # 产品卡片
│   ├── pages/               # 页面组件
│   │   ├── Home.tsx         # 首页
│   │   ├── About.tsx        # 关于我们
│   │   ├── Products.tsx     # 产品中心
│   │   ├── Cases.tsx        # 工程案例
│   │   └── Contact.tsx      # 联系我们
│   ├── data/                # 静态数据
│   │   ├── products.ts      # 产品数据
│   │   ├── cases.ts         # 案例数据
│   │   └── company.ts       # 公司信息
│   ├── hooks/               # 自定义 Hooks
│   ├── App.tsx              # 根组件 + 路由
│   ├── main.tsx             # 应用入口
│   └── index.css            # 全局样式 + Tailwind
├── public/                  # 静态资源
│   └── images/              # 图片
├── index.html               # HTML 入口
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 4. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 首页 |
| `/about` | 关于我们 |
| `/products` | 产品中心 |
| `/cases` | 工程案例 |
| `/contact` | 联系我们 |

## 5. 关键交互实现

### 5.1 顶部导航
- 滚动隐藏/显示
- 移动端汉堡菜单
- 当前页面高亮（NavLink）

### 5.2 首页 Hero
- 全屏背景图 + 渐变遮罩
- 标题文字逐行渐入动画
- 滚动指示器

### 5.3 核心数据计数动画
- IntersectionObserver 监听元素进入视口
- 数字从 0 滚动到目标值

### 5.4 产品场景切换
- 5 个场景标签页切换
- 切换时产品卡片淡入动画

### 5.5 工程案例筛选
- 9 个风格筛选按钮
- 网格瀑布流布局
- 筛选时显示/隐藏对应卡片

### 5.6 询盘表单
- 受控组件
- 实时验证（手机号、必填项）
- 提交后显示成功提示
- mailto 兜底方案

### 5.7 滚动渐入动画
- IntersectionObserver 监听
- 各元素 stagger 延迟动画

## 6. 性能优化

- 图片懒加载（loading="lazy"）
- 字体使用 display=swap
- 路由懒加载（按需）
- 减少重排重绘

## 7. SEO 优化

- 语义化 HTML 标签
- 每页独立 title、meta description
- Open Graph 标签
- 部署时使用 react-snap 预渲染（可选）

## 8. 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- 移动端 iOS Safari 14+、Chrome Android 90+

## 9. 部署方案

- `npm run build` 生成 dist 静态文件
- 部署至任意静态服务器或 CDN
- 可选托管：Vercel、Netlify、阿里云 OSS、腾讯云 COS
- 绑定域名 www.hrfloor.cn
