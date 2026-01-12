L2 模块地图

# src/components/
> L2 | 父级: src/CLAUDE.md

成员清单
ui/                               - shadcn/ui 组件库（33 个 Radix UI + Tailwind 原子组件）
layout/                           - 布局组件（Header 导航栏 + Hero 首屏 + Footer 页脚）
landing/                          - Bellybook 落地页 Section 组件（10 个业务区块）
auth/                             - 认证组件（LoginModal 模态框 + UserMenu 用户菜单）

法则: 成员完整·一行一文件·父级链接·技术词前置
**一切设计来自设计系统**：颜色使用 CSS 变量，组件优先使用 shadcn/ui
**微拟物光影质感**：渐变背景 + 立体阴影 + 微交互，禁止 backdrop-blur/0 0 Npx 发光/硬编码颜色
[PROTOCOL]: 变更时更新此头部，然后检查 src/CLAUDE.md
