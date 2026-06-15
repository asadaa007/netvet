import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import { Logo } from './Logo'
import { EmergencyBar } from './EmergencyBar'
import { useI18n } from '@/i18n/useI18n'
import { cn } from '@/lib/utils'
import { DesktopMegaNav, DesktopMegaNavPanel } from './DesktopMegaNav'
import { MobileNavMenu } from './MobileNavMenu'

export function Header() {
  const { t, path } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openMegaGroupId, setOpenMegaGroupId] = useState<string | null>(null)
  const megaNavRef = useRef<HTMLDivElement>(null)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    if (!openMegaGroupId) return

    const onPointerDown = (event: MouseEvent) => {
      if (!megaNavRef.current?.contains(event.target as Node)) {
        setOpenMegaGroupId(null)
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMegaGroupId(null)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openMegaGroupId])

  return (
    <header className="sticky top-0 z-50">
      <EmergencyBar />
      <div
        ref={megaNavRef}
        className={cn(
          'border-b transition-colors duration-200',
          scrolled || menuOpen || openMegaGroupId
            ? 'border-parchment-200 bg-parchment-50/95 backdrop-blur-sm'
            : 'border-transparent bg-parchment-50',
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-[var(--header-height)]">
          <Logo />

          <nav aria-label={t('common.primaryNav')} className="hidden lg:block">
            <DesktopMegaNav
              openGroupId={openMegaGroupId}
              onOpenGroupChange={setOpenMegaGroupId}
            />
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <LanguageSwitcher />
            <ButtonLink to={path('appointment')} size="sm">
              {t('common.requestAppointment')}
            </ButtonLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-clinical-700 hover:bg-parchment-100"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t('common.closeMenu') : t('common.openMenu')}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>

        <div className="hidden lg:block">
          <DesktopMegaNavPanel
            openGroupId={openMegaGroupId}
            onNavigate={() => setOpenMegaGroupId(null)}
          />
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto border-b border-parchment-200 bg-parchment-50 lg:hidden"
          >
            <Container className="flex flex-col">
              <MobileNavMenu onNavigate={closeMenu} />
              <div className="border-t border-parchment-200 px-4 py-4">
                <ButtonLink
                  to={path('appointment')}
                  onClick={closeMenu}
                  className="w-full"
                >
                  {t('common.requestAppointment')}
                </ButtonLink>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
