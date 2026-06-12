import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { AppShell } from '@/components/app-shell'
import { ObraDetailLoader } from '@/components/proyectos/obra-detail-loader'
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
    title: obra ? `${obra.clave} · ${obra.nombre} | DEMASBE` : 'Obra | DEMASBE',
  }
}

export default async function ObraDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const obra = getObra(id)
  if (!obra) notFound()

  return (
    <AppShell>
      <ObraDetailLoader obra={obra} />
    </AppShell>
  )
}
