import royalHeatSeriesAsset from "@/assets/royal-heat-series-2026.png.asset.json";
import royalSlimAsset from "@/assets/royal-slim-2026.png.asset.json";
import royalClassicCityAsset from "@/assets/royal-classic-city-2026.png.asset.json";

// Shared desktop dropdowns keep product pages aligned with the homepage.
export function navigationMarkup(homePrefix = "") {
  return String.raw`
        <nav class="desktop-nav" aria-label="Primary navigation">
          <div class="nav-products" data-products-menu>
            <button class="nav-products__trigger" type="button" aria-expanded="false" aria-controls="product-dropdown" data-products-toggle>
              Products <span aria-hidden="true">+</span>
            </button>
            <div class="product-dropdown" id="product-dropdown" aria-hidden="true">
              <p class="product-dropdown__label">The 2026 portfolio / 06 platforms · 07 products</p>
              <div class="product-dropdown__grid">
                <a href="/products/royal-slim" data-product-link="royal-slim"><img src="${royalSlimAsset.url}" alt="" width="1365" height="768" loading="lazy" decoding="async" /><span><strong>Royal Slim</strong><small>Royal Heat series · cigarette format</small></span><b>01A</b></a>
                <a href="/products/royal-classic" data-product-link="royal-classic"><img src="${royalClassicCityAsset.url}" alt="" width="1365" height="768" loading="lazy" decoding="async" /><span><strong>Royal Classic</strong><small>Royal Heat series · cigarette format</small></span><b>01B</b></a>
                <a href="/products/royal-heat" data-product-link="royal-heat"><img src="${royalHeatSeriesAsset.url}" alt="" width="1365" height="768" loading="lazy" decoding="async" /><span><strong>Royal Heat</strong><small>Series overview</small></span><b>01</b></a>
                <a href="/products/fusion-one" data-product-link="fusion-one"><img src="/assets/campaign/fusion-one-hero.webp" alt="" width="1672" height="941" loading="lazy" decoding="async" /><span><strong>Fusion One</strong><small>Hybrid device</small></span><b>02</b></a>
                <a href="/products/arc-pod-s" data-product-link="arc-pod-s"><img src="/assets/campaign/arc-pod-s-hero.webp" alt="" width="1536" height="1024" loading="lazy" decoding="async" /><span><strong>Arc Pod S</strong><small>Refillable pod</small></span><b>03</b></a>
                <a href="/products/core-20" data-product-link="core-20"><img src="/assets/campaign/core-20-hero.webp" alt="" width="1717" height="916" loading="lazy" decoding="async" /><span><strong>Core 20</strong><small>Heat-not-burn</small></span><b>04</b></a>
                <a href="/products/ai-pulse" data-product-link="ai-pulse"><img src="/assets/campaign/ai-pulse-hero.webp" alt="" width="1672" height="941" loading="lazy" decoding="async" /><span><strong>AI Pulse</strong><small>Smart disposable</small></span><b>05</b></a>
                <a href="/products/e-liquid" data-product-link="e-liquid"><img src="/assets/eliquid/nav-promo-480.webp" srcset="/assets/eliquid/nav-promo-480.webp 480w, /assets/eliquid/nav-promo-960.webp 960w" sizes="74px" alt="" width="480" height="320" loading="lazy" decoding="async" /><span><strong>E-Liquid</strong><small>24 flavors · US / ME</small></span><b>06</b></a>
              </div>
              <a class="product-dropdown__all" href="${homePrefix}#collection">Compare all platforms <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div class="nav-products nav-flavor" data-flavor-menu>
            <button class="nav-products__trigger" type="button" aria-expanded="false" aria-controls="flavor-dropdown" data-flavor-toggle>
              Flavor <span aria-hidden="true">+</span>
            </button>
            <div class="product-dropdown product-dropdown--flavor" id="flavor-dropdown" aria-hidden="true">
              <p class="product-dropdown__label">Flavor architecture / 02 divisions</p>
              <div class="product-dropdown__grid">
                <a href="/flavor/tobacco"><img src="/assets/royal-studio/royal-classic.webp" alt="" width="1200" height="900" loading="lazy" decoding="async" /><span><strong>Tobacco Flavors</strong><small>Royal Classic &amp; Slim · 3D leaf system</small></span><b>01</b></a>
                <a href="/flavor/next-gen"><img src="/assets/flavor/nextgen/oolong-fig.jpg" alt="" width="1344" height="768" loading="lazy" decoding="async" /><span><strong>Next-Generation Vape Flavors</strong><small>Botanical &amp; molecular aroma studio</small></span><b>02</b></a>
              </div>
              <a class="product-dropdown__all" href="/flavor">Explore Flavor System <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <a href="${homePrefix}#technology">Technology</a>
          <a href="${homePrefix}#wholesale">Wholesale</a>
          <a href="${homePrefix}#company">Company</a>
        </nav>
`;
}
