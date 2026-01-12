/**
 * [INPUT]: 依赖 framer-motion 的 motion，依赖 lib/motion 的 variants，依赖 shadcn/ui 的 Card/Badge
 * [OUTPUT]: 对外提供 HowItWorks 步骤组件
 * [POS]: components/landing/ 的步骤展示组件，被 LandingPage 消费
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { motion } from 'framer-motion'
import { Camera, Globe, TrendingUp } from 'lucide-react'
import { Card, Badge } from '@/components/ui'
import { fadeInUp, staggerContainer } from '@/lib/motion'

const steps = [
  {
    number: 1,
    icon: Camera,
    title: '智能识别',
    description: '拍一张照片，见证魔法时刻。先进 AI 瞬间识别菜品、食材和份量，准确度令人惊叹。精美的能量球动画让每次扫描都成为愉悦体验，实时进度追踪让您全程掌握分析状态。',
    tags: ['AI 识别', '能量球动画', '智能进度'],
  },
  {
    number: 2,
    icon: Globe,
    title: '美食护照',
    description: '把每一餐变成环球冒险。像美食旅行家一样收集来自世界各地的菜系印章，每发现一道新菜都会丰富您的护照收藏。从美食新手到探险家再到美食家，逐级晋升解锁专属成就。',
    tags: ['护照系统', '等级成就', '菜系印章'],
  },
  {
    number: 3,
    icon: TrendingUp,
    title: 'AI 营养',
    description: '以前所未有的方式了解您的营养状况。精美可视化图表呈现全面的宏量营养素分析，让数据既美观又实用。轻松追踪蛋白质、碳水化合物、脂肪和卡路里，同时 AI 根据您的饮食目标提供个性化洞察。',
    tags: ['宏量追踪', '可视化图表', 'AI 洞察'],
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-muted/30">
      <div className="container px-4">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mx-auto max-w-5xl"
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              开启美食之旅
            </h2>
            <p className="text-xl text-muted-foreground">
              简单三步，记录每一道美味
            </p>
          </motion.div>

          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                custom={index}
                className="relative"
              >
                {/* Step Number Badge */}
                <div
                  className="absolute -top-4 -left-4 h-12 w-12 rounded-full text-primary-foreground flex items-center justify-center text-xl font-bold transition-all duration-200 hover:scale-[1.1]"
                  style={{
                    background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 85%, black) 100%)',
                    boxShadow: '0 4px 12px color-mix(in srgb, var(--primary) 35%, transparent), inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -1px 0 rgba(0,0,0,0.1)'
                  }}
                >
                  {step.number}
                </div>

                {/* Connector Line (not on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-transparent" />
                )}

                <Card className="h-full p-6 pt-8 flex flex-col">
                  <div
                    className="h-16 w-16 rounded-2xl flex items-center justify-center mb-4 mx-auto transition-all duration-200 hover:scale-[1.05]"
                    style={{
                      background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 70%, black) 100%)',
                      boxShadow: '0 3px 10px color-mix(in srgb, var(--primary) 30%, transparent), inset 0 1px 0 rgba(255,255,255,0.25)'
                    }}
                  >
                    <step.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-center mb-4 flex-1">{step.description}</p>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {step.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
