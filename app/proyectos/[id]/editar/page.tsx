import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { AppShell } from '@/components/app-shell'
import { ObraForm } from '@/components/proyectos/obra-form'
import { getObra, obras } from '@/lib/proyectos-data'

export function generateStaticParams() {
  return obras.map((o) => ({ id: o.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const obra = getObra(id)
  return {
    title: obra ? `Editar ${obra.clave} | DEMASBE` : 'Editar obra | DEMASBE',
  }
}

export default async function EditarObraPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const obra = getObra(id)
  if (!obra) notFound()

  return (
    <AppShell>
      <ObraForm obra={obra} />
    </AppShell>
  )
}
