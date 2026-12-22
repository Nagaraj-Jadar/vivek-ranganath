import type { Metadata } from 'next'
import { ArtworkCategoryPage } from '@/components/artwork-category-page'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/contact'
import { artworkCategories } from '@/data/site'

export const metadata: Metadata = {
  title: 'Canvas Paintings | Vivek Ranganath',
  description: 'Original canvas paintings by Vivek Ranganath, exploring texture, gesture, color and contemporary artistic expression.',
}

export default function CanvasPaintingsRoute() {
  const category = artworkCategories.find((item) => item.slug === 'canvas-paintings')

  if (!category) return null

  return (
    <>
      <a
        href="#artwork-main"
        className="eyebrow sr-only z-[60] bg-charcoal px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Navbar homePath="/" />
      <main id="artwork-main">
        <ArtworkCategoryPage category={category} />
      </main>
      <Footer homePath="/" />
    </>
  )
}
