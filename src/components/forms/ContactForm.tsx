import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Loader2, Mail, Send } from 'lucide-react'
import { motion } from 'framer-motion'
import { Input, Select, Textarea } from '@/components/ui/FormField'
import { Button } from '@/components/ui/Button'
import {
  createContactReasons,
  createContactSchema,
  type ContactFormValues,
} from '@/lib/schemas'
import { buildContactMailto, getContactEmail } from '@/lib/contactRouting'
import { openMailto } from '@/lib/openMailto'
import { siteConfig } from '@/config/site'
import { useI18n } from '@/i18n/useI18n'

export function ContactForm() {
  const { t } = useI18n()
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const contactSchema = useMemo(() => createContactSchema(t), [t])
  const contactReasons = useMemo(() => createContactReasons(t), [t])

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
  })

  const selectedReason = watch('reason')
  const routingEmail = selectedReason
    ? getContactEmail(selectedReason)
  : undefined

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitError(null)
    await new Promise((resolve) => setTimeout(resolve, 300))

    const mailto = buildContactMailto(data, t, {
      reason: contactReasons.find((r) => r.value === data.reason)?.label,
    })

    const opened = openMailto(mailto)
    if (!opened) {
      setSubmitError(
        t('forms.contact.submitError', {
          email: getContactEmail(data.reason),
        }),
      )
      return
    }

    setSubmitted(true)
    reset()
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center border border-parchment-200 bg-parchment-100 p-10 text-center"
        role="status"
      >
        <span className="flex h-16 w-16 items-center justify-center bg-heritage-700 text-parchment-50">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold text-heritage-900">
          {t('forms.contact.successTitle')}
        </h3>
        <p className="mt-2 max-w-sm text-clinical-600">
          {t('forms.contact.successBody')}
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setSubmitted(false)}
        >
          {t('forms.contact.sendAnother')}
        </Button>
      </motion.div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="ds-form-shell"
    >
      <p className="mb-6 flex items-start gap-3 border-l-2 border-heritage-400 bg-parchment-100 px-4 py-3 text-sm text-clinical-700">
        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-heritage-600" aria-hidden="true" />
        <span>
          {t('forms.contact.routingNote', {
            email: routingEmail ?? siteConfig.emails.general,
          })}
        </span>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label={t('forms.contact.name')}
          required
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          label={t('forms.contact.email')}
          type="email"
          required
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label={t('forms.contact.phone')}
          type="tel"
          autoComplete="tel"
          placeholder={t('forms.contact.phoneOptional')}
          error={errors.phone?.message}
          {...register('phone')}
        />
        <Select
          label={t('forms.contact.reason')}
          required
          placeholder={t('forms.contact.reasonPlaceholder')}
          options={contactReasons.map((r) => ({
            value: r.value,
            label: r.label,
          }))}
          error={errors.reason?.message}
          {...register('reason')}
        />
      </div>

      <div className="mt-5">
        <Textarea
          label={t('forms.contact.message')}
          required
          rows={5}
          placeholder={t('forms.contact.messagePlaceholder')}
          error={errors.message?.message}
          {...register('message')}
        />
      </div>

      {submitError && (
        <p role="alert" className="mt-5 text-sm font-medium text-red-600">
          {submitError}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="mt-6 w-full sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            {t('forms.contact.sending')}
          </>
        ) : (
          <>
            <Send className="h-5 w-5" aria-hidden="true" />
            {t('forms.contact.submit')}
          </>
        )}
      </Button>
    </form>
  )
}
