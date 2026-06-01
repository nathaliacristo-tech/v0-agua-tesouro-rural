"use client"

import { motion } from "framer-motion"
import { 
  ShowerHead, 
  Timer, 
  Droplets, 
  TreePine, 
  Recycle, 
  CloudRain,
  CheckCircle2
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const tips = [
  {
    icon: ShowerHead,
    title: "Banhos Curtos",
    description: "Reduza o tempo no banho para 5 minutos. Você pode economizar até 90 litros por dia!",
    savings: "90L/dia",
    place: "Casa",
  },
  {
    icon: Timer,
    title: "Feche a Torneira",
    description: "Ao escovar os dentes ou ensaboar a louça, feche a torneira. Cada minuto conta!",
    savings: "12L/min",
    place: "Casa",
  },
  {
    icon: Droplets,
    title: "Gotejamento",
    description: "Use irrigação por gotejamento na horta. É muito mais eficiente que regar com mangueira.",
    savings: "70%",
    place: "Campo",
  },
  {
    icon: CloudRain,
    title: "Água da Chuva",
    description: "Instale calhas e cisternas para captar água da chuva para regar plantas e lavar áreas.",
    savings: "Infinito",
    place: "Casa/Campo",
  },
  {
    icon: TreePine,
    title: "Proteja Nascentes",
    description: "Mantenha a vegetação ao redor de nascentes e córregos. A mata ciliar é vital!",
    savings: "Proteção",
    place: "Campo",
  },
  {
    icon: Recycle,
    title: "Reutilize",
    description: "A água do ar-condicionado e da máquina de lavar pode ser usada para limpar o quintal.",
    savings: "30L/dia",
    place: "Casa",
  },
]

const schoolTips = [
  "Não deixe torneiras pingando nos banheiros",
  "Avise um adulto se ver vazamentos",
  "Use apenas a água necessária para beber",
  "Participe de campanhas de conscientização",
  "Compartilhe o que aprendeu com sua família",
]

export function TipsSection() {
  return (
    <section id="dicas" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-accent/20 px-4 py-2 text-sm font-medium text-accent-foreground">
            Ação
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-foreground md:text-4xl">
            Dicas para Economizar
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Pequenas atitudes no dia a dia fazem uma grande diferença.
            Confira nossas dicas para economizar água em casa, na escola e no campo!
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tips.map((tip, index) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group h-full overflow-hidden border-2 transition-all hover:border-primary hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="rounded-xl bg-primary/10 p-3 transition-transform group-hover:scale-110">
                      <tip.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="rounded-full bg-secondary/20 px-2 py-1 text-xs font-medium text-secondary">
                        {tip.place}
                      </span>
                      <span className="mt-1 font-display text-lg font-bold text-primary">
                        {tip.savings}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                    {tip.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {tip.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* School tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-secondary p-8 text-primary-foreground"
        >
          <h3 className="font-display text-2xl font-bold">Na Escola</h3>
          <p className="mt-2 opacity-90">
            Você também pode ajudar a economizar água no Colégio Godomá!
          </p>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {schoolTips.map((tip, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3"
              >
                <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm">{tip}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
