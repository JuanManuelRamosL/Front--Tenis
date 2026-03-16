"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useFavorites } from "@/lib/favorites-context"
import { User, Heart, TrendingUp, Settings, LogIn, X } from "lucide-react"

export default function ProfilePage() {
  const { favorites, removeFavorite } = useFavorites()
  const [isLoggedIn] = useState(false) // This would come from auth state

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-2xl p-8 text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/20 border border-primary/30 mb-6">
              <User className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Inicia sesion para ver tu perfil
            </h1>
            <p className="text-muted-foreground mb-6">
              Accede a tu cuenta para guardar predicciones, ver estadisticas y mas.
            </p>
            <Link href="/login">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-green">
                <LogIn className="h-4 w-4 mr-2" />
                Iniciar Sesion
              </Button>
            </Link>

            {/* Show favorites even without login */}
            {favorites.length > 0 && (
              <div className="mt-8 pt-8 border-t border-border text-left">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Heart className="h-5 w-5 text-primary" />
                  Tus Jugadores Favoritos
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Estos favoritos estan guardados localmente. Inicia sesion para sincronizarlos en la nube.
                </p>
                <div className="space-y-2">
                  {favorites.map((player) => (
                    <div
                      key={player.name}
                      className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                    >
                      <div>
                        <p className="font-medium text-foreground text-sm">{player.name}</p>
                        {player.country && (
                          <p className="text-xs text-muted-foreground">{player.country}</p>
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
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Logged in view (placeholder for future implementation)
  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="glass rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
              <User className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Usuario Demo</h1>
              <p className="text-muted-foreground">usuario@ejemplo.com</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <StatCard icon={<TrendingUp className="h-5 w-5" />} label="Predicciones" value="0" />
          <StatCard icon={<Heart className="h-5 w-5" />} label="Favoritos" value={favorites.length.toString()} />
          <StatCard icon={<Settings className="h-5 w-5" />} label="Aciertos" value="0%" />
        </div>

        {/* Settings */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Configuracion</h2>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="displayName" className="text-foreground">Nombre</Label>
              <Input
                id="displayName"
                defaultValue="Usuario Demo"
                className="bg-input border-border"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">Email</Label>
              <Input
                id="email"
                type="email"
                defaultValue="usuario@ejemplo.com"
                className="bg-input border-border"
                disabled
              />
            </div>

            <div className="pt-4 flex gap-3">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Guardar Cambios
              </Button>
              <Button variant="outline" className="border-border hover:bg-secondary">
                Cerrar Sesion
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </div>
    </div>
  )
}
