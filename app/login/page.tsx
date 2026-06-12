import { LoginForm } from '@/components/login-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Iniciar Sesión | DEMASBE',
  description: 'Acceso a la plataforma de gestión integral de obra DEMASBE.',
}

export default function LoginPage() {
  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      {/* Panel de marca */}
      <section className="relative hidden flex-col justify-between overflow-hidden bg-sidebar p-10 text-sidebar-foreground lg:flex">
        <div className="flex items-center gap-2.5">
          <span className="text-lg font-bold tracking-tight">DEMASBE</span>
        </div>

        <div className="relative z-10 max-w-md">
          <p className="text-sm font-medium text-sidebar-primary">
            Infraestructura · Ductos · Plataformas Industriales
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold leading-tight">
            Control físico-financiero de cada obra, en un solo lugar.
          </h2>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-sidebar-foreground/70">
            Avance real vs. presupuesto vs. estimado vs. facturado. La
            plataforma interna que integra obra, calidad, SSPA, suministro y
            finanzas para el sector industrial y energético.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-4">
            {[
              { k: '+25', v: 'Obras gestionadas' },
              { k: 'PEMEX·CFE', v: 'Clientes' },
              { k: '99.9%', v: 'Disponibilidad' },
            ].map((s) => (
              <div key={s.v}>
                <dt className="text-xl font-bold text-sidebar-primary">
                  {s.k}
                </dt>
                <dd className="text-xs text-sidebar-foreground/60">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="relative z-10 text-xs text-sidebar-foreground/50">
          Villahermosa, Tabasco · México
        </p>

        {/* Acento decorativo sutil */}
        <div
          aria-hidden
          className="absolute -right-24 -bottom-24 size-80 rounded-full bg-sidebar-primary/10 blur-3xl"
        />
      </section>

      {/* Formulario */}
      <section className="flex items-center justify-center p-6 sm:p-10">
        <LoginForm />
      </section>
    </main>
  )
}
