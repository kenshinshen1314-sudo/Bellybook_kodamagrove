L2 模块地图

# src/pages/
> L2 | 父级: src/CLAUDE.md

成员清单
Home.jsx                          - 首页，Header + Hero + 特性卡片 + Footer
About.jsx                         - 关于页
DesignSystem.jsx                  - 设计系统展示页，含微拟物设计区块
LandingPage.jsx                   - Bellybook 落地页，组合所有 Section 组件
TestPage.jsx                      - 测试页

法则: 成员完整·一行一文件·父级链接·技术词前置
**一切设计来自设计系统**：使用 layout/landing 组件和 CSS 变量颜色
**微拟物光影质感**：渐变背景 + 立体阴影 + 微交互，禁止 backdrop-blur/0 0 Npx 发光/硬编码颜色
**Apple Spring 动效系统**：页面过渡（pageTransition）+ 进场动画（fadeInUp）
[PROTOCOL]: 变更时更新此头部，然后检查 src/CLAUDE.md
