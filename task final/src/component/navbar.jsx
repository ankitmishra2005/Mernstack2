import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
];

function getScreenMode() {
  if (window.matchMedia("(min-width: 640px) and (max-width: 1023px)").matches) {
    return "tablet";
  }
  if (window.matchMedia("(max-width: 639px)").matches) return "mobile";
  return "desktop";
}

export default function Navbar() {
  const [screenMode, setScreenMode] = useState(getScreenMode);
  const [isOpen, setIsOpen] = useState(screenMode === "tablet");
  const screenModeRef = useRef(screenMode);

  useEffect(() => {
    function handleResize() {
      const nextMode = getScreenMode();
      if (screenModeRef.current === nextMode) return;

      screenModeRef.current = nextMode;
      setScreenMode(nextMode);
      setIsOpen(nextMode === "tablet");
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") closeMenu();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className={`site-header site-header--${screenMode}`}>
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu}>
          Logo
        </a>

        {screenMode === "desktop" ? (
          <div className="menu-content">
            <ul className="nav-links">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
            <a className="account-button" href="#create-account">
              Create Account
            </a>
          </div>
        ) : (
          <>
            <button
              className="menu-toggle"
              type="button"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="primary-menu"
              onClick={() => setIsOpen((open) => !open)}
            >
              <span className={isOpen ? "close-icon" : "hamburger-icon"} aria-hidden="true">
                {isOpen ? "\u00d7" : "\u2630"}
              </span>
            </button>

            <div
              id="primary-menu"
              className={`menu-panel${isOpen ? " is-open" : ""}`}
              aria-hidden={!isOpen}
            >
              <a className="mobile-brand" href="#home" onClick={closeMenu}>
                Logo
              </a>
              <button
                className="menu-close"
                type="button"
                aria-label="Close navigation menu"
                onClick={closeMenu}
              >
                <span aria-hidden="true">&times;</span>
              </button>
              <ul className="nav-links">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} onClick={closeMenu}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <a className="account-button" href="#create-account" onClick={closeMenu}>
                Create Account
              </a>
            </div>
          </>
        )}
      </nav>
    </header>
  );
}
