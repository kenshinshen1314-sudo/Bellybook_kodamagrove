/**
 * [INPUT]: 依赖 components/layout 的 Header/Footer，依赖 shadcn/ui 的 Card/Badge，依赖 framer-motion 的 motion，依赖 lib/motion 的 variants
 * [OUTPUT]: 对外提供 Articles 文章页面
 * [POS]: pages/ 的文章页面，被 react-router 消费
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { motion } from 'framer-motion'
import { Search, FileText, Clock, ArrowRight, BookOpen, Code, Palette, Lightbulb } from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/motion'

// 文章分类
const categories = [
  { name: '全部', icon: BookOpen, count: 16 },
  { name: '开发指南', icon: Code, count: 6 },
  { name: '设计规范', icon: Palette, count: 5 },
  { name: '最佳实践', icon: Lightbulb, count: 5 },
]

// 文章数据
const articles = [
  {
    id: 1,
    title: '快速开始：5 分钟搭建 Bellybook 项目',
    excerpt: '从零开始，快速搭建一个基于 React 19 + Vite 6 + TailwindCSS 4 的现代化项目。',
    category: '开发指南',
    readTime: '5 分钟',
    date: '2025-01-15',
    icon: Code,
  },
  {
    id: 2,
    title: '设计系统基础：色彩与排版',
    excerpt: '深入理解 Bellybook 设计系统的核心原则，掌握色彩变量和排版规范的使用方法。',
    category: '设计规范',
    readTime: '8 分钟',
    date: '2025-01-12',
    icon: Palette,
  },
  {
    id: 3,
    title: '组件开发规范与最佳实践',
    excerpt: '学习如何编写可维护、可复用的 React 组件，遵循项目的设计原则。',
    category: '最佳实践',
    readTime: '10 分钟',
    date: '2025-01-10',
    icon: Lightbulb,
  },
  {
    id: 4,
    title: 'TailwindCSS 4 完全指南',
    excerpt: '全面了解 TailwindCSS 4 的新特性，包括原生 CSS 变量支持和新的配置方式。',
    category: '开发指南',
    readTime: '12 分钟',
    date: '2025-01-08',
    icon: Code,
  },
  {
    id: 5,
    title: '微拟物设计系统实战',
    excerpt: '探索微拟物设计的实现方法，学习如何运用渐变、阴影和微交互打造质感界面。',
    category: '设计规范',
    readTime: '15 分钟',
    date: '2025-01-05',
    icon: Palette,
  },
  {
    id: 6,
    title: '性能优化：从构建到运行时',
    excerpt: '掌握 Vite 6 的构建优化技巧，以及 React 19 的运行时性能优化策略。',
    category: '最佳实践',
    readTime: '11 分钟',
    date: '2025-01-03',
    icon: Lightbulb,
  },
  {
    id: 7,
    title: 'shadcn/ui 组件库深度定制',
    excerpt: '学习如何基于 shadcn/ui 构建符合项目设计系统的组件库。',
    category: '开发指南',
    readTime: '9 分钟',
    date: '2024-12-28',
    icon: Code,
  },
  {
    id: 8,
    title: '动画系统：Apple Spring 风格',
    excerpt: '理解 Framer Motion 的 Spring 物理引擎，创建流畅自然的动画效果。',
    category: '设计规范',
    readTime: '7 分钟',
    date: '2024-12-25',
    icon: Palette,
  },
  {
    id: 9,
    title: '路由设计与页面架构',
    excerpt: '合理规划 React Router 路由结构，构建可扩展的应用架构。',
    category: '最佳实践',
    readTime: '6 分钟',
    date: '2024-12-22',
    icon: Lightbulb,
  },
  {
    id: 10,
    title: 'TypeScript 集成指南',
    excerpt: '为 Bellybook 项目添加 TypeScript 支持，提升代码质量和开发体验。',
    category: '开发指南',
    readTime: '10 分钟',
    date: '2024-12-20',
    icon: Code,
  },
  {
    id: 11,
    title: '响应式设计断点系统',
    excerpt: '掌握 TailwindCSS 的断点系统，创建适配各种设备的响应式界面。',
    category: '设计规范',
    readTime: '8 分钟',
    date: '2024-12-18',
    icon: Palette,
  },
  {
    id: 12,
    title: '状态管理最佳实践',
    excerpt: '探索 React 19 的状态管理方案，选择适合项目的状态管理策略。',
    category: '最佳实践',
    readTime: '9 分钟',
    date: '2024-12-15',
    icon: Lightbulb,
  },
]

export function Articles() {
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [searchQuery, setSearchQuery] = useState('')

  // 过滤文章
  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === '全部' || article.category === selectedCategory
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-16 md:py-24">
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
              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
              >
                文章
                <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mt-2">
                  开发指南与设计规范
                </span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xl text-muted-foreground max-w-2xl mx-auto"
              >
                深入了解 Bellybook 的设计理念和开发实践，快速上手项目开发。
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Search & Filter Section */}
        <section className="py-8 border-b bg-muted/30">
          <div className="container px-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between max-w-6xl mx-auto">
              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedCategory === cat.name
                        ? 'bg-primary text-primary-foreground shadow-lg'
                        : 'bg-background border hover:border-primary/50'
                    }`}
                  >
                    <cat.icon className="h-4 w-4" />
                    {cat.name}
                    <Badge variant="secondary" className={`ml-1 text-xs ${
                      selectedCategory === cat.name ? 'bg-primary-foreground/20' : ''
                    }`}>
                      {cat.count}
                    </Badge>
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full md:w-auto">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="搜索文章..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-full md:w-64"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-12 md:py-16">
          <div className="container px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">
                  {selectedCategory === '全部' ? '全部文章' : selectedCategory}
                </h2>
                <span className="text-sm text-muted-foreground">
                  共 {filteredArticles.length} 篇
                </span>
              </div>

              {filteredArticles.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredArticles.map((article, index) => (
                    <motion.div
                      key={article.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                    >
                      <Card className="h-full p-6 hover:shadow-lg transition-all duration-300 group cursor-pointer border-2 hover:border-primary/30">
                        {/* Icon & Category */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <article.icon className="h-6 w-6 text-white" />
                          </div>
                          <Badge variant="secondary">{article.category}</Badge>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {article.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                          {article.excerpt}
                        </p>

                        {/* Meta */}
                        <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {article.readTime}
                          </div>
                          <span>{article.date}</span>
                        </div>

                        {/* Arrow */}
                        <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                          <ArrowRight className="h-5 w-5 text-primary" />
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <FileText className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">没有找到匹配的文章</p>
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
                <BookOpen className="h-8 w-8" />
              </div>

              <h2 className="text-3xl font-bold mb-4">开始阅读</h2>
              <p className="text-muted-foreground mb-8">
                选择一篇文章，深入了解 Bellybook 的设计理念和开发实践。
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
