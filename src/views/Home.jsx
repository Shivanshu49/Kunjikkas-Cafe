'use client'

import Page from '../components/layout/Page.jsx'
import Hero from '../components/home/Hero.jsx'
import SpecialtiesMarquee from '../components/home/SpecialtiesMarquee.jsx'
import StorySection from '../components/home/StorySection.jsx'
import FeaturedDishes from '../components/home/FeaturedDishes.jsx'
import GalleryTeaser from '../components/home/GalleryTeaser.jsx'
import VideoFeature from '../components/home/VideoFeature.jsx'
import VisitSection from '../components/home/VisitSection.jsx'

export default function Home() {
  return (
    <Page
      title=""
      description="Kunjikkas Cafe in Al Karama, Dubai — authentic Malabar flavours. Slow-cooked biryani, fresh-pressed juices, traditional breakfast and karak chai. The Taste of Malabar."
    >
      <Hero />
      <SpecialtiesMarquee />
      <StorySection />
      <FeaturedDishes />
      <GalleryTeaser />
      <VideoFeature />
      <VisitSection />
    </Page>
  )
}
