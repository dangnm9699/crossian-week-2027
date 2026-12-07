import React, { useEffect, useRef, useState } from 'react';
import { PageId } from '../data/events';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [currentPage]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleOutside);
    return () => document.removeEventListener('click', handleOutside);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    setMenuOpen(false);
    setDropdownOpen(false);
    onNavigate(page);
  };

  return (
    <header className="top">
      <div className="wrap">
        <a
          className="logo"
          href="#home"
          aria-label="Crossian Week 2027 home"
          onClick={(e) => go(e, 'home')}
        >
          <img src={`${import.meta.env.BASE_URL}crossian-logo.png`} alt="Crossian" />
        </a>

        <button
          type="button"
          className="burger"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((prev) => !prev);
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        <nav
          ref={navRef}
          className={`tnav${menuOpen ? ' open' : ''}`}
          aria-label="Main navigation"
        >
          <a
            href="#home"
            className={currentPage === 'home' ? 'on' : undefined}
            onClick={(e) => go(e, 'home')}
          >
            Home
          </a>

          <div className={`tdd${dropdownOpen ? ' open' : ''}`}>
            <a
              href="#events"
              className={currentPage !== 'home' ? 'on' : undefined}
              onClick={(e) => {
                if (window.innerWidth <= 820) {
                  e.preventDefault();
                  e.stopPropagation();
                  setDropdownOpen((prev) => !prev);
                } else {
                  go(e, 'events');
                }
              }}
            >
              Upcoming Events{' '}
              <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
                <path
                  d="M1 1l4 4 4-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </a>
            <div className="tmenu">
              <div>
                <a href="#onboarding" onClick={(e) => go(e, 'onboarding')}>
                  <small>Thu 21 Jan</small>Culture Onboarding
                </a>
                <a href="#townhall" onClick={(e) => go(e, 'townhall')}>
                  <small>Fri 22 Jan</small>Town Hall Q1
                </a>
                <a href="#gala" onClick={(e) => go(e, 'gala')}>
                  <small>Sat 23 Jan</small>Employee Appreciation Gala
                </a>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
