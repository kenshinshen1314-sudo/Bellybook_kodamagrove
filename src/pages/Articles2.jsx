/**
 * [INPUT]: 依赖 components/layout 的 Header/Footer，依赖 shadcn/ui 的 Card/Badge/Button/Tabs，依赖 framer-motion 的 motion，依赖 lib/motion 的 variants
 * [OUTPUT]: 对外提供 Articles2 健康饮食页面
 * [POS]: pages/ 的健康饮食页面，被 react-router 消费
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { motion } from 'framer-motion'
import {
  Apple,
  Dumbbell,
  Clock,
  Utensils,
  Heart,
  TrendingUp,
  Target,
  Award,
  BookOpen,
  Lightbulb,
  ArrowRight,
} from 'lucide-react'
import { fadeInUp, staggerContainer, hoverLift, tapScale } from '@/lib/motion'

// 文章分类
const categories = [
  {
    id: 'diet',
    name: '健康饮食',
    icon: Utensils,
  },
  {
    id: 'lowcarb',
    name: '低碳水',
    icon: Apple,
  },
  {
    id: 'exercise',
    name: '运动健身',
    icon: Dumbbell,
  },
  {
    id: 'habits',
    name: '生活习惯',
    icon: Clock,
  },
]

// 文章数据
const articlesData = {
  diet: [
    {
      title: '地中海饮食法',
      subtitle: '公认的最健康饮食模式',
      excerpt: '以植物性食物为主，富含橄榄油、坚果、鱼类和全谷物，被多项研究证明有助于心血管健康。',
      icon: Heart,
      tips: ['多摄入蔬菜水果', '选择健康脂肪', '适量鱼类海鲜', '减少红肉摄入'],
      readTime: '10 分钟',
    },
    {
      title: '间歇性禁食',
      subtitle: '科学的饮食时间管理',
      excerpt: '16:8、5:2 等间歇性禁食方法，通过调整进食时间窗口，帮助控制体重、改善代谢健康。',
      icon: Clock,
      tips: ['从 12:12 开始', '保持充足水分', '循序渐进增加', '配合均衡饮食'],
      readTime: '8 分钟',
    },
    {
      title: '彩虹饮食原则',
      subtitle: '让餐桌色彩丰富',
      excerpt: '不同颜色的蔬果含有不同的植物营养素，确保营养全面摄入。',
      icon: Apple,
      tips: ['每天 5 种颜色', '红色番茄（番茄红素）', '绿色菠菜（叶酸）', '紫色蓝莓（花青素）'],
      readTime: '6 分钟',
    },
  ],
  lowcarb: [
    {
      title: '低碳水饮食入门',
      subtitle: '科学减脂的有效方法',
      excerpt: '通过减少碳水化合物摄入，促使身体燃烧脂肪供能，是有效的减脂方法。',
      icon: TrendingUp,
      tips: ['碳水 50-100g/天', '选择优质蛋白', '增加健康脂肪', '多食用非淀粉蔬菜'],
      readTime: '12 分钟',
    },
    {
      title: '生酮饮食实践',
      subtitle: '极端低碳水高效燃脂',
      excerpt: '将碳水控制在极低水平，使身体进入酮症状态，高效燃烧脂肪。',
      icon: Target,
      tips: ['严格限制碳水', '适量蛋白质高脂肪', '补充电解质', '监测酮体水平'],
      readTime: '15 分钟',
    },
    {
      title: '低碳水常见误区',
      subtitle: '避免错误健康减脂',
      excerpt: '避免常见错误，确保健康减脂的同时维持身体机能。',
      icon: Lightbulb,
      tips: ['不是所有脂肪都健康', '蛋白质要充足', '蔬菜不能少', '适量膳食纤维'],
      readTime: '8 分钟',
    },
  ],
  exercise: [
    {
      title: 'HIIT 高强度间歇训练',
      subtitle: '短时间高效率燃脂',
      excerpt: '短时间、高效率的 HIIT 训练，既能燃烧脂肪，又能提升心肺功能。',
      icon: Dumbbell,
      tips: ['每周 2-3 次', '每次 20-30 分钟', '注意间隔休息', '循序渐进增加'],
      readTime: '10 分钟',
    },
    {
      title: '力量训练基础',
      subtitle: '塑造线条提升代谢',
      excerpt: '力量训练不仅能塑造线条，还能提升基础代谢率，是长期保持身材的关键。',
      icon: Award,
      tips: ['先掌握动作标准', '从自重训练开始', '逐渐增加负重', '保证充足休息'],
      readTime: '12 分钟',
    },
    {
      title: '有氧运动心率区间',
      subtitle: '让运动事半功倍',
      excerpt: '掌握有氧运动的最佳心率区间，让每一次运动都事半功倍。',
      icon: Heart,
      tips: ['燃脂区间 60-70%', '耐力区间 70-80%', '每周 150 分钟', '使用手环监测'],
      readTime: '7 分钟',
    },
  ],
  habits: [
    {
      title: '规律作息',
      subtitle: '早睡早起身体好',
      excerpt: '充足的睡眠是健康的基础，良好的作息习惯有助于身体恢复和激素平衡。',
      icon: Clock,
      tips: ['固定起床时间', '睡前避免蓝光', '舒适睡眠环境', '午休不超过 30 分钟'],
      readTime: '6 分钟',
    },
    {
      title: '充足饮水',
      subtitle: '水是生命之源',
      excerpt: '充足的水分摄入对维持身体机能和代谢健康至关重要。',
      icon: Lightbulb,
      tips: ['每天 2-2.5L', '晨起一杯温水', '分次慢饮', '运动前后补充'],
      readTime: '5 分钟',
    },
    {
      title: '压力管理',
      subtitle: '心理健康同样重要',
      excerpt: '学会有效管理压力是健康生活的重要组成部分。',
      icon: BookOpen,
      tips: ['深呼吸冥想', '培养兴趣爱好', '保持社交联系', '必要时寻求帮助'],
      readTime: '10 分钟',
    },
  ],
}

export function Articles2() {
  const [selectedCategory, setSelectedCategory] = useState('diet')
  const currentArticles = articlesData[selectedCategory]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-b from-primary/5 via-background to-background">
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
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
              >
                健康饮食
                <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mt-2">
                  科学饮食与运动
                </span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xl text-muted-foreground max-w-2xl mx-auto"
              >
                探索健康饮食、低碳水生活、科学运动和良好生活习惯，
                打造全方位的健康生活方式。
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Category Tabs */}
        <section className="py-8 border-b bg-muted/30 sticky top-16 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/80">
          <div className="container px-4">
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full max-w-3xl mx-auto">
              <TabsList className="grid w-full grid-cols-4">
                {categories.map((cat) => (
                  <TabsTrigger key={cat.id} value={cat.id} className="gap-2">
                    <cat.icon className="h-4 w-4" />
                    {cat.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16 md:py-24">
          <div className="container px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
                {currentArticles.map((article, index) => (
                  <motion.div
                    key={index}
                    variants={hoverLift}
                    initial="rest"
                    whileHover="hover"
                  >
                    <Card className="h-full p-6 hover:border-primary/50 transition-all duration-300">
                      {/* Icon */}
                      <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center mb-4">
                        <article.icon className="h-8 w-8 text-primary-foreground" />
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-bold mb-1">{article.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{article.subtitle}</p>

                      {/* Excerpt */}
                      <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                        {article.excerpt}
                      </p>

                      {/* Tips */}
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-2 text-sm font-semibold">
                          <Lightbulb className="h-4 w-4 text-primary" />
                          核心要点
                        </div>
                        <ul className="space-y-2">
                          {article.tips.map((tip, tipIndex) => (
                            <li key={tipIndex} className="flex items-start gap-2 text-sm">
                              <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                              <span className="text-muted-foreground">{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Footer */}
                      <div className="pt-4 border-t flex items-center gap-2 text-xs text-muted-foreground">
                        <BookOpen className="h-3.5 w-3.5" />
                        阅读时长：{article.readTime}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Quick Tips */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">健康生活小贴士</h2>
                <p className="text-muted-foreground">
                  从小事做起，养成健康习惯
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { icon: Apple, text: '每天 5 份蔬果' },
                  { icon: Clock, text: '保证 7-8 小时睡眠' },
                  { icon: Dumbbell, text: '每周 150 分钟运动' },
                  { icon: Heart, text: '保持积极心态' },
                ].map((tip, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                      <div className="h-14 w-14 mx-auto rounded-2xl bg-primary flex items-center justify-center mb-4">
                        <tip.icon className="h-7 w-7 text-primary-foreground" />
                      </div>
                      <p className="font-medium text-sm">{tip.text}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-32">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center"
            >
              <Card className="p-12 md:p-16 bg-gradient-to-br from-primary to-primary/60 text-primary-foreground border-0">
                <div className="h-16 w-16 mx-auto rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                  <Target className="h-8 w-8" />
                </div>

                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  开启健康生活之旅
                </h2>
                <p className="text-xl text-primary-foreground/90 mb-8 max-w-xl mx-auto">
                  健康是最好的投资，从今天开始，养成良好习惯
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="group bg-background text-foreground hover:bg-background/90" variants={tapScale}>
                    <Apple className="mr-2 h-5 w-5" />
                    开始记录饮食
                  </Button>
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" variants={tapScale}>
                    <Dumbbell className="mr-2 h-5 w-5" />
                    制定运动计划
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
