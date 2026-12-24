import type { Metadata } from 'next'
import { ReceptionSpacesPage } from '@/components/reception-spaces-page'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/contact'

export const metadata: Metadata = {
  title: 'Reception Spaces | Vivek Ranganath',
  description:
    'Murals, sculptures and spatial artworks created to give reception areas a clear identity, a memorable welcome and an enduring sense of arrival.',
}

export default function ReceptionSpacesRoute() {
  return (
    <>
      <a
        href="#reception-main"
        className="eyebrow sr-only z-[60] bg-charcoal px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Navbar homePath="/" />
      <main id="reception-main">
        <ReceptionSpacesPage />
      </main>
      <Footer homePath="/" />
    </>
  )
}
