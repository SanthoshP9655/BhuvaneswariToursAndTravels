"use client";

import { useEffect, useRef, useState } from "react";

type MobileNavigationProps = {
  whatsappUrl: string;
  whatsappEnabled: boolean;
};

export function MobileNavigation({ whatsappUrl, whatsappEnabled }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navigationRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!navigationRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="mobile-navigation" ref={navigationRef}>
      <button
        ref={toggleRef}
        className="menu-toggle"
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        data-open={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      {isOpen ? (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">
          <p>Where to?</p>
          <a href="#services" onClick={closeMenu}>Trip options <span>01</span></a>
          <a href="#coverage" onClick={closeMenu}>Coverage <span>02</span></a>
          <a href="#faq" onClick={closeMenu}>Questions <span>03</span></a>
          <a href="#trip-planner" onClick={closeMenu}>Detailed trip form <span>04</span></a>
          <a
            className="mobile-menu-whatsapp"
            href={whatsappUrl}
            target={whatsappEnabled ? "_blank" : undefined}
            rel={whatsappEnabled ? "noreferrer" : undefined}
            onClick={closeMenu}
          >
            Chat directly on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </nav>
      ) : null}
    </div>
  );
}
