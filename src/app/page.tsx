import { HeroSection }      from '@/components/sections/HeroSection'
import { CategoriesSection } from '@/components/sections/CategoriesSection'
import { FeaturedSection }   from '@/components/sections/FeaturedSection'
import { BrandSection }      from '@/components/sections/BrandSection'
import { CTASection }        from '@/components/sections/CTASection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedSection />
      <BrandSection />
      <CTASection />
    </>
  )
}