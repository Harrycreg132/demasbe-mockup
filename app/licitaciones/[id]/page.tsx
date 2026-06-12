import { notFound } from 'next/navigation'
import { AppShell } from '@/components/app-shell'
import { LicitacionDetail } from '@/components/comercial/licitacion-detail'
import { getLicitacion, licitaciones } from '@/lib/comercial-data'

export function generateStaticParams() {
  return licitaciones.map((l) => ({ id: l.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const lic = getLicitacion(id)
  return {
    title: lic ? `${lic.numero} · ${lic.obra} | DEMASBE` : 'Licitación | DEMASBE',
  }
}

export default async function LicitacionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const lic = getLicitacion(id)
  if (!lic) notFound()

  return (
    <AppShell>
      <LicitacionDetail lic={lic} />
    </AppShell>
  )
}
