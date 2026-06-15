import { Link, useParams } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { Section } from '@/components/ui/Section'
import { DoctorProfilePanel } from '@/components/sections/doctors/DoctorProfilePanel'
import {
  getDoctorBySlug,
  getDoctorPrimaryContact,
  getDoctorRole,
} from '@/data/netvet'
import { breadcrumbSchema, physicianSchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function DoctorProfile() {
  const { slug } = useParams<{ slug: string }>()
  const { t, nt, path, doctorPath, locale } = useI18n()

  const doctor = slug ? getDoctorBySlug(slug) : undefined

  if (!doctor) {
    return (
      <>
        <Seo
          title={t('pages.doctorProfile.notFound.seo.title')}
          description={t('pages.doctorProfile.notFound.seo.description')}
        />
        <PageMasthead
          label={t('nav.team')}
          title={t('pages.doctorProfile.notFound.title')}
          description={t('pages.doctorProfile.notFound.body')}
          breadcrumbs={[
            { label: t('nav.home'), href: path('home') },
            { label: t('nav.team'), href: path('team') },
          ]}
        />
        <Section tone="default">
          <Link
            to={path('team')}
            className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
          >
            {t('pages.doctorProfile.backToTeam')}
          </Link>
        </Section>
      </>
    )
  }

  const role = getDoctorRole(doctor, locale)
  const contact = getDoctorPrimaryContact(doctor)
  const bioExcerpt = doctor.bio ? nt(doctor.bio).slice(0, 160) : role
  const profilePath = doctorPath(doctor.slug)

  return (
    <>
      <Seo
        title={t('pages.doctorProfile.seo.title', { name: doctor.name })}
        description={t('pages.doctorProfile.seo.description', {
          name: doctor.name,
          role,
          bio: bioExcerpt,
        })}
        jsonLd={[
          breadcrumbSchema([
            { name: t('nav.home'), path: path('home') },
            { name: t('nav.team'), path: path('team') },
            { name: doctor.name, path: profilePath },
          ]),
          physicianSchema(
            {
              name: doctor.name,
              role,
              bio: doctor.bio ? nt(doctor.bio) : undefined,
              image: doctor.image,
              phone: contact?.value,
              email: doctor.contacts.find((c) => c.type === 'email')?.value,
            },
            profilePath,
          ),
        ]}
      />
      <PageMasthead
        label={
          doctor.credentials
            ? `${doctor.title} · ${nt(doctor.credentials)}`
            : doctor.title
        }
        title={doctor.name}
        description={role}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('nav.team'), href: path('team') },
          { label: doctor.name },
        ]}
        tone="heritage"
      />
      <DoctorProfilePanel doctor={doctor} />
    </>
  )
}
