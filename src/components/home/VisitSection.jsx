import { MapPin, Phone, Navigation, Clock } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import DiamondMark from '../ui/DiamondMark.jsx'
import { contact, hours } from '../../data/site.js'

export default function VisitSection() {
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapsQuery)}`

  return (
    <section className="section">
      <div className="container-px">
        <Reveal className="overflow-hidden rounded-[2rem] shadow-deep ring-1 ring-teal-900/10">
          <div className="grid lg:grid-cols-2">
            {/* Info */}
            <div className="grain relative overflow-hidden bg-teal-radial p-8 text-cream-50 sm:p-12">
              <DiamondMark className="absolute -right-8 -top-8 h-40 w-40 text-cream-50/[0.05]" />
              <span className="eyebrow !text-gold-400">Come say hello</span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-balance sm:text-4xl">
                Find us in the heart of Al Karama
              </h2>

              <ul className="mt-8 space-y-5">
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-gold-400" />
                  <div>
                    <p className="font-semibold text-cream-50">{contact.addressLine}</p>
                    <p className="text-sm text-cream-100/70">{contact.country}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-0.5 h-6 w-6 shrink-0 text-gold-400" />
                  <div className="space-y-0.5 text-sm">
                    {hours.map((h) => (
                      <p key={h.days} className="text-cream-100/80">
                        <span className="font-semibold text-cream-50">{h.days}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-0.5 h-6 w-6 shrink-0 text-gold-400" />
                  <a href={`tel:${contact.phoneHref}`} className="font-semibold text-cream-50 hover:text-gold-300">
                    {contact.phoneDisplay}
                  </a>
                </li>
              </ul>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button variant="gold" href={directions}>
                  <Navigation className="h-4 w-4" /> Get Directions
                </Button>
                <Button variant="ghostLight" href={`tel:${contact.phoneHref}`}>
                  <Phone className="h-4 w-4" /> Call Us
                </Button>
              </div>
            </div>

            {/* Map */}
            <div className="min-h-[340px] bg-cream-200">
              <iframe
                title={`Map to ${contact.mapsQuery}`}
                src={contact.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full grayscale-[0.2]"
                style={{ border: 0 }}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
