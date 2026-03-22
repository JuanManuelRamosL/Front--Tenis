"use client";

import { useEffect, useState } from "react";

export default function MatchesPage() {
  const [matches, setMatches] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const cachedMatches = sessionStorage.getItem("atp_matches");

    if (cachedMatches) {
      setMatches(JSON.parse(cachedMatches));
      setIsLoading(false);
      return;
    }

    const fetchMatches = async () => {
      try {
        const res = await fetch("/api/matches");
        const data = await res.json();
        if (Array.isArray(data)) {
          setMatches(data);
          sessionStorage.setItem("atp_matches", JSON.stringify(data));
        }
      } catch (error) {
        console.error("Error cargando partidos:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMatches();
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        <p className="mt-4 text-muted-foreground font-mono uppercase tracking-widest text-xs">
          Cargando cuotas...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <h1 className="text-3xl font-bold mb-8 text-foreground">
          Próximos Partidos <span className="text-primary text-glow">ATP</span>
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.length === 0 ? (
            <p className="text-muted-foreground">
              No hay partidos disponibles.
            </p>
          ) : (
            matches.slice(0, 9).map((match: any) => {
              const bookmaker = match.bookmakers?.[0];
              const odds = bookmaker?.markets?.[0]?.outcomes || [];
              const homeOdds =
                odds.find((o: any) => o.name === match.home_team)?.price || "-";
              const awayOdds =
                odds.find((o: any) => o.name === match.away_team)?.price || "-";

              return (
                <div
                  key={match.id}
                  className="glass rounded-2xl p-6 hover:border-primary/40 transition-all group"
                >
                  <div className="flex justify-between items-center mb-6 text-[10px] uppercase tracking-widest text-muted-foreground">
                    <span className="text-primary font-bold">ATP Miami</span>
                    <span>
                      {new Date(match.commence_time).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-foreground truncate max-w-[150px]">
                        {match.home_team}
                      </span>
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded font-mono font-bold text-sm">
                        {homeOdds}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-foreground truncate max-w-[150px]">
                        {match.away_team}
                      </span>
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded font-mono font-bold text-sm">
                        {awayOdds}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      const params = new URLSearchParams({
                        playerA: match.home_team,
                        playerB: match.away_team,
                        oddsA: String(homeOdds),
                        oddsB: String(awayOdds),
                      });

                      window.location.href = `/?${params.toString()}`;
                    }}
                    className="w-full py-3 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground transition-all font-bold text-xs uppercase tracking-widest"
                  >
                    Analizar Pronóstico
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
