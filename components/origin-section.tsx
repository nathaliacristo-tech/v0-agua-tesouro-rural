"use client"

import { motion } from "framer-motion"
import { Cloud, Droplets, Mountain, TreePine } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const waterCycle = [
  {
    icon: Cloud,
    title: "Evaporação",
    description: "O sol aquece a água dos rios, lagos e oceanos, transformando-a em vapor.",
    color: "bg-sky-100 text-sky-600",
  },
  {
    icon: Droplets,
    title: "Condensação",
    description: "O vapor sobe, esfria e forma as nuvens carregadas de gotículas de água.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Mountain,
    title: "Precipitação",
    description: "As nuvens liberam a água na forma de chuva, granizo ou neve.",
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    icon: TreePine,
    title: "Infiltração",
    description: "A água penetra no solo, alimentando nascentes e lençóis freáticos.",
    color: "bg-emerald-100 text-emerald-600",
  },
]

export function OriginSection() {
  return (
    <section id="origem" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Ciclo da Água
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-foreground md:text-4xl">
            De Onde Vem Nossa Água?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            A água está em constante movimento na natureza, seguindo um ciclo que
            nunca para. Entender esse ciclo nos ajuda a valorizar cada gota!
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {waterCycle.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group h-full border-2 transition-all hover:border-primary hover:shadow-lg">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className={`mb-4 rounded-2xl p-4 ${item.color} transition-transform group-hover:scale-110`}>
                    <item.icon className="h-8 w-8" />
                  </div>
                  <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {index + 1}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 rounded-2xl bg-primary/5 p-8"
        >
          <div className="flex flex-col items-center gap-6 md:flex-row">
            <div className="flex-1">
              <h3 className="font-display text-2xl font-bold text-foreground">
                Em Apucarana
              </h3>
              <p className="mt-2 text-muted-foreground">
                Nossa cidade é abastecida principalmente pelo Rio Pirapó e seus afluentes.
                A região conta com diversas nascentes que precisam de nossa proteção
                constante para garantir água de qualidade para todos.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="rounded-xl bg-card p-4 shadow-sm">
                <div className="font-display text-3xl font-bold text-primary">70%</div>
                <div className="text-sm text-muted-foreground">Uso na Agricultura</div>
              </div>
              <div className="rounded-xl bg-card p-4 shadow-sm">
                <div className="font-display text-3xl font-bold text-secondary">97%</div>
                <div className="text-sm text-muted-foreground">Água Salgada</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
