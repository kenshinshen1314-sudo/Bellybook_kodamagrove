L2 模块地图

# src/components/landing/
> L2 | 父级: src/components/CLAUDE.md

成员清单
Hero.jsx                          - 首屏英雄区，Badge + 标题 + CTA + 社交证明头像（渐变 + 立体阴影 + hover:scale）
LogoBar.jsx                       - 信任背书条，展示平台 Logo
ProblemSection.jsx                - 痛点展示，3 个痛点卡片，图标徽章（渐变 + 立体阴影）
FeaturesSection.jsx               - 功能展示，6 个功能卡片，图标渐变（CSS 变量）
HowItWorks.jsx                    - 步骤说明，3 个步骤，数字徽章 + 图标（渐变 + 立体阴影 + hover:scale）
Testimonials.jsx                  - 用户评价，3 条评价，星星图标（CSS 变量颜色）
Pricing.jsx                       - 定价方案，3 个方案，Check 图标（渐变圆形 + 立体阴影 + hover:scale）
FAQ.jsx                           - 常见问题，Accordion 组件，6 个问题
FinalCTA.jsx                      - 最终 CTA，三段式渐变背景 + 双按钮

法则: 成员完整·一行一文件·父级链接·技术词前置
**一切设计来自设计系统**：使用 shadcn/ui 组件（button/card/badge/accordion）和 CSS 变量颜色
**微拟物光影质感**：渐变背景 + 立体阴影 + 微交互，禁止 backdrop-blur/0 0 Npx 发光/硬编码颜色
**Apple Spring 动效系统**：进场动画（fadeInUp/staggerContainer）+ 交互反馈（hoverLift）
[PROTOCOL]: 变更时更新此头部，然后检查 src/components/CLAUDE.md
