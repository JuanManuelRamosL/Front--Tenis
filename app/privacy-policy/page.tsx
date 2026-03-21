"use client";

import { Shield, Eye, Database, Lock, Mail, RefreshCw } from "lucide-react";

const sections = [
  {
    icon: Eye,
    title: "Información que Recopilamos",
    content: [
      {
        subtitle: "Datos de uso",
        text: "Recopilamos información sobre cómo interactuás con el sitio: páginas visitadas, predicciones consultadas, superficie seleccionada y tiempo de sesión. Estos datos son anónimos y se usan exclusivamente para mejorar el servicio.",
      },
      {
        subtitle: "Cookies técnicas",
        text: "Utilizamos cookies estrictamente necesarias para el funcionamiento del sitio (preferencias de superficie, jugadores favoritos guardados localmente). No usamos cookies de seguimiento sin tu consentimiento.",
      },
      {
        subtitle: "Datos que vos ingresás",
        text: "Los nombres de jugadores y cuotas que ingresás en el formulario de predicciones no se almacenan en nuestros servidores. El procesamiento ocurre en tiempo real y los datos no se conservan.",
      },
    ],
  },
  {
    icon: Database,
    title: "Cómo Usamos la Información",
    content: [
      {
        subtitle: "Mejora del modelo predictivo",
        text: "Los datos históricos de partidos ATP (2010–2025) usados en nuestro modelo ELO + XGBoost son datos públicos provistos por fuentes oficiales del circuito ATP. No recopilamos datos personales para entrenar el modelo.",
      },
      {
        subtitle: "Análisis de rendimiento",
        text: "Usamos herramientas de analítica web (como Google Analytics) para entender el tráfico del sitio en forma agregada y mejorar la experiencia de usuario.",
      },
      {
        subtitle: "Publicidad",
        text: "Este sitio puede mostrar anuncios a través de Google AdSense. Google puede usar cookies para mostrar anuncios relevantes según tus visitas previas a este u otros sitios. Podés optar por no recibir publicidad personalizada en las Configuraciones de anuncios de Google.",
      },
    ],
  },
  {
    icon: Lock,
    title: "Protección de Datos",
    content: [
      {
        subtitle: "Seguridad",
        text: "El sitio opera bajo protocolo HTTPS. No almacenamos contraseñas ni datos financieros. Los jugadores favoritos se guardan únicamente en el almacenamiento local de tu navegador (localStorage), nunca en nuestros servidores.",
      },
      {
        subtitle: "Terceros",
        text: "Podemos compartir datos agregados y anonimizados con proveedores de servicios (hosting, analítica). Nunca vendemos datos personales a terceros.",
      },
      {
        subtitle: "Menores de edad",
        text: "Este sitio está dirigido a mayores de 18 años. No recopilamos intencionalmente información de menores. El análisis de valor en apuestas es solo con fines informativos y educativos.",
      },
    ],
  },
  {
    icon: RefreshCw,
    title: "Cookies y Seguimiento",
    content: [
      {
        subtitle: "Google AdSense",
        text: "Google AdSense utiliza cookies para personalizar los anuncios que ves. Podés leer la política de privacidad de Google en policies.google.com/privacy y gestionar tus preferencias en adssettings.google.com.",
      },
      {
        subtitle: "Control de cookies",
        text: "Podés desactivar las cookies en la configuración de tu navegador. Ten en cuenta que esto puede afectar la funcionalidad del sitio, como el guardado de jugadores favoritos.",
      },
    ],
  },
  {
    icon: Mail,
    title: "Tus Derechos",
    content: [
      {
        subtitle: "Acceso y eliminación",
        text: "Tenés derecho a solicitar información sobre los datos que tenemos sobre vos y a solicitar su eliminación. Dado que no recopilamos datos personales identificables, en la práctica esto se limita a los datos de analítica agregada.",
      },
      {
        subtitle: "Contacto",
        text: "Si tenés preguntas sobre esta política o querés ejercer tus derechos, podés contactarnos directamente a través del sitio. Respondemos en un plazo máximo de 30 días.",
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  const lastUpdated = "21 de marzo de 2025";

  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 border border-primary/30">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Política de Privacidad
              </h1>
              <p className="text-sm text-muted-foreground">
                Última actualización: {lastUpdated}
              </p>
            </div>
          </div>

          <div className="glass rounded-xl p-5 border-l-4 border-primary">
            <p className="text-muted-foreground leading-relaxed">
              En{" "}
              <span className="text-foreground font-medium">
                Predicciones ATP
              </span>{" "}
              nos tomamos en serio tu privacidad. Esta política explica qué
              información recopilamos cuando usás nuestro sistema de predicciones
              con IA, ELO por superficie y XGBoost, y cómo la utilizamos. Al usar
              el sitio, aceptás las prácticas descritas aquí.
            </p>
          </div>
        </div>

        {/* Disclaimer apuestas */}
        <div className="glass rounded-xl p-5 mb-8 border border-yellow-500/30 bg-yellow-500/5">
          <p className="text-sm text-muted-foreground leading-relaxed">
            <span className="text-yellow-400 font-semibold">⚠️ Aviso importante:</span>{" "}
            Este sitio ofrece análisis estadístico e informativo de partidos ATP.
            No fomentamos las apuestas ni garantizamos resultados. El análisis de
            valor es solo con fines educativos. Jugá responsablemente.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <div key={section.title} className="glass rounded-xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 border border-primary/30">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <h2 className="text-lg font-semibold text-foreground">
                    {section.title}
                  </h2>
                </div>

                <div className="space-y-4">
                  {section.content.map((item) => (
                    <div key={item.subtitle}>
                      <h3 className="text-sm font-semibold text-foreground mb-1">
                        {item.subtitle}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            Esta política puede actualizarse periódicamente. Te notificaremos
            cambios significativos publicando la nueva versión en esta página con
            la fecha de actualización.
          </p>
        </div>
      </div>
    </div>
  );
}