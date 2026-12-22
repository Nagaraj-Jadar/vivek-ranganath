import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArtworkCategoryPage } from '@/components/artwork-category-page'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/contact'
import { artworkCategories } from '@/data/site'

export function generateStaticParams() {
  return artworkCategories.map((category) => ({ slug: category.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const category = artworkCategories.find((item) => item.slug === slug)
  if (!category) return {}

  return {
    title: `${category.name} | Vivek Ranganath`,
    description: category.description,
  }
}

export default async function ArtworkRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = artworkCategories.find((item) => item.slug === slug)
  if (!category) notFound()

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
