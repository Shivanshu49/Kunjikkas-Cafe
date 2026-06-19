import type { Metadata } from 'next'
import Gallery from '../../views/Gallery'

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'A look inside Kunjikkas Cafe — Malabar food, fresh juices and moments from our Al Karama, Dubai kitchen.',
}

export default function Page() {
  return <Gallery />
}
