"use client"

import { motion } from "framer-motion"
import { Beef, Droplet, Factory, Home, Sprout, Users } from "lucide-react"

const usages = [
  {
    icon: Sprout,
    title: "Agricultura",
    percentage: 70,
    description: "Irrigação de plantações, hidroponia e criação de mudas.",
    color: "bg-emerald-500",
  },
  {
    icon: Factory,
    title: "Indústria",
    percentage: 20,
    description: "Processos de fabricação, resfriamento e limpeza industrial.",
    color: "bg-slate-500",
  },
  {
    icon: Home,
    title: "Uso Doméstico",
    percentage: 10,
    description: "Consumo humano, higiene pessoal e limpeza da casa.",
    color: "bg-blue-500",
  },
]

const ruralUses = [
  { icon: Sprout, label: "Irrigação", desc: "Levar água às plantações" },
  { icon: Beef, label: "Animais", desc: "Dessedentação do gado" },
  { icon: Users, label: "Família", desc: "Consumo e higiene" },
  { icon: Droplet, label: "Limpeza", desc: "Higiene rural" },
]

export function UsageSection() {
  return (
    <section id="uso" className="bg-muted/50 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-secondary/20 px-4 py-2 text-sm font-medium text-secondary">
            Distribuição
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-foreground md:text-4xl">
            Como Usamos a Água?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            A água é essencial em todas as atividades humanas. Veja como ela é
            distribuída entre os diferentes setores da economia.
          </p>
        </motion.div>

        {/* Usage bars */}
        <div className="mt-12 space-y-6">
          {usages.map((usage, index) => (
            <motion.div
              key={usage.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl bg-card p-6 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className={`rounded-xl p-3 ${usage.color} text-white`}>
                  <usage.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {usage.title}
                    </h3>
                    <span className="font-display text-2xl font-bold text-primary">
                      {usage.percentage}%
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{usage.description}</p>
                </div>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${usage.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className={`h-full rounded-full ${usage.color}`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rural uses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-center font-display text-2xl font-bold text-foreground">
            Na Propriedade Rural
          </h3>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {ruralUses.map((use, index) => (
              <motion.div
                key={use.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex flex-col items-center rounded-2xl bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg"
              >
                <div className="mb-3 rounded-full bg-primary/10 p-4 transition-colors group-hover:bg-primary/20">
                  <use.icon className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-display font-semibold text-foreground">{use.label}</h4>
                <p className="mt-1 text-xs text-muted-foreground">{use.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
