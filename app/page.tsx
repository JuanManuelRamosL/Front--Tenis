import { PredictionForm } from "@/components/prediction-form";
import { Suspense } from "react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Predicciones Inteligentes de{" "}
              <span className="text-primary text-glow">Tenis ATP</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Analiza partidos con IA, ELO por superficie y XGBoost. Encuentra
              las mejores apuestas de valor comparando probabilidades con cuotas
              de casas de apuestas.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-3xl mx-auto">
            <StatCard value="65-66%" label="Precision del modelo" />
            <StatCard value="2010-2025" label="Datos historicos" />
            <StatCard value="4" label="Superficies" />
            <StatCard value="ELO + ML" label="Modelo hibrido" />
          </div>

          {/* Main Prediction Form */}
          <div className="max-w-2xl mx-auto">
            <div className="glass rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-6">
                Nueva Prediccion
              </h2>
              <Suspense fallback={<div>Cargando...</div>}>
                <PredictionForm />
              </Suspense>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
            <InfoCard
              title="Confianza Alta"
              description="Probabilidad mayor al 70%. Diferencia clara de nivel entre jugadores."
              indicator="green"
            />
            <InfoCard
              title="Confianza Media"
              description="Probabilidad entre 58-70%. Hay un leve favorito pero no es garantizado."
              indicator="yellow"
            />
            <InfoCard
              title="Confianza Baja"
              description="Probabilidad menor al 58%. Partido muy parejo, sin ventaja clara."
              indicator="red"
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            Como Funciona el Analisis de Valor
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <StepCard
              step="1"
              title="Ingresa los jugadores"
              description="Escribe los nombres de los jugadores ATP y selecciona la superficie del partido."
            />
            <StepCard
              step="2"
              title="Agrega las cuotas"
              description="Ingresa las cuotas de tu casa de apuestas para cada jugador."
            />
            <StepCard
              step="3"
              title="Analiza el valor"
              description="Compara la probabilidad del modelo con la probabilidad implicita de la cuota."
            />
          </div>

          <div className="mt-12 p-6 glass rounded-xl max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-foreground mb-3">
              Formula de Value Bet
            </h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <span className="text-primary font-mono">Prob. Implicita</span>{" "}
                = 1 / Cuota x 100
              </p>
              <p>
                <span className="text-primary font-mono">Edge</span> = Prob.
                Modelo - Prob. Implicita
              </p>
              <p>
                <span className="text-primary font-mono">Valor Esperado</span> =
                (Prob/100 x (Cuota-1)) - (1-Prob/100)
              </p>
              <p className="pt-2 text-foreground">
                Si el{" "}
                <span className="text-green-400">Valor Esperado {`>`} 0</span>,
                hay valor en la apuesta.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass rounded-xl p-4 text-center">
      <p className="text-2xl font-bold text-primary">{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

function InfoCard({
  title,
  description,
  indicator,
}: {
  title: string;
  description: string;
  indicator: "green" | "yellow" | "red";
}) {
  const indicatorColors = {
    green: "bg-green-500",
    yellow: "bg-yellow-500",
    red: "bg-red-500",
  };

  return (
    <div className="glass rounded-xl p-5">
      <div className="flex items-center gap-2 mb-2">
        <span
          className={`h-2 w-2 rounded-full ${indicatorColors[indicator]}`}
        />
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

function StepCard({
  step,
  title,
  description,
}: {
  step: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 border border-primary/30 text-primary font-bold text-lg mb-4">
        {step}
      </div>
      <h3 className="font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
