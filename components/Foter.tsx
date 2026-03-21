import Link from "next/link";
import { Shield, TrendingUp, Users, BarChart3, AlertTriangle } from "lucide-react";

const navLinks = [
  { label: "Predicciones", href: "/" },
  { label: "Jugadores ATP", href: "/players" },
  { label: "Estadísticas", href: "/stats" },
];

const legalLinks = [
  { label: "Política de Privacidad", href: "/privacy-policy", icon: Shield },
];

const stats = [
  { icon: TrendingUp, value: "65–66%", label: "Precisión" },
  { icon: BarChart3, value: "ELO + ML", label: "Modelo" },
  { icon: Users, value: "Top 100", label: "ATP jugadores" },
];

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-border/50">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-10 grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              <span className="font-semibold text-foreground tracking-tight">
                TennisPredictor
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              Análisis estadístico de partidos ATP con modelos de machine learning,
              ELO por superficie y XGBoost. Solo con fines informativos.
            </p>

            {/* Mini stats */}
            <div className="flex gap-4 pt-1">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="text-center">
                  <div className="flex items-center gap-1 justify-center">
                    <Icon className="h-3 w-3 text-primary" />
                    <span className="text-xs font-semibold text-foreground">{value}</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-foreground uppercase tracking-widest">
              Navegación
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="h-px w-3 bg-border group-hover:bg-primary group-hover:w-4 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="text-xs font-semibold text-foreground uppercase tracking-widest pt-2">
              Legal
            </p>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="h-px w-3 bg-border group-hover:bg-primary group-hover:w-4 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-foreground uppercase tracking-widest">
              Aviso
            </p>
            <div className="glass rounded-xl p-4 border border-yellow-500/20 bg-yellow-500/5">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-yellow-400 mt-0.5 shrink-0" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Las predicciones son estimaciones estadísticas, no garantías de resultado.
                  Las apuestas deportivas implican riesgo económico.{" "}
                  <span className="text-yellow-400 font-medium">Jugá responsablemente.</span>
                </p>
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Datos históricos ATP 2010–2025. El modelo tiene una precisión del{" "}
              <span className="text-foreground font-medium">65–66%</span> sobre datos de prueba.
              Pasado no garantiza futuro.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/50 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} TennisPredictor. Todos los derechos reservados.
          </p>
          <p className="text-xs text-muted-foreground">
            Hecho con IA · Solo uso informativo · No somos una casa de apuestas
          </p>
        </div>
      </div>
    </footer>
  );
}