/**
 * [INPUT]: 依赖 components/layout 的 Header/Footer，依赖 shadcn/ui 的 Card/Badge/Button，依赖 framer-motion 的 motion，依赖 lib/motion 的 variants
 * [OUTPUT]: 对外提供 Changelog 更新日志页面
 * [POS]: pages/ 的更新日志页面，被 react-router 消费
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import {
  Calendar,
  Rocket,
  Sparkles,
  Zap,
  Wrench,
  Bug,
  ArrowRight,
  Filter,
} from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/motion'

// 更新类型图标和样式（使用 CSS 变量）
const changeTypes = {
  new: {
    icon: Sparkles,
    label: '新增',
    className: 'bg-primary/10 text-primary border-primary/20',
  },
  improved: {
    icon: Zap,
    label: '改进',
    className: 'bg-accent/10 text-accent border-accent/20',
  },
  fixed: {
    icon: Bug,
    label: '修复',
    className: 'bg-destructive/10 text-destructive border-destructive/20',
  },
}

// 版本更新数据
const changelogs = [
  {
    version: '2.0.0',
    date: '2025-01-15',
    status: 'latest',
    title: 'Bellybook 胃之书正式发布',
    description: '重大更新：全新的 AI 营养分析和美食护照功能',
    changes: [
      {
        type: 'new',
        items: [
          'AI 智能识别菜品，支持全球 10+ 种菜系',
          '能量球动画效果，让扫描过程更有趣',
          '美食护照系统，收集世界各地的菜系印章',
          '等级成就系统，从美食新手到美食家',
          'AI 营养分析，追踪宏量营养素',
          '精美可视化图表展示营养数据',
        ],
      },
      {
        type: 'improved',
        items: [
          '优化识别准确率至 95% 以上',
          '提升页面加载速度 40%',
          '改进移动端交互体验',
        ],
      },
    ],
  },
  {
    version: '1.5.0',
    date: '2025-01-08',
    title: '设计系统升级',
    description: '引入微拟物设计语言和 Apple Spring 动画系统',
    changes: [
      {
        type: 'new',
        items: [
          '完整的设计系统文档页面',
          '微拟物光影质感组件库',
          'Apple 风格 Spring 动画预设',
          '30+ shadcn/ui 组件集成',
        ],
      },
      {
        type: 'improved',
        items: [
          '统一全站色彩系统和间距规范',
          '优化动画性能，支持 prefers-reduced-motion',
        ],
      },
      {
        type: 'fixed',
        items: [
          '修复卡片 hover 状态下样式不一致问题',
          '修复移动端导航菜单无法关闭的问题',
        ],
      },
    ],
  },
  {
    version: '1.4.0',
    date: '2024-12-28',
    title: '博客系统上线',
    description: '全新的博客页面，分享产品设计与技术洞察',
    changes: [
      {
        type: 'new',
        items: [
          '博客页面，支持分类和搜索',
          '精选文章大卡片展示',
          '邮件订阅功能',
          '6 篇精选文章内容',
        ],
      },
      {
        type: 'improved',
        items: [
          '优化文章阅读体验',
          '添加文章分享功能',
        ],
      },
    ],
  },
  {
    version: '1.3.0',
    date: '2024-12-20',
    title: '用户认证系统',
    description: '完整的用户注册、登录和权限管理',
    changes: [
      {
        type: 'new',
        items: [
          'Supabase Auth 集成',
          '邮箱密码登录',
          'Magic Link 魔法链接登录',
          '用户菜单和个人中心',
        ],
      },
      {
        type: 'improved',
        items: [
          '优化登录流程体验',
          '添加登录状态持久化',
        ],
      },
    ],
  },
  {
    version: '1.2.0',
    date: '2024-12-15',
    title: '技术栈升级',
    description: '升级到 React 19 和 Vite 6',
    changes: [
      {
        type: 'new',
        items: [
          'React 19 并发渲染',
          'Vite 6 构建工具',
          'TailwindCSS 4.0 原生支持',
          'react-router-dom 7.x',
        ],
      },
      {
        type: 'improved',
        items: [
          '构建速度提升 60%',
          'HMR 热更新更快',
        ],
      },
      {
        type: 'fixed',
        items: [
          '修复开发环境热更新失败问题',
          '修复生产环境路由 404 问题',
        ],
      },
    ],
  },
  {
    version: '1.1.0',
    date: '2024-12-10',
    title: '关于页面',
    description: '新增关于页面，展示项目信息',
    changes: [
      {
        type: 'new',
        items: [
          '关于页面',
          '项目介绍',
          '技术栈展示',
          '团队成员',
        ],
      },
    ],
  },
  {
    version: '1.0.0',
    date: '2024-12-01',
    title: '项目初始发布',
    description: 'Bellybook 项目正式启动',
    changes: [
      {
        type: 'new',
        items: [
          '基础页面框架',
          'Header 和 Footer 组件',
          '首页 Hero 区域',
          '设计系统展示页',
          '响应式布局',
        ],
      },
    ],
  },
]

// 过滤选项
const filterOptions = [
  { value: 'all', label: '全部', icon: Filter },
  { value: 'new', label: '新增', icon: Sparkles },
  { value: 'improved', label: '改进', icon: Zap },
  { value: 'fixed', label: '修复', icon: Bug },
]

export function Changelog() {
  const [selectedFilter, setSelectedFilter] = useState('all')

  // 过滤版本
  const filteredLogs = changelogs.filter(log => {
    if (selectedFilter === 'all') return true
    return log.changes.some(change => change.type === selectedFilter)
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-20 md:py-28">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
          </div>

          <div className="container px-4">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="mx-auto max-w-4xl text-center"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-6">
                <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2">
                  <Rocket className="mr-2 h-4 w-4" />
                  持续迭代
                </Badge>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
              >
                更新日志
                <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mt-2">
                  见证每一次进步
                </span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xl text-muted-foreground max-w-2xl mx-auto"
              >
                记录 Bellybook 的每一个版本迭代，分享我们的改进与创新。
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 border-b bg-muted/30 sticky top-16 z-40">
          <div className="container px-4">
            <div className="flex flex-wrap gap-2 justify-center max-w-3xl mx-auto">
              {filterOptions.map((filter) => (
                <Button
                  key={filter.value}
                  variant={selectedFilter === filter.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedFilter(filter.value)}
                  className="gap-2"
                >
                  <filter.icon className="h-4 w-4" />
                  {filter.label}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Changelog Timeline */}
        <section className="py-12 md:py-16">
          <div className="container px-4">
            <div className="max-w-4xl mx-auto">
              {/* Timeline */}
              <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />

                {filteredLogs.map((log, index) => (
                  <motion.div
                    key={log.version}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className={`relative mb-12 md:mb-16 ${
                      index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'
                    }`}
                  >
                    {/* Version Badge (Desktop) */}
                    <div className="hidden md:block absolute left-1/2 top-8 -translate-x-1/2 z-10">
                      <div className={`h-4 w-4 rounded-full border-4 ${
                        log.status === 'latest'
                          ? 'bg-primary border-primary/20'
                          : 'bg-background border-border'
                      }`} />
                    </div>

                    {/* Content */}
                    <div className="md:px-12">
                      {/* Version Header */}
                      <Card className="mb-6 overflow-hidden">
                        <div className={`p-6 ${
                          log.status === 'latest'
                            ? 'bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20'
                            : ''
                        }`}>
                          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                            <div>
                              <div className="flex items-center gap-3 mb-2">
                                <h2 className="text-2xl font-bold">v{log.version}</h2>
                                {log.status === 'latest' && (
                                  <Badge className="bg-primary text-primary-foreground">
                                    最新
                                  </Badge>
                                )}
                              </div>
                              <h3 className="text-lg font-semibold text-primary">
                                {log.title}
                              </h3>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              {log.date}
                            </div>
                          </div>
                          <p className="text-muted-foreground">
                            {log.description}
                          </p>
                        </div>
                      </Card>

                      {/* Changes */}
                      {log.changes.map((changeGroup, groupIndex) => {
                        const TypeIcon = changeTypes[changeGroup.type].icon
                        const typeClassName = changeTypes[changeGroup.type].className
                        const typeLabel = changeTypes[changeGroup.type].label

                        return (
                          <Card key={groupIndex} className="mb-4 ml-4 md:ml-8 border-l-4 border-l-transparent hover:border-l-primary transition-colors">
                            <div className="p-5">
                              {/* Change Type Header */}
                              <div className="flex items-center gap-2 mb-4">
                                <Badge className={typeClassName}>
                                  <TypeIcon className="mr-1 h-3 w-3" />
                                  {typeLabel}
                                </Badge>
                                <span className="text-sm text-muted-foreground">
                                  {changeGroup.items.length} 项
                                </span>
                              </div>

                              {/* Change Items */}
                              <ul className="space-y-3">
                                {changeGroup.items.map((item, itemIndex) => (
                                  <li
                                    key={itemIndex}
                                    className="flex items-start gap-3 text-foreground"
                                  >
                                    <div className={`h-1.5 w-1.5 rounded-full mt-2 shrink-0 ${
                                      changeGroup.type === 'new'
                                        ? 'bg-primary'
                                        : changeGroup.type === 'improved'
                                        ? 'bg-accent'
                                        : 'bg-destructive'
                                    }`} />
                                    <span className="flex-1">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </Card>
                        )
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Empty State */}
              {filteredLogs.length === 0 && (
                <div className="text-center py-16">
                  <Filter className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    没有找到匹配的更新记录
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto text-center"
            >
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-primary/60 text-primary-foreground mb-6">
                <Rocket className="h-8 w-8" />
              </div>

              <h2 className="text-3xl font-bold mb-4">加入我们的旅程</h2>
              <p className="text-muted-foreground mb-8">
                持续更新，不断进步。关注我们获取最新动态。
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button className="group">
                  开始使用
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button variant="outline">
                  订阅更新
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
