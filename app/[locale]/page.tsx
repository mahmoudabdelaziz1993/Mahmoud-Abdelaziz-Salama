
import type { Metadata } from 'next'
import Portfolio from '../components/portfolio'

type Props = {
  params: {
    locale: string
  }
}

export const metadata: Metadata = {
  title: 'Mahmoud Abdelaziz Salama — Frontend Developer',
  description: 'Independent frontend developer building bold, thoughtful, and accessible digital experiences.',
  openGraph: {
    title: 'Mahmoud Abdelaziz Salama — Frontend Developer',
    description: 'Bold, thoughtful digital experiences for the web.',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PhotoshopExtension_Image-UiLitKeyaCcYBK6HVSmCYqtTv3AEuw.png'],
  },
}

export default function Home({ params: { locale } }: Props) {
  return <Portfolio locale={locale} />
}
