L2 模块地图

# src/components/ui/
> L2 | 父级: src/components/CLAUDE.md

成员清单
accordion.jsx                      - 可折叠手风琴，Radix UI 驱动
alert.jsx                         - 警告提示，3 种变体（default/destructive）
avatar.jsx                        - 头像组件，支持图片/fallback
badge.jsx                         - 徽章标签，4 种变体（default/secondary/destructive/outline）
button.jsx                        - 按钮，8 种变体 + 渐变背景 + 立体阴影 + 微交互
card.jsx                          - 卡片，3 种变体（凸起/内凹/default），hover:scale-[1.01]
checkbox.jsx                      - 复选框，Radix UI 驱动
collapsible.jsx                   - 可折叠容器
command.jsx                       - 命令面板（Cmd+K 调用）
dialog.jsx                        - 模态对话框
dropdown-menu.jsx                 - 下拉菜单
form.jsx                          - 表单组件，FormProvider + useFieldContext
hover-card.jsx                    - 悬浮卡片
index.js                          - 组件导出索引
input.jsx                         - 输入框，内凹效果，focus 时阴影增强
label.jsx                         - 表单标签
navigation-menu.jsx               - 导航菜单
popover.jsx                       - 弹出层
progress.jsx                      - 进度条，内凹轨道 + 渐变进度条
radio-group.jsx                   - 单选组
scroll-area.jsx                   - 滚动区域
select.jsx                        - 下拉选择
separator.jsx                     - 分割线
sheet.jsx                         - 侧边抽屉
skeleton.jsx                      - 骨架屏
sonner.jsx                        - Toast 通知
switch.jsx                        - 开关，渐变轨道 + 立体滑块
table.jsx                         - 表格
tabs.jsx                          - 标签页
textarea.jsx                      - 多行文本框
tooltip.jsx                       - 工具提示

法则: 成员完整·一行一文件·父级链接·技术词前置
**一切设计来自设计系统**：shadcn/ui 原子组件，微拟物光影质感升级（渐变 + 立体阴影 + 微交互）
**禁止 backdrop-blur/0 0 Npx 发光/硬编码颜色**
[PROTOCOL]: 变更时更新此头部，然后检查 src/components/CLAUDE.md
