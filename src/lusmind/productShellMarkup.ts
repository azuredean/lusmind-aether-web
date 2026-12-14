import { navigationMarkup } from "./navigationMarkup";

// Generated from the supplied Lusmind product detail pages.
export const productShellMarkup = String.raw`
<a class="skip-link" href="#product-main">Skip to product content</a>
    <div class="scroll-progress" aria-hidden="true"><span></span></div>

    <div class="age-gate" id="age-gate" role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div class="age-gate__panel">
        <img src="/assets/brand/lusmind-logo-720.webp" alt="Lusmind" width="260" height="57" />
        <p class="eyebrow">Age verification / Trade site</p>
        <h2 id="age-title">For adults only.</h2>
        <p>This site presents nicotine-product information for adult trade professionals. Confirm that you are of legal smoking age in your jurisdiction.</p>
        <div class="age-gate__actions">
          <button class="button button--accent" type="button" data-age-confirm>I am 21 or older</button>
          <button class="button button--line" type="button" data-age-deny>I am under 21</button>
        </div>
        <small>Nicotine is an addictive chemical. Age restrictions and product rules vary by market.</small>
      </div>
      <div class="age-gate__bottom-glow" aria-hidden="true"></div>
    </div>

    <header class="site-header" data-header>
      <a class="brand" href="/" aria-label="Lusmind home"><img src="/assets/brand/lusmind-logo-720.webp" alt="Lusmind" width="260" height="57" /></a>
      ${navigationMarkup("/")}
      <a class="header-inquiry" href="mailto:support@lusmind.com" data-product-inquiry>Partner inquiry ↗</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open navigation" data-menu-toggle><span></span><span></span></button>
    </header>

    <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile navigation" aria-hidden="true">
      <p class="eyebrow">Lusmind collection / 06 platforms · 07 products</p>
      <a class="mobile-menu__home" href="/"><span>00</span>Home<i>↗</i></a>
      <a class="mobile-menu__home" href="/flavor"><span>FL</span>Flavor system<i>↗</i></a>
      <a class="mobile-menu__product" href="/flavor/tobacco"><span>F1</span>Tobacco Flavors<i>↗</i></a>
      <a class="mobile-menu__product" href="/flavor/next-gen"><span>F2</span>Next-Gen Vape Flavors<i>↗</i></a>
      <p class="mobile-menu__group">Royal Heat series</p>
      <a class="mobile-menu__product" href="/products/royal-slim" data-product-link="royal-slim"><span>01A</span>Royal Slim<i>↗</i></a>
      <a class="mobile-menu__product" href="/products/royal-classic" data-product-link="royal-classic"><span>01B</span>Royal Classic<i>↗</i></a>
      <a class="mobile-menu__product" href="/products/royal-heat" data-product-link="royal-heat"><span>01</span>Royal Heat overview<i>↗</i></a>
      <a class="mobile-menu__product" href="/products/fusion-one" data-product-link="fusion-one"><span>02</span>Fusion One<i>↗</i></a>
      <a class="mobile-menu__product" href="/products/arc-pod-s" data-product-link="arc-pod-s"><span>03</span>Arc Pod S<i>↗</i></a>
      <a class="mobile-menu__product" href="/products/core-20" data-product-link="core-20"><span>04</span>Core 20<i>↗</i></a>
      <a class="mobile-menu__product" href="/products/ai-pulse" data-product-link="ai-pulse"><span>05</span>AI Pulse<i>↗</i></a>
      <a class="mobile-menu__product" href="/products/e-liquid" data-product-link="e-liquid"><span>06</span>E-Liquid range<i>↗</i></a>
      <a class="button button--accent" href="mailto:support@lusmind.com" data-product-inquiry>Request distributor pricing</a>
    </nav>

    <main id="product-main"></main>

    <footer class="site-footer">
      <div class="site-footer__inner page-width">
        <a href="/"><img src="/assets/brand/lusmind-logo-720.webp" alt="Lusmind" width="260" height="57" /></a>
        <nav aria-label="Footer navigation"><a href="/#collection">Collection</a><a href="/products/e-liquid">E-Liquid</a><a href="/flavor">Flavor</a><a href="/#wholesale">Wholesale</a><a href="mailto:support@lusmind.com">Contact</a></nav>
        <small>© <span data-year>2026</span> Lusmind. For qualified adult-industry partners.</small>
      </div>
    </footer>
    <p class="legal-note">Product specifications are preliminary and subject to engineering, compliance and market review. This website is not a direct-to-consumer store.</p>
`;
