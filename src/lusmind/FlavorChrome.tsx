import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";

const FLAVOR_NAV_PRODUCTS = [
  {
    href: "/products/royal-slim",
    image: "/assets/products/royal-slim.webp",
    name: "Royal Slim",
    note: "Royal Heat series",
    code: "01A",
  },
  {
    href: "/products/royal-classic",
    image: "/assets/products/royal-classic.webp",
    name: "Royal Classic",
    note: "Royal Heat series",
    code: "01B",
  },
  {
    href: "/products/fusion-one",
    image: "/assets/campaign/fusion-one-hero.webp",
    name: "Fusion One",
    note: "Hybrid device",
    code: "02",
  },
  {
    href: "/products/arc-pod-s",
    image: "/assets/campaign/arc-pod-s-hero.webp",
    name: "Arc Pod S",
    note: "Refillable pod",
    code: "03",
  },
  {
    href: "/products/core-20",
    image: "/assets/campaign/core-20-hero.webp",
    name: "Core 20",
    note: "Heat-not-burn",
    code: "04",
  },
  {
    href: "/products/ai-pulse",
    image: "/assets/campaign/ai-pulse-hero.webp",
    name: "AI Pulse",
    note: "Smart disposable",
    code: "05",
  },
  {
    href: "/products/e-liquid",
    image: "/assets/eliquid/nav-promo-480.webp",
    name: "E-Liquid",
    note: "24 flavor profiles",
    code: "06",
  },
] as const;

export function FlavorAgeGate() {
  const [denied, setDenied] = useState(false);
  const [verified, setVerified] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem("lusmind-age-verified-v1") === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.body.classList.toggle("is-locked", !verified);
    return () => document.body.classList.remove("is-locked");
  }, [verified]);

  if (verified) return null;

  const confirm = () => {
    try {
      window.localStorage.setItem("lusmind-age-verified-v1", "true");
    } catch {
      // Access still works when storage is unavailable.
    }
    setVerified(true);
  };

  return (
    <div
      className="age-gate flavor-age-gate"
      role="dialog"
      aria-modal="true"
      aria-labelledby="flavor-age-title"
    >
      <picture className="flavor-age-gate__backdrop">
        <source
          type="image/webp"
          srcSet="/assets/flavor/flavor-panel-960.webp 960w, /assets/flavor/flavor-panel-1672.webp 1672w"
          sizes="100vw"
        />
        <img
          src="/assets/flavor/flavor-panel.png"
          alt=""
          width="1672"
          height="941"
          loading="eager"
          decoding="async"
        />
      </picture>
      <div className="flavor-age-gate__shade" aria-hidden="true" />
      <div className="age-gate__panel">
        <img
          src="/assets/brand/lusmind-logo-720.webp"
          alt="Lusmind"
          width="360"
          height="79"
        />
        <p className="eyebrow">Age verification / Trade site</p>
        <h1 id="flavor-age-title">
          {denied ? "Access restricted." : "For adults only."}
        </h1>
        <p>
          {denied
            ? "You must be of legal smoking age in your jurisdiction to view this website."
            : "This website contains nicotine-product information intended for adult trade professionals. Confirm that you are of legal smoking age in your jurisdiction."}
        </p>
        {!denied ? (
          <div className="age-gate__actions">
            <button className="button button--acid" type="button" onClick={confirm}>
              I am 21 or older
            </button>
            <button
              className="button button--ghost"
              type="button"
              onClick={() => setDenied(true)}
            >
              I am under 21
            </button>
          </div>
        ) : (
          <a className="button button--ghost" href="https://www.google.com/">
            Leave website
          </a>
        )}
        <small>
          Nicotine is an addictive chemical. Age restrictions vary by market.
        </small>
      </div>
    </div>
  );
}

export type FlavorSubroute = "overview" | "tobacco" | "next-gen";

export function FlavorHeader({
  activeRoute = "overview",
  theme = "light",
}: {
  activeRoute?: FlavorSubroute;
  theme?: "light" | "dark";
}) {
  const headerRef = useRef<HTMLElement>(null);
  const [productsOpen, setProductsOpen] = useState(false);
  const [flavorOpen, setFlavorOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setProductsOpen(false);
        setFlavorOpen(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProductsOpen(false);
        setFlavorOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-menu-open", menuOpen);
    if (menuOpen) document.body.classList.add("is-locked");
    else if (
      window.localStorage.getItem("lusmind-age-verified-v1") === "true"
    ) {
      document.body.classList.remove("is-locked");
    }
    return () => {
      document.body.classList.remove("is-menu-open");
      document.body.classList.remove("is-locked");
    };
  }, [menuOpen]);

  const closeNavigation = () => {
    setProductsOpen(false);
    setFlavorOpen(false);
    setMenuOpen(false);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`site-header flavor-site-header${
          theme === "dark" ? " flavor-site-header--dark" : ""
        }`}
      >
        <Link className="brand" to="/" aria-label="Lusmind home">
          <img
            src="/assets/brand/lusmind-logo-720.webp"
            alt="Lusmind"
            width="260"
            height="57"
          />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <div className="nav-products">
            <button
              className="nav-products__trigger"
              type="button"
              aria-expanded={productsOpen}
              aria-controls="flavor-product-dropdown"
              onClick={() => {
                setFlavorOpen(false);
                setProductsOpen((open) => !open);
              }}
            >
              Products <span aria-hidden="true">+</span>
            </button>
            <div
              className={`product-dropdown${productsOpen ? " is-open" : ""}`}
              id="flavor-product-dropdown"
              aria-hidden={!productsOpen}
            >
              <p className="product-dropdown__label">
                The 2026 portfolio / 06 platforms · 07 products
              </p>
              <div className="product-dropdown__grid">
                {FLAVOR_NAV_PRODUCTS.map((product) => (
                  <Link
                    key={product.href}
                    to={product.href}
                    onClick={closeNavigation}
                  >
                    <img
                      src={product.image}
                      alt=""
                      width="144"
                      height="96"
                      loading="lazy"
                      decoding="async"
                    />
                    <span>
                      <strong>{product.name}</strong>
                      <small>{product.note}</small>
                    </span>
                    <b>{product.code}</b>
                  </Link>
                ))}
              </div>
              <Link
                className="product-dropdown__all"
                to="/#collection"
                onClick={closeNavigation}
              >
                Compare all platforms <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>
          <div className="nav-products nav-flavor">
            <button
              className="nav-products__trigger is-active"
              type="button"
              aria-expanded={flavorOpen}
              aria-controls="flavor-divisions-dropdown"
              onClick={() => {
                setProductsOpen(false);
                setFlavorOpen((open) => !open);
              }}
            >
              Flavor <span aria-hidden="true">+</span>
            </button>
            <div
              className={`product-dropdown product-dropdown--flavor${flavorOpen ? " is-open" : ""}`}
              id="flavor-divisions-dropdown"
              aria-hidden={!flavorOpen}
            >
              <p className="product-dropdown__label">
                Flavor architecture / 02 divisions
              </p>
              <div className="product-dropdown__grid">
                <Link
                  to="/flavor/tobacco"
                  aria-current={activeRoute === "tobacco" ? "page" : undefined}
                  onClick={closeNavigation}
                >
                  <img
                    src="/assets/royal-studio/royal-classic.webp"
                    alt=""
                    width="144"
                    height="96"
                    loading="lazy"
                    decoding="async"
                  />
                  <span>
                    <strong>Tobacco Flavors</strong>
                    <small>Royal Classic &amp; Slim · 3D leaf system</small>
                  </span>
                  <b>01</b>
                </Link>
                <Link
                  to="/flavor/next-gen"
                  aria-current={activeRoute === "next-gen" ? "page" : undefined}
                  onClick={closeNavigation}
                >
                  <img
                    src="/assets/flavor/nextgen/oolong-fig.jpg"
                    alt=""
                    width="144"
                    height="96"
                    loading="lazy"
                    decoding="async"
                  />
                  <span>
                    <strong>Next-Generation Vape Flavors</strong>
                    <small>Botanical &amp; molecular aroma studio</small>
                  </span>
                  <b>02</b>
                </Link>
              </div>
              <Link
                className="product-dropdown__all"
                to="/flavor"
                aria-current={activeRoute === "overview" ? "page" : undefined}
                onClick={closeNavigation}
              >
                Explore Flavor System <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <Link to="/#technology">Technology</Link>
          <Link to="/#wholesale">Wholesale</Link>
          <Link to="/#company">Company</Link>
        </nav>

        <Link className="header-cta" to="/#contact">
          Partner with us <span aria-hidden="true">↗</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="flavor-mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      {activeRoute !== "overview" ? (
        <nav
          className={`flavor-subbar${
            theme === "dark" ? " flavor-subbar--dark" : " flavor-subbar--light"
          }`}
          aria-label="Flavor division navigation"
        >
          <div className="flavor-subbar__inner page-width">
            <Link className="flavor-subbar__back" to="/flavor">
              <span aria-hidden="true">←</span> Flavor System
            </Link>
            <div className="flavor-subbar__tabs">
              <Link
                to="/flavor/tobacco"
                className={activeRoute === "tobacco" ? "is-active" : ""}
                aria-current={activeRoute === "tobacco" ? "page" : undefined}
              >
                <span>01</span> Tobacco Flavors
              </Link>
              <Link
                to="/flavor/next-gen"
                className={activeRoute === "next-gen" ? "is-active" : ""}
                aria-current={activeRoute === "next-gen" ? "page" : undefined}
              >
                <span>02</span> Next-Generation Vape Flavors
              </Link>
            </div>
          </div>
        </nav>
      ) : null}

      <nav
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        id="flavor-mobile-menu"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <p className="eyebrow">Navigate / Flavor</p>
        <p className="mobile-menu__label">Products</p>
        <div className="mobile-products">
          {FLAVOR_NAV_PRODUCTS.map((product) => (
            <Link
              key={product.href}
              to={product.href}
              onClick={closeNavigation}
            >
              <span>{product.code}</span>
              <strong>{product.name}</strong>
              <small>{product.note}</small>
            </Link>
          ))}
        </div>
        <div className="mobile-menu__sections">
          <Link to="/" onClick={closeNavigation}>
            Home
          </Link>
          <Link to="/flavor" onClick={closeNavigation}>
            Flavor System
          </Link>
          <Link to="/flavor/tobacco" onClick={closeNavigation}>
            Tobacco Flavors
          </Link>
          <Link to="/flavor/next-gen" onClick={closeNavigation}>
            Next-Gen Vape Flavors
          </Link>
          <Link to="/#technology" onClick={closeNavigation}>
            Technology
          </Link>
          <Link to="/#wholesale" onClick={closeNavigation}>
            Wholesale
          </Link>
          <Link to="/#company" onClick={closeNavigation}>
            Company
          </Link>
        </div>
        <Link
          className="button button--acid"
          to="/#contact"
          onClick={closeNavigation}
        >
          Start an inquiry
        </Link>
        <p className="mobile-menu__note">
          Available for qualified distributors, wholesalers and private-label
          partners.
        </p>
      </nav>
    </>
  );
}

export function FlavorFooter({ topTarget = "#flavor-main" }: { topTarget?: string }) {
  return (
    <footer className="site-footer flavor-site-footer">
      <div className="page-width">
        <div className="footer__top">
          <Link className="footer__brand" to="/">
            <img
              src="/assets/brand/lusmind-logo-720.webp"
              alt="Lusmind"
              width="360"
              height="79"
            />
          </Link>
          <p>
            Product systems for adult markets.
            <br />
            Flavor built with intent.
          </p>
          <div className="footer__nav">
            <Link to="/#collection">Products</Link>
            <Link to="/flavor">Flavor</Link>
            <Link to="/flavor/tobacco">Tobacco Lab</Link>
            <Link to="/flavor/next-gen">Next-Gen Lab</Link>
            <Link to="/#contact">Contact</Link>
          </div>
        </div>
        <div className="footer__legal">
          <p>
            WARNING: Nicotine is an addictive chemical. Products shown are
            intended only for adults of legal smoking age and are not
            smoking-cessation devices. Availability is subject to local law.
          </p>
        </div>
        <div className="footer__bottom">
          <span>© 2026 Lusmind. All rights reserved.</span>
          <span>Preliminary B2B product presentation / V1.0</span>
          <a href={topTarget}>Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export function FlavorReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`flavor-reveal ${className}`}>{children}</div>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFlavorRevealObserver(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>(".flavor-reveal"),
    );
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px 48px 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [enabled]);
}
