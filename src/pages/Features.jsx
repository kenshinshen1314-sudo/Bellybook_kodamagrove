/**
 * [INPUT]: 依赖 components/layout 的 Header/Footer，依赖 shadcn/ui 的 Card/Badge/Tabs，依赖 framer-motion 的 motion，依赖 lib/motion 的 variants
 * [OUTPUT]: 对外提供 Features 功能特性页面
 * [POS]: pages/ 的功能特性页面，被 react-router 消费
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
  Camera,
  Brain,
  MapPin,
  TrendingUp,
  Users,
  Zap,
  Sparkles,
  Shield,
  Smartphone,
  Globe,
  BarChart3,
  Clock,
  Award,
  Target,
  ArrowRight,
  Check,
} from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/motion'

// 功能分类
const categories = [
  {
    id: 'core',
    name: '核心功能',
    icon: Sparkles,
    color: 'from-primary to-primary/60',
  },
  {
    id: 'ai',
    name: 'AI 智能',
    icon: Brain,
    color: 'from-accent to-accent/60',
  },
  {
    id: 'social',
    name: '社交互动',
    icon: Users,
    color: 'from-secondary to-secondary/60',
  },
  {
    id: 'pro',
    name: '高级功能',
    icon: Zap,
    color: 'from-primary to-primary/60',
  },
]

// 功能数据
const featuresData = {
  core: [
    {
      icon: Camera,
      title: '拍照识别',
      description: '一键拍摄菜品，系统自动捕获并保存到您的美食日记中。',
      details: ['智能取景', '多角度拍摄', '批量导入', '相册集成'],
      available: '免费',
    },
    {
      icon: MapPin,
      title: '美食地图',
      description: '自动标记餐厅位置，形成个人专属美食探索地图。',
      details: ['GPS 定位', '餐厅收藏', '路线规划', '区域统计'],
      available: '免费',
    },
    {
      icon: BarChart3,
      title: '营养追踪',
      description: '详细记录每餐的营养成分，全面了解饮食状况。',
      details: ['卡路里计算', '宏量营养素', '每日报告', '趋势分析'],
      available: '免费',
    },
    {
      icon: Smartphone,
      title: '移动优先',
      description: '专为移动设备优化，随时随地记录美食体验。',
      details: ['iOS & Android', '离线模式', '快速启动', '省电优化'],
      available: '免费',
    },
  ],
  ai: [
    {
      icon: Brain,
      title: 'AI 菜品识别',
      description: '先进 AI 瞬间识别菜品名称、食材和烹饪方式。',
      details: ['95%+ 准确率', '10+ 菜系支持', '持续学习', '秒级响应'],
      available: '免费',
    },
    {
      icon: TrendingUp,
      title: '营养分析',
      description: '自动计算卡路里、蛋白质、维生素等营养成分。',
      details: ['AI 算法', '营养数据库', '个性化建议', '健康评分'],
      available: '付费',
    },
    {
      icon: Target,
      title: '智能推荐',
      description: '基于口味偏好和营养需求，推荐适合的菜品。',
      details: ['机器学习', '个性化', '场景感知', '实时更新'],
      available: '付费',
    },
    {
      icon: Globe,
      title: '多语言支持',
      description: '支持多种语言的菜品识别和内容展示。',
      details: ['中文', '英文', '日文', '持续扩展'],
      available: '免费',
    },
  ],
  social: [
    {
      icon: Users,
      title: '美食社区',
      description: '与全球美食家分享发现，交流心得经验。',
      details: ['关注好友', '动态分享', '评论互动', '私信聊天'],
      available: '免费',
    },
    {
      icon: Award,
      title: '成就系统',
      description: '解锁专属徽章和成就，记录美食探索里程碑。',
      details: ['等级体系', '稀有徽章', '排行榜', '里程碑'],
      available: '付费',
    },
    {
      icon: Globe,
      title: '美食护照',
      description: '收集世界各地的菜系印章，展示环球美食之旅。',
      details: ['菜系印章', '国家收集', '旅行日记', '分享展示'],
      available: '付费',
    },
    {
      icon: Shield,
      title: '隐私保护',
      description: '数据加密存储，完全掌控个人隐私信息。',
      details: ['端到端加密', '本地存储', '匿名模式', '数据导出'],
      available: '免费',
    },
  ],
  pro: [
    {
      icon: Clock,
      title: '历史记录',
      description: '无限期保存所有美食记录，随时查看历史数据。',
      details: ['云端同步', '永久保存', '快速搜索', '批量管理'],
      available: '付费',
    },
    {
      icon: BarChart3,
      title: '高级统计',
      description: '深度分析饮食习惯，生成专业营养报告。',
      details: ['周月年报', '可视化图表', '趋势预测', '对比分析'],
      available: '付费',
    },
    {
      icon: Zap,
      title: '优先支持',
      description: '专属客服通道，优先处理问题和反馈。',
      details: ['7x24 支持', '快速响应', '专属顾问', '在线帮助'],
      available: '付费',
    },
    {
      icon: Sparkles,
      title: '早期体验',
      description: '优先体验新功能，参与产品迭代反馈。',
      details: ['Beta 测试', '功能投票', '影响路线', '专属徽章'],
      available: '付费',
    },
  ],
}

export function Features() {
  const [selectedCategory, setSelectedCategory] = useState('core')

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
                  <Sparkles className="mr-2 h-4 w-4" />
                  强大功能
                </Badge>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
              >
                功能特性
                <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mt-2">
                  记录美食的每一种可能
                </span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xl text-muted-foreground max-w-2xl mx-auto"
              >
                从 AI 识别到社交分享，探索 Bellybook 的全部功能，
                让美食记录变得简单而有趣。
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Category Tabs */}
        <section className="py-8 border-b bg-muted/30 sticky top-16 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/80">
          <div className="container px-4">
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full max-w-4xl mx-auto">
              <TabsList className="grid w-full grid-cols-4">
                {categories.map((cat) => (
                  <TabsTrigger key={cat.id} value={cat.id} className="gap-2">
                    <cat.icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{cat.name}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </section>

        {/* Features Content */}
        <section className="py-12 md:py-16">
          <div className="container px-4">
            <div className="max-w-6xl mx-auto">
              {/* Category Header */}
              <motion.div
                key={`header-${selectedCategory}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
              >
                {categories.map((cat) => (
                  selectedCategory === cat.id && (
                    <div key={cat.id}>
                      <div className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.color} text-white mb-4`}>
                        <cat.icon className="h-8 w-8" />
                      </div>
                      <h2 className="text-3xl font-bold mb-2">{cat.name}</h2>
                      <p className="text-muted-foreground">
                        {featuresData[cat.id].length} 项功能
                      </p>
                    </div>
                  )
                ))}
              </motion.div>

              {/* Features Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {featuresData[selectedCategory].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="h-full p-6 hover:shadow-lg transition-all duration-300 group">
                      {/* Icon & Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                          <feature.icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="text-xl font-semibold">{feature.title}</h3>
                            <Badge
                              variant={feature.available === '免费' ? 'secondary' : 'default'}
                              className="shrink-0"
                            >
                              {feature.available}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>

                      {/* Details */}
                      <ul className="space-y-2 mt-4 pt-4 border-t">
                        {feature.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-center gap-2 text-sm">
                            <Check className="h-4 w-4 text-primary shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">功能对比</h2>
                <p className="text-muted-foreground">
                  选择最适合您的方案
                </p>
              </div>

              <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="p-4 text-left font-semibold">功能</th>
                        <th className="p-4 text-center font-semibold">免费版</th>
                        <th className="p-4 text-center font-semibold bg-primary/10">专业版</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {[
                        { name: '拍照识别', free: true, pro: true },
                        { name: '美食地图', free: true, pro: true },
                        { name: '基础营养分析', free: true, pro: true },
                        { name: 'AI 智能推荐', free: false, pro: true },
                        { name: '美食护照', free: false, pro: true },
                        { name: '成就系统', free: false, pro: true },
                        { name: '高级统计报告', free: false, pro: true },
                        { name: '无限历史记录', free: false, pro: true },
                        { name: '优先客服支持', free: false, pro: true },
                        { name: '早期功能体验', free: false, pro: true },
                      ].map((item, index) => (
                        <tr key={index} className="hover:bg-muted/30">
                          <td className="p-4">{item.name}</td>
                          <td className="p-4 text-center">
                            {item.free ? (
                              <Check className="h-5 w-5 text-primary mx-auto" />
                            ) : (
                              <span className="text-muted-foreground">—</span>
                            )}
                          </td>
                          <td className="p-4 text-center bg-primary/5">
                            <Check className="h-5 w-5 text-primary mx-auto" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>

              <div className="text-center mt-8">
                <Button size="lg" className="group">
                  查看定价方案
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center"
            >
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/60 text-primary-foreground mb-6">
                <Zap className="h-8 w-8" />
              </div>

              <h2 className="text-3xl font-bold mb-4">
                准备开始记录美食之旅了吗？
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                加入 10,000+ 美食家，用 Bellybook 记录每一道美味
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="group">
                  免费开始使用
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button size="lg" variant="outline">
                  查看定价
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
