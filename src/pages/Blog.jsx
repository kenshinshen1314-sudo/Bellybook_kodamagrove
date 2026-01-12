/**
 * [INPUT]: 依赖 components/layout 的 Header/Footer，依赖 shadcn/ui 的 Card/Badge/Button/Input，依赖 framer-motion 的 motion，依赖 lib/motion 的 variants
 * [OUTPUT]: 对外提供 Blog 博客页面
 * [POS]: pages/ 的博客页面，被 react-router 消费
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight, Search, TrendingUp, BookOpen, Lightbulb, Zap } from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/motion'

// 博客分类
const categories = [
  { name: '全部', icon: BookOpen, count: 24 },
  { name: '产品设计', icon: Lightbulb, count: 8 },
  { name: '技术分享', icon: Zap, count: 10 },
  { name: '行业洞察', icon: TrendingUp, count: 6 },
]

// 博客文章数据
const blogPosts = [
  {
    id: 1,
    title: '设计系统驱动：如何构建一致的用户体验',
    excerpt: '探讨设计系统在现代产品开发中的重要性，以及如何从零开始构建一套完整的设计系统。',
    category: '产品设计',
    date: '2025-01-10',
    readTime: '8 分钟',
    image: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 70%, black) 100%)',
    featured: true,
  },
  {
    id: 2,
    title: 'React 19 新特性深度解析',
    excerpt: '全面解析 React 19 的并发渲染、Actions、useOptimistic 等新特性，助你快速上手。',
    category: '技术分享',
    date: '2025-01-08',
    readTime: '12 分钟',
    image: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 70%, black) 100%)',
    featured: false,
  },
  {
    id: 3,
    title: 'TailwindCSS 4：原子化 CSS 的未来',
    excerpt: 'TailwindCSS 4 带来了什么新特性？CSS 变量系统、@tailwindcss/vite 插件全面解析。',
    category: '技术分享',
    date: '2025-01-05',
    readTime: '10 分钟',
    image: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 70%, black) 100%)',
    featured: false,
  },
  {
    id: 4,
    title: '微拟物设计的回归',
    excerpt: '从扁平化到微拟物，探讨 UI 设计趋势的演变，以及如何在现代设计中运用微拟物元素。',
    category: '产品设计',
    date: '2025-01-03',
    readTime: '6 分钟',
    image: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 70%, black) 100%)',
    featured: false,
  },
  {
    id: 5,
    title: 'AI 驱动的营养分析应用实践',
    excerpt: '分享 Bellybook 胃之书的开发历程，如何利用 AI 技术实现菜品识别和营养成分分析。',
    category: '行业洞察',
    date: '2024-12-28',
    readTime: '15 分钟',
    image: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 70%, black) 100%)',
    featured: false,
  },
  {
    id: 6,
    title: 'Framer Motion 动画系统设计',
    excerpt: '构建 Apple 风格的 Spring 动画系统，让你的应用动效自然流畅。',
    category: '技术分享',
    date: '2024-12-25',
    readTime: '9 分钟',
    image: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 70%, black) 100%)',
    featured: false,
  },
]

export function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [searchQuery, setSearchQuery] = useState('')

  // 过滤文章
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === '全部' || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // 分离特色文章和普通文章
  const featuredPost = filteredPosts.find(post => post.featured)
  const regularPosts = filteredPosts.filter(post => !post.featured)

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
              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
              >
                博客
                <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mt-2">
                  见解与分享
                </span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xl text-muted-foreground max-w-2xl mx-auto"
              >
                探索产品设计、技术分享和行业洞察，记录我们的思考与实践。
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
                  <Button
                    key={cat.name}
                    variant={selectedCategory === cat.name ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(cat.name)}
                    className="gap-2"
                  >
                    <cat.icon className="h-4 w-4" />
                    {cat.name}
                    <Badge variant="secondary" className="ml-1 text-xs">
                      {cat.count}
                    </Badge>
                  </Button>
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

        {/* Featured Post */}
        {featuredPost && (
          <section className="py-12 md:py-16">
            <div className="container px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-6xl mx-auto"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Badge className="bg-primary/10 text-primary border-primary/20">精选</Badge>
                  <span className="text-sm text-muted-foreground">推荐阅读</span>
                </div>

                <Card className="overflow-hidden border-2 border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl">
                  <div className="grid md:grid-cols-2 gap-0">
                    {/* Image */}
                    <div className="h-64 md:h-auto min-h-[300px] bg-gradient-to-br from-primary to-primary/60">
                      <div className="h-full w-full flex items-center justify-center text-white/20">
                        <BookOpen className="h-24 w-24" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 flex flex-col justify-center">
                      <Badge variant="secondary" className="w-fit mb-4">
                        {featuredPost.category}
                      </Badge>

                      <h2 className="text-2xl md:text-3xl font-bold mb-4 hover:text-primary transition-colors cursor-pointer">
                        {featuredPost.title}
                      </h2>

                      <p className="text-muted-foreground mb-6 line-clamp-3">
                        {featuredPost.excerpt}
                      </p>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {featuredPost.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {featuredPost.readTime}
                        </div>
                      </div>

                      <Button className="group w-fit">
                        阅读全文
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </section>
        )}

        {/* Blog Grid */}
        <section className="py-12 md:py-16">
          <div className="container px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">
                  {selectedCategory === '全部' ? '最新文章' : selectedCategory}
                </h2>
                <span className="text-sm text-muted-foreground">
                  共 {regularPosts.length} 篇
                </span>
              </div>

              {regularPosts.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularPosts.map((post, index) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="h-full overflow-hidden hover:shadow-lg transition-all duration-300 group">
                        {/* Image */}
                        <div className="h-48 w-full bg-gradient-to-br from-primary to-primary/60">
                          <div className="h-full w-full flex items-center justify-center text-white/20 group-hover:scale-105 transition-transform duration-300">
                            <BookOpen className="h-16 w-16" />
                          </div>
                        </div>

                        {/* Content */}
                        <CardHeader>
                          <Badge variant="secondary" className="w-fit mb-2">
                            {post.category}
                          </Badge>
                          <CardTitle className="line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                            {post.title}
                          </CardTitle>
                          <CardDescription className="line-clamp-2">
                            {post.excerpt}
                          </CardDescription>
                        </CardHeader>

                        <CardContent>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {post.date}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {post.readTime}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <BookOpen className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">没有找到匹配的文章</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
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

              <h2 className="text-3xl font-bold mb-4">订阅我们的博客</h2>
              <p className="text-muted-foreground mb-8">
                获取最新的文章、技术分享和行业洞察，直接发送到您的邮箱。
              </p>

              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input placeholder="输入您的邮箱" className="flex-1" />
                <Button className="whitespace-nowrap">
                  立即订阅
                </Button>
              </div>

              <p className="text-xs text-muted-foreground mt-4">
                我们尊重您的隐私，随时可以取消订阅。
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
