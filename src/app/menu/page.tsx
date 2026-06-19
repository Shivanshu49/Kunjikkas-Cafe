import type { Metadata } from 'next'
import Menu from '../../views/Menu'

export const metadata: Metadata = {
  title: 'Menu',
  description:
    'Authentic Malabar menu at Kunjikkas Cafe, Al Karama Dubai — biryani, breakfast, curries, fresh juices and snacks. Prices in Dhs (AED).',
}

export default function Page() {
  return <Menu />
}
