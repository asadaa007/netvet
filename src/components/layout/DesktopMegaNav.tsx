import { useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import {
  headerDirectLinks,
  headerMegaGroups,
  routeIdsInMegaGroup,
  type NavMegaGroup,
} from '@/config/navigation'
import { resolveRouteId } from '@/i18n/routes'
import { useI18n } from '@/i18n/useI18n'
import { cn } from '@/lib/utils'

type DesktopMegaNavProps = {
  openGroupId: string | null
  onOpenGroupChange: (groupId: string | null) => void
}

export function DesktopMegaNav({ openGroupId, onOpenGroupChange }: DesktopMegaNavProps) {
  const { t, path } = useI18n()
  const location = useLocation()
  const currentRouteId = resolveRouteId(location.pathname)

  useEffect(() => {
    onOpenGroupChange(null)
  }, [location.pathname, onOpenGroupChange])

  return (
    <ul className="flex items-center gap-1">
      {headerMegaGroups.map((group) => {
        const isActive = currentRouteId
          ? routeIdsInMegaGroup(group).includes(currentRouteId)
          : false
        const isOpen = openGroupId === group.id

        return (
          <li key={group.id}>
            <MegaNavTrigger
              group={group}
              isActive={isActive}
              isOpen={isOpen}
              onToggle={() => onOpenGroupChange(isOpen ? null : group.id)}
            />
          </li>
        )
      })}
      {headerDirectLinks.map(({ routeId, labelKey }) => (
        <li key={routeId}>
          <NavLink
            to={path(routeId)}
            className={({ isActive }) =>
              cn(
                'relative px-4 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'text-heritage-800'
                  : 'text-clinical-600 hover:text-heritage-800',
              )
            }
          >
            {({ isActive }) => (
              <>
                {t(labelKey)}
                {isActive && (
                  <span
                    className="absolute inset-x-4 -bottom-px h-px bg-heritage-700"
                    aria-hidden="true"
                  />
                )}
              </>
            )}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

export function DesktopMegaNavPanel({
  openGroupId,
  onNavigate,
}: {
  openGroupId: string | null
  onNavigate: () => void
}) {
  const group = headerMegaGroups.find((entry) => entry.id === openGroupId)
  if (!group) return null

  return (
    <div className="border-t border-parchment-200 bg-parchment-50 shadow-lg">
      <Container className="py-6">
        <MegaNavPanelContent group={group} onNavigate={onNavigate} />
      </Container>
    </div>
  )
}

function MegaNavTrigger({
  group,
  isActive,
  isOpen,
  onToggle,
}: {
  group: NavMegaGroup
  isActive: boolean
  isOpen: boolean
  onToggle: () => void
}) {
  const { t } = useI18n()

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-haspopup="true"
      onClick={onToggle}
      className={cn(
        'relative inline-flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors',
        isActive || isOpen
          ? 'text-heritage-800'
          : 'text-clinical-600 hover:text-heritage-800',
      )}
    >
      {t(group.labelKey)}
      <ChevronDown
        className={cn('h-4 w-4 transition-transform', isOpen && 'rotate-180')}
        aria-hidden="true"
      />
      {isActive && (
        <span
          className="absolute inset-x-4 -bottom-px h-px bg-heritage-700"
          aria-hidden="true"
        />
      )}
    </button>
  )
}

function MegaNavPanelContent({
  group,
  onNavigate,
}: {
  group: NavMegaGroup
  onNavigate: () => void
}) {
  const { t, path } = useI18n()

  return (
    <div role="region" aria-label={t(group.labelKey)}>
      <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
        {t(group.labelKey)}
      </p>
      <ul
        className={cn(
          'mt-4 grid gap-3',
          group.items.length > 2 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2',
        )}
      >
        {group.items.map((item) => (
          <li key={item.routeId}>
            <Link
              to={path(item.routeId)}
              onClick={onNavigate}
              className="group block border border-parchment-200 bg-white p-4 transition-colors hover:border-heritage-300 hover:bg-parchment-50"
            >
              <span className="block text-sm font-semibold text-heritage-900 group-hover:text-heritage-700">
                {t(item.labelKey)}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-clinical-600">
                {t(item.descriptionKey)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
