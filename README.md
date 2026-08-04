# xiaofloor

XiaoFloor Demo 是一个地板展示型官网演示项目，用于验证 React + Vite + Tailwind CSS 静态站点在 GitHub Pages 上的部署流程。

- 线上访问：https://xiaoshen666.github.io/xiaofloor/
- 项目性质：公开 demo，仅使用示例品牌、示例地址和示例联系方式
- 技术栈：React 18、TypeScript、Vite 6、Tailwind CSS、React Router
- 部署方式：GitHub Pages，仓库子路径 `/xiaofloor/`

## 功能页面

- 首页：品牌展示、场景入口、优势、案例和评价模块
- 关于我们：项目介绍、里程碑、展示数据
- 产品中心：产品分类、场景推荐和产品对比
- 工程案例：案例筛选和详情弹窗
- 联系我们：示例联系方式、询盘表单和地图展示

## 本地运行

```bash
npm install
npm run dev
```

## 构建验证

```bash
npm run check
npm run build
```

## GitHub Pages 部署

项目已配置 `vite.config.ts`：

```ts
base: '/xiaofloor/'
```

构建产物可发布到 `gh-pages` 分支：

```bash
npm run deploy
```

也可以手动构建后将 `dist` 内容推送到 `gh-pages` 分支。公开访问地址通常为：

```text
https://xiaoshen666.github.io/xiaofloor/
```

## 说明

本仓库仅用于静态站点 demo 和 GitHub Pages 部署演示，不包含真实公司主体、真实联系方式或商业授权信息。
