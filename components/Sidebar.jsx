import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const STORAGE_KEY = 'nk:sidebar-open';
const DESKTOP = '(min-width: 768px)';

/* --- ícones --- */
const Icon = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const icons = {
  home: <path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  checklist: <path d="m4 7 2 2 3-3M4 17l2 2 3-3M13 7h7M13 17h7" />,
  file: <path d="M6 3h8l4 4v14H6zM14 3v4h4" />,
  panel: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M9 4v16" />
    </>
  ),
};

/* --- estado --- */
const readPreference = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'false';
  } catch {
    return true;
  }
};

const useSidebar = () => {
  const [isDesktop, setIsDesktop] = useState(() => matchMedia(DESKTOP).matches);
  const [desktopOpen, setDesktopOpen] = useState(readPreference);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const open = isDesktop ? desktopOpen : mobileOpen;
  const toggle = () =>
    isDesktop ? setDesktopOpen((v) => !v) : setMobileOpen((v) => !v);

  useEffect(() => {
    const media = matchMedia(DESKTOP);
    const onChange = (e) => {
      setIsDesktop(e.matches);
      setMobileOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(desktopOpen));
    } catch {}
  }, [desktopOpen]);

  // no celular, fecha ao trocar de página
  useEffect(() => setMobileOpen(false), [pathname]);

  // Ctrl/Cmd + B alterna; Esc fecha no celular
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, select, [contenteditable]'))
        return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        toggle();
      }
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isDesktop]);

  return { open, toggle, isDesktop, close: () => setMobileOpen(false) };
};

/* --- componente --- */
const focusRing =
  'outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70';

export default function Sidebar({ items, title = 'NK.UI' }) {
  const { open, toggle, isDesktop, close } = useSidebar();

  // textos somem com fade, sem quebrar linha durante a animação
  const fade = `whitespace-nowrap transition-opacity duration-200 motion-reduce:transition-none ${
    open ? 'opacity-100' : 'opacity-0'
  }`;

  return (
    // reserva o espaço no layout; no celular o painel aberto fica por cima
    <div
      className={`relative shrink-0 h-[100dvh] w-[68px] transition-[width] duration-200 motion-reduce:transition-none ${
        open ? 'md:w-64' : ''
      }`}
    >
      {!isDesktop && open && (
        <div className="fixed inset-0 z-30 bg-black/60" onClick={close} />
      )}

      <aside
        className={`absolute inset-y-0 left-0 z-40 flex flex-col overflow-hidden bg-[var(--ogx-0)] border-r border-white/[0.07] text-slate-400 transition-[width] duration-200 motion-reduce:transition-none ${
          open ? 'w-64' : 'w-[68px]'
        }`}
      >
        <div className="flex items-center h-16 px-3 shrink-0">
          {/* fechada: o logo vira o botão de abrir */}
          <button
            type="button"
            onClick={open ? undefined : toggle}
            tabIndex={open ? -1 : 0}
            aria-label={open ? undefined : 'Expandir menu'}
            title={open ? undefined : 'Expandir menu (Ctrl+B)'}
            className={`group grid place-items-center w-11 h-11 shrink-0 rounded-xl ${focusRing} ${
              open ? 'cursor-default' : 'hover:bg-white/5'
            }`}
          >
            <span
              className={`grid place-items-center w-8 h-8 rounded-lg bg-amber-400 text-[var(--ogx-0)] text-xs font-bold ${
                open ? '' : 'group-hover:hidden group-focus-visible:hidden'
              }`}
            >
              NK
            </span>
            {!open && (
              <span className="hidden group-hover:block group-focus-visible:block text-slate-100">
                <Icon>{icons.panel}</Icon>
              </span>
            )}
          </button>

          <span className={`ml-2 flex-1 font-bold text-slate-100 ${fade}`}>
            {title}
          </span>

          {open && (
            <button
              type="button"
              onClick={toggle}
              aria-label="Recolher menu"
              title="Recolher menu (Ctrl+B)"
              className={`grid place-items-center w-9 h-9 shrink-0 rounded-lg hover:bg-white/5 hover:text-slate-100 ${focusRing}`}
            >
              <Icon>{icons.panel}</Icon>
            </button>
          )}
        </div>

        <nav
          aria-label="Principal"
          className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-2 space-y-1"
        >
          {items.map(({ path, label, icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              title={label}
              className={({ isActive }) =>
                `flex items-center h-11 rounded-xl transition-colors ${focusRing} ${
                  isActive
                    ? 'bg-[var(--ogx-2)] text-amber-300'
                    : 'hover:bg-white/5 hover:text-slate-100'
                }`
              }
            >
              <span className="grid place-items-center w-11 shrink-0">
                <Icon>{icon ?? icons.file}</Icon>
              </span>
              <span
                className={`flex-1 min-w-0 ml-1 pr-3 text-sm overflow-hidden text-ellipsis ${fade}`}
              >
                {label}
              </span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </div>
  );
}