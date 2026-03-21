"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/lib/favorites-context";
import { Heart, Search, X, Trophy, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

// Top ATP players list for suggestions (actualizado al 21/03/2026)
const TOP_PLAYERS = [
  { name: "Carlos Alcaraz", country: "España", ranking: 1 },
  { name: "Jannik Sinner", country: "Italia", ranking: 2 },
  { name: "Alexander Zverev", country: "Alemania", ranking: 3 },
  { name: "Novak Djokovic", country: "Serbia", ranking: 4 },
  { name: "Felix Auger-Aliassime", country: "Canadá", ranking: 5 },
  { name: "Taylor Fritz", country: "USA", ranking: 6 },
  { name: "Alex de Minaur", country: "Australia", ranking: 7 },
  { name: "Lorenzo Musetti", country: "Italia", ranking: 8 },
  { name: "Ben Shelton", country: "USA", ranking: 9 },
  { name: "Jack Draper", country: "Gran Bretaña", ranking: 10 },
  { name: "Alexander Bublik", country: "Kazajistán", ranking: 11 },
  { name: "Casper Ruud", country: "Noruega", ranking: 12 },
  { name: "Daniil Medvedev", country: "Rusia", ranking: 13 },
  { name: "Alejandro Davidovich Fokina", country: "España", ranking: 14 },
  { name: "Holger Rune", country: "Dinamarca", ranking: 15 },
  { name: "Andrey Rublev", country: "Rusia", ranking: 16 },
  { name: "Jiri Lehecka", country: "Rep. Checa", ranking: 17 },
  { name: "Karen Khachanov", country: "Rusia", ranking: 18 },
  { name: "Jakub Mensik", country: "Rep. Checa", ranking: 19 },
  { name: "Tommy Paul", country: "USA", ranking: 20 },
];

export default function PlayersPage() {
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [searchQuery, setSearchQuery] = useState("");
  const [customPlayer, setCustomPlayer] = useState("");

  const filteredPlayers = TOP_PLAYERS.filter(
    (player) =>
      player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.country.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleAddCustomPlayer = () => {
    if (customPlayer.trim() && !isFavorite(customPlayer.trim())) {
      addFavorite({ name: customPlayer.trim() });
      setCustomPlayer("");
    }
  };

  const toggleFavorite = (player: (typeof TOP_PLAYERS)[0]) => {
    if (isFavorite(player.name)) {
      removeFavorite(player.name);
    } else {
      addFavorite({
        name: player.name,
        country: player.country,
        ranking: player.ranking,
      });
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Jugadores ATP
          </h1>
          <p className="text-muted-foreground">
            Busca jugadores y agregalos a favoritos para acceso rapido en las
            predicciones.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Favorites Section */}
          <div className="lg:col-span-1">
            <div className="glass rounded-xl p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-5 w-5 text-primary fill-primary" />
                <h2 className="text-lg font-semibold text-foreground">
                  Mis Favoritos
                </h2>
              </div>

              {favorites.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">
                  No tienes jugadores favoritos aun. Agrega algunos de la lista
                  o escribe uno personalizado.
                </p>
              ) : (
                <div className="space-y-2">
                  {favorites.map((player) => (
                    <div
                      key={player.name}
                      className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                    >
                      <div>
                        <p className="font-medium text-foreground text-sm">
                          {player.name}
                        </p>
                        {player.country && (
                          <p className="text-xs text-muted-foreground">
                            {player.country}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => removeFavorite(player.name)}
                        className="p-1 hover:bg-destructive/20 rounded transition-colors"
                      >
                        <X className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Custom Player */}
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">
                  Agregar jugador personalizado:
                </p>
                <div className="flex gap-2">
                  <Input
                    placeholder="Nombre del jugador"
                    value={customPlayer}
                    onChange={(e) => setCustomPlayer(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && handleAddCustomPlayer()
                    }
                    className="bg-input border-border text-sm"
                  />
                  <Button
                    size="sm"
                    onClick={handleAddCustomPlayer}
                    disabled={!customPlayer.trim()}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Agregar
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Players List */}
          <div className="lg:col-span-2">
            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar jugador por nombre o pais..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-input border-border"
              />
            </div>

            {/* Top 20 Title */}
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">
                Top 20 ATP
              </h2>
            </div>

            {/* Players Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {filteredPlayers.map((player) => (
                <PlayerCard
                  key={player.name}
                  player={player}
                  isFavorite={isFavorite(player.name)}
                  onToggleFavorite={() => toggleFavorite(player)}
                />
              ))}
            </div>

            {filteredPlayers.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  No se encontraron jugadores con "{searchQuery}"
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Puedes agregar cualquier jugador ATP escribiendo su nombre en
                  favoritos.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface PlayerCardProps {
  player: (typeof TOP_PLAYERS)[0];
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

function PlayerCard({ player, isFavorite, onToggleFavorite }: PlayerCardProps) {
  return (
    <div className="glass rounded-xl p-4 hover:bg-card/80 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          {/* Ranking Badge */}
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 border border-primary/30">
            <span className="text-sm font-bold text-primary">
              #{player.ranking}
            </span>
          </div>

          <div>
            <h3 className="font-semibold text-foreground">{player.name}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {player.country}
            </div>
          </div>
        </div>

        <button
          onClick={onToggleFavorite}
          className={cn(
            "p-2 rounded-lg transition-colors",
            isFavorite
              ? "bg-primary/20 text-primary"
              : "bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground",
          )}
        >
          <Heart className={cn("h-5 w-5", isFavorite && "fill-current")} />
        </button>
      </div>
    </div>
  );
}