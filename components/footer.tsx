import { Droplets, Heart } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-card py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
              <Droplets className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-foreground">
                Água é Vida
              </h3>
              <p className="text-sm text-muted-foreground">
                Colégio Godomá - Apucarana
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-6">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
              Início
            </Link>
            <Link href="#origem" className="text-sm text-muted-foreground hover:text-foreground">
              De Onde Vem
            </Link>
            <Link href="#uso" className="text-sm text-muted-foreground hover:text-foreground">
              Como Usamos
            </Link>
            <Link href="#dicas" className="text-sm text-muted-foreground hover:text-foreground">
              Dicas
            </Link>
            <Link href="#quiz" className="text-sm text-muted-foreground hover:text-foreground">
              Quiz
            </Link>
            <Link href="/hq" className="text-sm text-muted-foreground hover:text-foreground">
              HQ
            </Link>
          </nav>
        </div>

        <div className="mt-8 border-t pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <div className="rounded-lg bg-primary/10 px-4 py-2">
              <span className="text-sm font-medium text-primary">
                Programa Agrinho 2026
              </span>
            </div>
            <div className="flex flex-col items-center gap-1 md:items-end">
              <p className="text-sm font-medium text-foreground">
                Responsável: Nathália de Cristo
              </p>
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                Feito com <Heart className="h-4 w-4 text-red-500" /> pelos alunos do Colégio Godomá
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
