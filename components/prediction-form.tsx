"use client";
import { useSearchParams } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { useFavorites } from "@/lib/favorites-context";
import { Heart, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import playersData from "@/lib/players.json";

const SURFACES = [
  { value: "Hard", label: "Hard", emoji: "blue" },
  { value: "Clay", label: "Clay", emoji: "orange" },
  { value: "Grass", label: "Grass", emoji: "green" },
  { value: "Carpet", label: "Carpet", emoji: "gray" },
];

interface Player {
  name: string;
  rank: number;
  age: number;
}

const players: Player[] = playersData;

interface PredictionResult {
  winner: string;
  loser: string;
  prob_winner: number;
  prob_loser: number;
  confidence: "Alta" | "Media" | "Baja";
  surface: string;
  details: {
    elo_a: number;
    elo_b: number;
    elo_prob_a: number;
    ml_prob_a: number;
    rank_a: number;
    rank_b: number;
    age_a: number;
    age_b: number;
    form_a: number;
    form_b: number;
    form_a_surface: number;
    form_b_surface: number;
    h2h: string;
    h2h_total: number;
  };
}

interface ValueBetAnalysis {
  isValueBet: boolean;
  expectedValue: number;
  impliedProbability: number;
  edge: number;
  recommendation: "Apostar" | "No apostar" | "Riesgoso";
  riskLevel: "low" | "medium" | "high";
}

function calculateValueBet(
  modelProbability: number,
  odds: number,
): ValueBetAnalysis {
  const impliedProbability = (1 / odds) * 100;
  const edge = modelProbability - impliedProbability;
  const expectedValue =
    (modelProbability / 100) * (odds - 1) - (1 - modelProbability / 100);
  const isValueBet = expectedValue > 0;

  let riskLevel: "low" | "medium" | "high" = "medium";
  let recommendation: "Apostar" | "No apostar" | "Riesgoso" = "No apostar";

  if (expectedValue > 0.15 && modelProbability > 65) {
    riskLevel = "low";
    recommendation = "Apostar";
  } else if (expectedValue > 0.05 && modelProbability > 55) {
    riskLevel = "medium";
    recommendation = "Apostar";
  } else if (expectedValue > 0 && expectedValue <= 0.05) {
    riskLevel = "high";
    recommendation = "Riesgoso";
  } else {
    riskLevel = "high";
    recommendation = "No apostar";
  }

  return {
    isValueBet,
    expectedValue,
    impliedProbability,
    edge,
    recommendation,
    riskLevel,
  };
}

// ─── Autocomplete Input ───────────────────────────────────────────────────────

interface PlayerAutocompleteProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onSelectPlayer: (player: Player) => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
  favoriteNames: string[];
  onSelectFavorite: (name: string) => void;
}

function PlayerAutocomplete({
  id,
  label,
  placeholder,
  value,
  onChange,
  onSelectPlayer,
  onToggleFavorite,
  isFavorite,
  favoriteNames,
  onSelectFavorite,
}: PlayerAutocompleteProps) {
  const [open, setOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<Player[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (text: string) => {
    onChange(text);
    if (text.length >= 2) {
      const filtered = players
        .filter((p) => p.name.toLowerCase().includes(text.toLowerCase()))
        .slice(0, 6);
      setSuggestions(filtered);
      setOpen(filtered.length > 0);
    } else {
      setOpen(false);
    }
  };

  const handleSelect = (player: Player) => {
    onChange(player.name);
    onSelectPlayer(player);
    setOpen(false);
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-foreground">
        {label}
      </Label>
      <div className="relative" ref={wrapperRef}>
        <Input
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() =>
            value.length >= 2 && suggestions.length > 0 && setOpen(true)
          }
          className="bg-input border-border pr-10"
          required
          autoComplete="off"
        />
        {value && (
          <button
            type="button"
            onClick={onToggleFavorite}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <Heart
              className={cn(
                "h-4 w-4 transition-colors",
                isFavorite
                  ? "fill-primary text-primary"
                  : "text-muted-foreground hover:text-primary",
              )}
            />
          </button>
        )}

        {/* Dropdown */}
        {open && (
          <ul className="absolute z-50 mt-1 w-full rounded-lg border border-border bg-popover shadow-lg overflow-hidden">
            {suggestions.map((player) => (
              <li key={player.name}>
                <button
                  type="button"
                  onMouseDown={() => handleSelect(player)}
                  className="w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-primary/10 transition-colors text-left"
                >
                  <span className="text-foreground font-medium">
                    {player.name}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    #{player.rank} · {player.age} años
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Favoritos rápidos */}
      {favoriteNames.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-1">
          {favoriteNames.slice(0, 3).map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => {
                onSelectFavorite(name);
                // también auto-rellenar si existe en el JSON
                const found = players.find((p) => p.name === name);
                if (found) onSelectPlayer(found);
              }}
              className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground hover:bg-primary/20 transition-colors"
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main Form ────────────────────────────────────────────────────────────────

interface PredictionFormProps {
  onResult?: (result: PredictionResult | null) => void;
}

export function PredictionForm({ onResult }: PredictionFormProps) {
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [showOdds, setShowOdds] = useState(false);
  const searchParams = useSearchParams();
  // Player state
  const [playerA, setPlayerA] = useState("");
  const [playerB, setPlayerB] = useState("");
  const [dataA, setDataA] = useState<Player | null>(null);
  const [dataB, setDataB] = useState<Player | null>(null);

  // Surface
  const [surface, setSurface] = useState("Hard");

  // Odds
  const [oddsA, setOddsA] = useState("");
  const [oddsB, setOddsB] = useState("");
  const [valueBetA, setValueBetA] = useState<ValueBetAnalysis | null>(null);
  const [valueBetB, setValueBetB] = useState<ValueBetAnalysis | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    setValueBetA(null);
    setValueBetB(null);

    try {
      const body: Record<string, string | number> = {
        player_a: playerA,
        player_b: playerB,
        surface,
      };

      if (dataA) {
        body.rank_a = dataA.rank;
        body.age_a = dataA.age;
      }
      if (dataB) {
        body.rank_b = dataB.rank;
        body.age_b = dataB.age;
      }

      const response = await fetch(
        "https://back-prediccion-jop5.onrender.com/predict",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Error en la prediccion");
      }

      const data: PredictionResult = await response.json();
      setResult(data);
      onResult?.(data);

      if (oddsA) {
        const probA =
          data.winner === playerA ? data.prob_winner : data.prob_loser;
        setValueBetA(calculateValueBet(probA, parseFloat(oddsA)));
      }
      if (oddsB) {
        const probB =
          data.winner === playerB ? data.prob_winner : data.prob_loser;
        setValueBetB(calculateValueBet(probB, parseFloat(oddsB)));
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Error de conexion con el servidor",
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (name: string) => {
    if (isFavorite(name)) removeFavorite(name);
    else addFavorite({ name });
  };

  const favoriteNames = favorites.map((f) => f.name);

  useEffect(() => {
    const playerAParam = searchParams.get("playerA");
    const playerBParam = searchParams.get("playerB");
    const oddsAParam = searchParams.get("oddsA");
    const oddsBParam = searchParams.get("oddsB");

    if (playerAParam) setPlayerA(playerAParam);
    if (playerBParam) setPlayerB(playerBParam);
    if (oddsAParam) setOddsA(oddsAParam);
    if (oddsBParam) setOddsB(oddsBParam);

    // opcional: autoseleccionar data del JSON
    if (playerAParam) {
      const foundA = players.find((p) => p.name === playerAParam);
      if (foundA) setDataA(foundA);
    }

    if (playerBParam) {
      const foundB = players.find((p) => p.name === playerBParam);
      if (foundB) setDataB(foundB);
    }
  }, []);

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Players */}
        <div className="grid gap-6 md:grid-cols-2">
          <PlayerAutocomplete
            id="playerA"
            label="Jugador A"
            placeholder="ej: Carlos Alcaraz"
            value={playerA}
            onChange={(v) => {
              setPlayerA(v);
              setDataA(null);
            }}
            onSelectPlayer={(p) => {
              setPlayerA(p.name);
              setDataA(p);
            }}
            onToggleFavorite={() => toggleFavorite(playerA)}
            isFavorite={isFavorite(playerA)}
            favoriteNames={favoriteNames}
            onSelectFavorite={(name) => setPlayerA(name)}
          />
          <PlayerAutocomplete
            id="playerB"
            label="Jugador B"
            placeholder="ej: Novak Djokovic"
            value={playerB}
            onChange={(v) => {
              setPlayerB(v);
              setDataB(null);
            }}
            onSelectPlayer={(p) => {
              setPlayerB(p.name);
              setDataB(p);
            }}
            onToggleFavorite={() => toggleFavorite(playerB)}
            isFavorite={isFavorite(playerB)}
            favoriteNames={favoriteNames}
            onSelectFavorite={(name) => setPlayerB(name)}
          />
        </div>

        {/* Info chips cuando se selecciona del JSON */}
        {(dataA || dataB) && (
          <div className="flex flex-wrap gap-2">
            {dataA && (
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">
                {dataA.name} · Rank #{dataA.rank} · {dataA.age} años
              </span>
            )}
            {dataB && (
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">
                {dataB.name} · Rank #{dataB.rank} · {dataB.age} años
              </span>
            )}
          </div>
        )}

        {/* Surface */}
        <div className="space-y-2">
          <Label htmlFor="surface" className="text-foreground">
            Superficie
          </Label>
          <Select value={surface} onValueChange={setSurface}>
            <SelectTrigger className="bg-input border-border">
              <SelectValue placeholder="Seleccionar superficie" />
            </SelectTrigger>
            <SelectContent>
              {SURFACES.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        s.emoji === "blue" && "bg-blue-500",
                        s.emoji === "orange" && "bg-orange-500",
                        s.emoji === "green" && "bg-green-500",
                        s.emoji === "gray" && "bg-gray-400",
                      )}
                    />
                    {s.label}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Odds */}
        <button
          type="button"
          onClick={() => setShowOdds(!showOdds)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          {showOdds ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
          Cuotas de casa de apuestas (analisis de valor)
        </button>

        {showOdds && (
          <div className="grid gap-4 md:grid-cols-2 p-4 rounded-lg bg-primary/5 border border-primary/20">
            <div className="space-y-2">
              <Label htmlFor="oddsA" className="text-sm text-muted-foreground">
                Cuota · {playerA || "Jugador A"}
              </Label>
              <Input
                id="oddsA"
                type="number"
                step="0.01"
                placeholder="ej: 1.50"
                value={oddsA}
                onChange={(e) => setOddsA(e.target.value)}
                className="bg-input border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="oddsB" className="text-sm text-muted-foreground">
                Cuota · {playerB || "Jugador B"}
              </Label>
              <Input
                id="oddsB"
                type="number"
                step="0.01"
                placeholder="ej: 2.40"
                value={oddsB}
                onChange={(e) => setOddsB(e.target.value)}
                className="bg-input border-border"
              />
            </div>
          </div>
        )}

        {/* Submit */}
        <Button
          type="submit"
          disabled={loading || !playerA || !playerB}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-green h-12 text-base font-medium"
        >
          {loading ? (
            <>
              <Spinner className="mr-2 h-4 w-4" />
              Analizando...
            </>
          ) : (
            "Predecir Resultado"
          )}
        </Button>
      </form>

      {/* Error */}
      {error && (
        <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive">
          {error}
        </div>
      )}

      {/* Result */}
      {result && (
        <PredictionResultCard
          result={result}
          playerA={playerA}
          playerB={playerB}
          valueBetA={valueBetA}
          valueBetB={valueBetB}
          oddsA={oddsA}
          oddsB={oddsB}
        />
      )}
    </div>
  );
}

// ─── Result Card (sin cambios) ────────────────────────────────────────────────

interface PredictionResultCardProps {
  result: PredictionResult;
  playerA: string;
  playerB: string;
  valueBetA: ValueBetAnalysis | null;
  valueBetB: ValueBetAnalysis | null;
  oddsA: string;
  oddsB: string;
}

function PredictionResultCard({
  result,
  playerA,
  playerB,
  valueBetA,
  valueBetB,
  oddsA,
  oddsB,
}: PredictionResultCardProps) {
  const confidenceColors = {
    Alta: "text-green-400 bg-green-400/10 border-green-400/30",
    Media: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
    Baja: "text-red-400 bg-red-400/10 border-red-400/30",
  };

  const probA =
    result.winner === playerA ? result.prob_winner : result.prob_loser;
  const probB =
    result.winner === playerB ? result.prob_winner : result.prob_loser;

  return (
    <div className="space-y-4">
      <div className="glass rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            Resultado de la Prediccion
          </h3>
          <span
            className={cn(
              "px-3 py-1 rounded-full text-sm font-medium border",
              confidenceColors[result.confidence],
            )}
          >
            Confianza {result.confidence}
          </span>
        </div>

        <div className="flex items-center justify-center py-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">
              Ganador Predicho
            </p>
            <p className="text-2xl font-bold text-primary text-glow">
              {result.winner}
            </p>
            <p className="text-3xl font-bold text-foreground mt-2">
              {result.prob_winner.toFixed(1)}%
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-foreground">{playerA}</span>
            <span className="text-foreground">{playerB}</span>
          </div>
          <div className="h-4 rounded-full overflow-hidden bg-secondary flex">
            <div
              className="bg-primary transition-all duration-500"
              style={{ width: `${probA}%` }}
            />
            <div
              className="bg-muted-foreground/30 transition-all duration-500"
              style={{ width: `${probB}%` }}
            />
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{probA.toFixed(1)}%</span>
            <span>{probB.toFixed(1)}%</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
          <StatBox label="H2H" value={result.details.h2h.split(" ")[0]} />
          <StatBox label="ELO A" value={result.details.elo_a.toFixed(0)} />
          <StatBox label="ELO B" value={result.details.elo_b.toFixed(0)} />
          <StatBox label="Superficie" value={result.surface} />
          <StatBox label="Rank A" value={`#${result.details.rank_a}`} />
          <StatBox label="Rank B" value={`#${result.details.rank_b}`} />
          <StatBox
            label="Forma A"
            value={`${result.details.form_a.toFixed(0)}%`}
          />
          <StatBox
            label="Forma B"
            value={`${result.details.form_b.toFixed(0)}%`}
          />
        </div>
      </div>

      {(valueBetA || valueBetB) && (
        <div className="glass rounded-xl p-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">
            Analisis de Valor (Value Bet)
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {valueBetA && oddsA && (
              <ValueBetCard
                player={playerA}
                odds={parseFloat(oddsA)}
                modelProb={probA}
                analysis={valueBetA}
              />
            )}
            {valueBetB && oddsB && (
              <ValueBetCard
                player={playerB}
                odds={parseFloat(oddsB)}
                modelProb={probB}
                analysis={valueBetB}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center p-2 rounded-lg bg-secondary/50">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}

interface ValueBetCardProps {
  player: string;
  odds: number;
  modelProb: number;
  analysis: ValueBetAnalysis;
}

function ValueBetCard({
  player,
  odds,
  modelProb,
  analysis,
}: ValueBetCardProps) {
  const recommendationStyles = {
    Apostar: "bg-green-500/20 border-green-500/40 text-green-400",
    "No apostar": "bg-red-500/20 border-red-500/40 text-red-400",
    Riesgoso: "bg-yellow-500/20 border-yellow-500/40 text-yellow-400",
  };

  return (
    <div
      className={cn(
        "p-4 rounded-lg border",
        analysis.isValueBet
          ? "bg-primary/5 border-primary/30"
          : "bg-secondary/50 border-border",
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-medium text-foreground">{player}</h4>
        <span
          className={cn(
            "px-2 py-1 rounded text-xs font-medium border",
            recommendationStyles[analysis.recommendation],
          )}
        >
          {analysis.recommendation}
        </span>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Cuota casa</span>
          <span className="text-foreground font-medium">{odds.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Prob. implicita</span>
          <span className="text-foreground">
            {analysis.impliedProbability.toFixed(1)}%
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Prob. modelo</span>
          <span className="text-primary font-medium">
            {modelProb.toFixed(1)}%
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Edge</span>
          <span
            className={cn(
              "font-medium",
              analysis.edge > 0 ? "text-green-400" : "text-red-400",
            )}
          >
            {analysis.edge > 0 ? "+" : ""}
            {analysis.edge.toFixed(1)}%
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Valor esperado</span>
          <span
            className={cn(
              "font-medium",
              analysis.expectedValue > 0 ? "text-green-400" : "text-red-400",
            )}
          >
            {analysis.expectedValue > 0 ? "+" : ""}
            {(analysis.expectedValue * 100).toFixed(1)}%
          </span>
        </div>
      </div>
      {analysis.isValueBet && analysis.recommendation === "Apostar" && (
        <div className="mt-3 p-2 rounded bg-green-500/10 border border-green-500/20">
          <p className="text-xs text-green-400 text-center font-medium">
            Value Bet - La cuota ofrece valor
          </p>
        </div>
      )}
    </div>
  );
}
