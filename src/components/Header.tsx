import { useCallback, useEffect, useRef, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import mythriLogo from '../assets/logo.png'
import '../css/Header.css'
import { navigationItems } from '../data/navigation'
import type { NavigationItem } from '../types/navigation'

type MenuItemProps = {
  item: NavigationItem
  path: string[]
  openPath: string[]
  setOpenPath: Dispatch<SetStateAction<string[]>>
  closeMenus: () => void
}

function MenuItem({
  item,
  path,
  openPath,
  setOpenPath,
  closeMenus,
}: MenuItemProps) {
  const hasChildren = Boolean(item.children?.length)
  const isOpen = path.every((id, index) => openPath[index] === id)

  const toggleMenu = () => {
    setOpenPath((current) =>
      isOpen && current.length === path.length ? path.slice(0, -1) : path,
    )
  }
  const controlClassName =
    path.length > 1
      ? 'nav-control nav-control--nested'
      : 'nav-control nav-control--top'

  return (
    <li
      className={[
        'nav-item',
        hasChildren ? 'nav-item--has-children' : '',
        path.length > 1 ? 'nav-item--nested' : '',
        isOpen ? 'is-open' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      key={item.id}
      onMouseEnter={() => {
        if (hasChildren) setOpenPath(path)
      }}
    >
      {hasChildren ? (
        <button
          aria-expanded={isOpen}
          aria-haspopup="true"
          className={`${controlClassName}${isOpen ? ' is-active' : ''}`}
          onClick={toggleMenu}
          onFocus={() => setOpenPath(path)}
          type="button"
        >
          <span>{item.label}</span>
          <svg
            aria-hidden="true"
            className="chevron-icon"
            viewBox="0 0 16 16"
          >
            <path d="m4 6 4 4 4-4" />
          </svg>
        </button>
      ) : (
        <a className={`nav-control nav-link${path.length > 1 ? ' nav-link--nested' : ''}`} href={item.href} onClick={closeMenus}>
          {item.label}
        </a>
      )}
      {hasChildren && (
        <ul aria-label={`${item.label} submenu`} className="nav-submenu">
          {item.children?.map((child) => (
            <MenuItem
              closeMenus={closeMenus}
              item={child}
              key={child.id}
              openPath={openPath}
              path={[...path, child.id]}
              setOpenPath={setOpenPath}
            />
          ))}
        </ul>
      )}
    </li>
  )
}

function Header() {
  const [openPath, setOpenPath] = useState<string[]>([])
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileToggleRef = useRef<HTMLButtonElement>(null)

  const closeMenus = useCallback(() => {
    setOpenPath([])
    setMobileOpen(false)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenus()
        mobileToggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [closeMenus])

  return (
    <header
      className="site-header sticky top-0 z-20 border-b border-mythri-deep/10 bg-white/95 shadow-[0_8px_26px_rgba(0,52,149,0.06)] backdrop-blur-lg"
      id="home"
    >
      <div className="mx-auto flex min-h-[100px] w-full max-w-[1600px] items-center gap-[18px] px-7 py-2.5 max-[1199px]:min-h-[84px] max-[1199px]:justify-between max-[1199px]:px-[22px] max-[1199px]:py-2 max-[520px]:min-h-[76px] max-[520px]:px-4">
        <a
          aria-label="Mythri DigiTech Solutions home"
          className="inline-flex shrink-0 items-center"
          href="#home"
          onClick={closeMenus}
        >
          <img
            alt="Mythri DigiTech Solutions Private Limited"
            className="block h-auto w-[118px] max-[1199px]:w-[98px] max-[520px]:w-[86px]"
            src={mythriLogo}
          />
        </a>

        <button
          aria-controls="primary-navigation"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          className="mobile-menu-toggle ml-auto hidden size-11 place-items-center rounded-xl border border-mythri-deep/15 bg-white text-mythri-deep max-[1199px]:grid max-[520px]:size-10"
          onClick={() => {
            setMobileOpen((isOpen) => !isOpen)
            setOpenPath([])
          }}
          ref={mobileToggleRef}
          type="button"
        >
          {mobileOpen ? (
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          )}
        </button>

        <nav
          aria-label="Main navigation"
          className={`main-navigation min-w-0 flex-1${mobileOpen ? ' is-mobile-open' : ''}`}
          id="primary-navigation"
          onMouseLeave={() => setOpenPath([])}
        >
          <ul className="nav-list m-0 flex list-none items-center justify-center gap-px p-0 max-[1199px]:grid max-[1199px]:gap-0 max-[1199px]:px-[18px] max-[1199px]:py-[14px] max-[520px]:px-3">
            {navigationItems.map((item) => (
              <MenuItem
                closeMenus={closeMenus}
                item={item}
                key={item.id}
                openPath={openPath}
                path={[item.id]}
                setOpenPath={setOpenPath}
              />
            ))}
          </ul>
        </nav>

        <a
          className="login-link inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-[10px] border border-mythri-blue/20 bg-white px-[14px] text-[13px] font-bold text-mythri-deep no-underline transition hover:-translate-y-px hover:border-mythri-blue hover:bg-[#f0f7ff] max-[1199px]:min-h-10 max-[1199px]:px-3 max-[520px]:min-h-[38px] max-[520px]:gap-[5px] max-[520px]:px-[9px] max-[520px]:text-xs"
          href="#login"
        >
          Login
          <svg aria-hidden="true" viewBox="0 0 20 20">
            <path d="M11 3h6v6M17 3 9 11M15 11v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
          </svg>
        </a>
      </div>
    </header>
  )
}

export default Header
