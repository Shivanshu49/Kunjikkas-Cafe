import type { Metadata } from 'next'
import About from '../../views/About'

export const metadata: Metadata = {
  title: 'About',
  description:
    'The story of Kunjikkas Cafe — bringing the authentic taste of Malabar to Al Karama, Dubai. Traditional recipes, fresh ingredients, made with love.',
}

export default function Page() {
  return <About />
}
