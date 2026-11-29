import { prisma } from '@/lib/prisma'
import Header from '@/components/loja/Header'
import Footer from '@/components/loja/Footer'
import MetaPixel from '@/components/loja/MetaPixel'
import WhatsAppFlutuante from '@/components/loja/WhatsAppFlutuante'

export const dynamic = 'force-dynamic'

async function getSiteConfig() {
  try {
    const [logoRow, nomeRow, waRow, waMsgRow] = await Promise.all([
      prisma.siteConfig.findUnique({ where: { key: 'logo_url' } }),
      prisma.siteConfig.findUnique({ where: { key: 'site_nome' } }),
      prisma.siteConfig.findUnique({ where: { key: 'whatsapp_numero' } }),
      prisma.siteConfig.findUnique({ where: { key: 'whatsapp_mensagem' } }),
    ])
    return {
      logoUrl:  logoRow?.value  || undefined,
      siteNome: nomeRow?.value  || 'Minha Loja',
      whatsapp: waRow?.value    || undefined,
      whatsappMsg: waMsgRow?.value || undefined,
    }
  } catch {
    return { logoUrl: undefined, siteNome: 'Minha Loja', whatsapp: undefined, whatsappMsg: undefined }
  }
}

export async function generateMetadata() {
  const { siteNome } = await getSiteConfig()
  return {
    title: {
      default:  `${siteNome} - Sua Loja Online`,
      template: `%s | ${siteNome}`,
    },
    description: `Compre online com segurança em ${siteNome}. Entrega para todo o Brasil.`,
  }
}

export default async function LojaLayout({ children }: { children: React.ReactNode }) {
  const { logoUrl, siteNome, whatsapp, whatsappMsg } = await getSiteConfig()
  return (
    <div className="flex flex-col min-h-screen">
      <MetaPixel />
      <Header logoUrl={logoUrl} siteNome={siteNome} />
      <main className="flex-1 bg-gazin-bg">
        {children}
      </main>
      <Footer siteNome={siteNome} />
      <WhatsAppFlutuante numero={whatsapp} mensagem={whatsappMsg} />
    </div>
  )
}
