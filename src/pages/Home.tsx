import { Seo } from '@/components/seo/Seo'
import { HeroOpening } from '@/components/sections/HeroOpening'
import { TimelineSpine } from '@/components/sections/TimelineSpine'
import { ClinicTriptych } from '@/components/sections/ClinicTriptych'
import { ImagingShowcase } from '@/components/sections/ImagingShowcase'
import { FounderStory } from '@/components/sections/FounderStory'
import { SpecialistRows } from '@/components/sections/SpecialistRows'
import { ServiceIndex } from '@/components/sections/ServiceIndex'
import { FaqSection } from '@/components/sections/FaqSection'
import { siteConfig } from '@/config/site'
import { organization } from '@/data/netvet'
import {
  faqSchemaFromNetvet,
  veterinaryBusinessSchema,
} from '@/lib/structuredData'
import { faqs } from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'

export default function Home() {
  const { locale, nt } = useI18n()

  return (
    <>
      <Seo
        title={siteConfig.name}
        description={nt(organization.description)}
        jsonLd={[veterinaryBusinessSchema(), faqSchemaFromNetvet(faqs, locale)]}
      />
      <HeroOpening />
      <TimelineSpine />
      <ClinicTriptych />
      <ImagingShowcase />
      <FounderStory />
      <SpecialistRows />
      <ServiceIndex />
      <FaqSection />
    </>
  )
}
