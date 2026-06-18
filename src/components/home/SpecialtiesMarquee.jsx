import Marquee from '../ui/Marquee.jsx'

const SPECIALTIES = [
  'Beef Biryani',
  'Karak Chai',
  'Fresh Juices',
  'Idiyappam & Muttakkari',
  'Pothichoru',
  'Beef Palli Curry',
  'Pazham Pori',
  'Sulaimani',
  'Ghee Rice',
  'Chatti Choru',
]

export default function SpecialtiesMarquee() {
  return (
    <section className="border-y border-cream-300/70 bg-cream-50 py-6" aria-label="Our specialties">
      <Marquee items={SPECIALTIES} tone="dark" />
    </section>
  )
}
