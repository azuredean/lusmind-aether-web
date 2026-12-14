import eliquidStageAsset from "@/assets/lusmind-eliquid-stage.png.asset.json";
import fusionOneCollectionAsset from "@/assets/fusion-one-2026-collection.png.asset.json";
import fusionOnePlatformThinkingAsset from "@/assets/fusion-one-platform-thinking.png.asset.json";
import royalHeatSeriesAsset from "@/assets/royal-heat-series-2026.png.asset.json";
import royalSlimAsset from "@/assets/royal-slim-2026.png.asset.json";
import royalClassicCityAsset from "@/assets/royal-classic-city-2026.png.asset.json";
import royalClassicYachtAsset from "@/assets/royal-classic-yacht-2026.png.asset.json";

// Generated from the supplied Lusmind static homepage (index.html).
export const homeMarkup = String.raw`
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="scroll-progress" aria-hidden="true"><span></span></div>

    <div class="age-gate" id="age-gate" role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div class="age-gate__slides" aria-hidden="true">
        <span class="age-gate__slide" style="--age-image: url('/assets/campaign/age-life-1.webp')"></span>
        <span class="age-gate__slide" data-age-image="/assets/campaign/age-life-2.webp"></span>
        <span class="age-gate__slide" data-age-image="/assets/campaign/age-life-3.webp"></span>
        <span class="age-gate__slide" data-age-image="/assets/campaign/age-life-4.webp"></span>
        <span class="age-gate__slide" data-age-image="/assets/campaign/age-life-5.webp"></span>
        <span class="age-gate__slide" data-age-image="/assets/campaign/age-life-6.webp"></span>
      </div>
      <div class="age-gate__signal" aria-hidden="true"></div>
      <div class="age-gate__bottom-glow" aria-hidden="true"></div>
      <div class="age-gate__panel">
        <img src="/assets/brand/lusmind-logo-720.webp" alt="Lusmind" width="360" height="79" />
        <p class="eyebrow">Age verification / 01</p>
        <h2 id="age-title">For adults only.</h2>
        <p>This website contains information about nicotine products intended for adult trade professionals. You must be of legal smoking age in your jurisdiction to continue.</p>
        <div class="age-gate__actions">
          <button class="button button--acid" type="button" data-age-confirm>I am 21 or older</button>
          <button class="button button--ghost" type="button" data-age-deny>I am under 21</button>
        </div>
        <small>Nicotine is an addictive chemical. Age restrictions vary by market.</small>
      </div>
    </div>

    <div class="site-shell" id="site-shell" aria-hidden="true">
      <header class="site-header" data-header>
        <a class="brand" href="#top" aria-label="Lusmind home">
          <img src="/assets/brand/lusmind-logo-720.webp" alt="Lusmind" width="260" height="57" />
        </a>

        <nav class="desktop-nav" aria-label="Primary navigation">
          <div class="nav-products">
            <button class="nav-products__trigger" type="button" aria-expanded="false" aria-controls="product-dropdown" data-products-toggle>
              Products <span aria-hidden="true">+</span>
            </button>
            <div class="product-dropdown" id="product-dropdown" aria-hidden="true">
              <p class="product-dropdown__label">The 2026 portfolio / 06 platforms · 07 products</p>
              <div class="product-dropdown__grid">
                <a href="/products/royal-slim"><img data-src="${royalSlimAsset.url}" alt="" width="1365" height="768" loading="lazy" decoding="async" /><span><strong>Royal Slim</strong><small>Royal Heat series · cigarette format</small></span><b>01A</b></a>
                <a href="/products/royal-classic"><img data-src="${royalClassicCityAsset.url}" alt="" width="1365" height="768" loading="lazy" decoding="async" /><span><strong>Royal Classic</strong><small>Royal Heat series · cigarette format</small></span><b>01B</b></a>
                <a href="/products/royal-heat"><img data-src="${royalHeatSeriesAsset.url}" alt="" width="1365" height="768" loading="lazy" decoding="async" /><span><strong>Royal Heat</strong><small>Series overview</small></span><b>01</b></a>
                <a href="/products/fusion-one"><img data-src="/assets/campaign/fusion-one-hero.webp" alt="" width="1672" height="941" loading="lazy" decoding="async" /><span><strong>Fusion One</strong><small>Hybrid device</small></span><b>02</b></a>
                <a href="/products/arc-pod-s"><img data-src="/assets/campaign/arc-pod-s-hero.webp" alt="" width="1536" height="1024" loading="lazy" decoding="async" /><span><strong>Arc Pod S</strong><small>Refillable pod</small></span><b>03</b></a>
                <a href="/products/core-20"><img data-src="/assets/campaign/core-20-hero.webp" alt="" width="1717" height="916" loading="lazy" decoding="async" /><span><strong>Core 20</strong><small>Heat-not-burn</small></span><b>04</b></a>
                <a href="/products/ai-pulse"><img data-src="/assets/campaign/ai-pulse-hero.webp" alt="" width="1672" height="941" loading="lazy" decoding="async" /><span><strong>AI Pulse</strong><small>Smart disposable</small></span><b>05</b></a>
                <a href="/products/e-liquid"><img data-src="/assets/eliquid/nav-promo-480.webp" data-srcset="/assets/eliquid/nav-promo-480.webp 480w, /assets/eliquid/nav-promo-960.webp 960w" sizes="74px" alt="" width="480" height="320" loading="lazy" decoding="async" /><span><strong>E-Liquid</strong><small>24 flavors · US / ME</small></span><b>06</b></a>
              </div>
              <a class="product-dropdown__all" href="#collection">Compare all platforms <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div class="nav-products nav-flavor">
            <button class="nav-products__trigger" type="button" aria-expanded="false" aria-controls="flavor-dropdown" data-flavor-toggle>
              Flavor <span aria-hidden="true">+</span>
            </button>
            <div class="product-dropdown product-dropdown--flavor" id="flavor-dropdown" aria-hidden="true">
              <p class="product-dropdown__label">Flavor architecture / 02 divisions</p>
              <div class="product-dropdown__grid">
                <a href="/flavor/tobacco"><img data-src="/assets/royal-studio/royal-classic.webp" alt="" width="1200" height="900" loading="lazy" decoding="async" /><span><strong>Tobacco Flavors</strong><small>Royal Classic &amp; Slim · 3D leaf system</small></span><b>01</b></a>
                <a href="/flavor/next-gen"><img data-src="/assets/flavor/nextgen/oolong-fig.jpg" alt="" width="1344" height="768" loading="lazy" decoding="async" /><span><strong>Next-Generation Vape Flavors</strong><small>Botanical &amp; molecular aroma studio</small></span><b>02</b></a>
              </div>
              <a class="product-dropdown__all" href="/flavor">Explore Flavor System <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <a href="#technology">Technology</a>
          <a href="#wholesale">Wholesale</a>
          <a href="#company">Company</a>
        </nav>

        <div class="header-tools">
          <button class="header-cta" type="button" data-inquiry>Partner with us <span aria-hidden="true">↗</span></button>
          <button class="search-toggle" type="button" aria-expanded="false" aria-controls="site-search" aria-label="Search products">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path></svg>
          </button>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
            <span></span><span></span>
          </button>
        </div>
      </header>

      <div class="site-search" id="site-search" aria-hidden="true">
        <button class="site-search__backdrop" type="button" data-search-close aria-label="Close search"></button>
        <div class="site-search__panel" role="search">
          <div class="site-search__field">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path></svg>
            <label class="site-search__label" for="product-search">Search products</label>
            <input id="product-search" type="search" autocomplete="off" placeholder="Search by product or category" data-search-input />
            <button class="site-search__close" type="button" data-search-close aria-label="Close search">×</button>
          </div>
          <div class="site-search__results" data-search-results>
            <a href="/products/royal-slim" data-search-terms="royal slim royal heat cigarette slim disposable"><strong>Royal Slim</strong><span>Cigarette format</span><b>↗</b></a>
            <a href="/products/royal-classic" data-search-terms="royal classic royal heat cigarette disposable"><strong>Royal Classic</strong><span>Cigarette format</span><b>↗</b></a>
            <a href="/products/royal-heat" data-search-terms="royal heat series slim classic cigarette"><strong>Royal Heat</strong><span>Series overview</span><b>↗</b></a>
            <a href="/products/fusion-one" data-search-terms="fusion one hybrid pod heat stick device"><strong>Fusion One</strong><span>Hybrid device</span><b>↗</b></a>
            <a href="/products/arc-pod-s" data-search-terms="arc pod s refillable pod metal leather vape"><strong>Arc Pod S</strong><span>Refillable pod</span><b>↗</b></a>
            <a href="/products/core-20" data-search-terms="core 20 heat not burn hnb tobacco device"><strong>Core 20</strong><span>Heat-not-burn</span><b>↗</b></a>
            <a href="/products/ai-pulse" data-search-terms="ai pulse smart disposable display vape"><strong>AI Pulse</strong><span>Smart disposable</span><b>↗</b></a>
            <a href="/products/e-liquid" data-search-terms="e liquid eliquid flavor flavours juice 24 us middle east"><strong>E-Liquid</strong><span>24-flavor platform</span><b>↗</b></a>
            <a href="/flavor/tobacco" data-search-terms="tobacco flavors leaf virginia kentucky oriental burley maduro perique royal classic slim"><strong>Tobacco Flavors</strong><span>3D leaf architecture</span><b>↗</b></a>
            <a href="/flavor/next-gen" data-search-terms="next generation vape flavors botanical molecular yuzu hinoki tea oolong fig bergamot cardamom"><strong>Next-Generation Vape Flavors</strong><span>Botanical &amp; molecular studio</span><b>↗</b></a>
            <p class="site-search__empty" data-search-empty hidden>No matching products found.</p>
          </div>
        </div>
      </div>

      <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile navigation" aria-hidden="true">
        <p class="eyebrow">Navigate / 00</p>
        <p class="mobile-menu__label">Products</p>
        <div class="mobile-products">
          <a href="/products/royal-slim"><span>01A</span><strong>Royal Slim</strong><small>Royal Heat series</small></a>
          <a href="/products/royal-classic"><span>01B</span><strong>Royal Classic</strong><small>Royal Heat series</small></a>
          <a href="/products/royal-heat"><span>01</span><strong>Royal Heat</strong><small>Series overview</small></a>
          <a href="/products/fusion-one"><span>02</span><strong>Fusion One</strong><small>Hybrid</small></a>
          <a href="/products/arc-pod-s"><span>03</span><strong>Arc Pod S</strong><small>Refillable</small></a>
          <a href="/products/core-20"><span>04</span><strong>Core 20</strong><small>Heat-not-burn</small></a>
          <a href="/products/ai-pulse"><span>05</span><strong>AI Pulse</strong><small>Smart disposable</small></a>
          <a href="/products/e-liquid"><span>06</span><strong>E-Liquid</strong><small>24 flavors</small></a>
        </div>
        <p class="mobile-menu__label">Flavor Divisions</p>
        <div class="mobile-products">
          <a href="/flavor/tobacco"><span>01</span><strong>Tobacco Flavors</strong><small>3D leaf system</small></a>
          <a href="/flavor/next-gen"><span>02</span><strong>Next-Gen Vape Flavors</strong><small>Botanical studio</small></a>
        </div>
        <div class="mobile-menu__sections">
          <a href="#collection">Collection</a><a href="/flavor">Flavor System</a><a href="#technology">Technology</a><a href="#wholesale">Wholesale</a><a href="#company">Company</a>
        </div>
        <button class="button button--acid" type="button" data-inquiry>Start an inquiry</button>
        <p class="mobile-menu__note">Available for qualified distributors, wholesalers and private-label partners.</p>
      </nav>

      <main id="main">
        <section class="hero" id="top" aria-labelledby="hero-title">
          <div class="hero__grid" aria-hidden="true"></div>
          <div class="hero__glow" aria-hidden="true"></div>
          <a class="hero__media" href="/products/ai-pulse" aria-label="Discover the AI Pulse product page">
            <div class="hero__slideshow">
              <img class="hero__slide" data-src="/assets/campaign/hero-life-1.webp" data-slogan-title="ENJOY" data-slogan-line="Make the moment yours." alt="Lusmind Arc Pod S leather edition at a Paris riverside cafe" width="1600" height="900" fetchpriority="high" decoding="async" />
              <img class="hero__slide" data-src="/assets/campaign/hero-life-2.webp" data-slogan-title="COMPANION" data-slogan-line="With you, wherever life leads." alt="Lusmind AI Pulse smart disposable held on a Mediterranean beach" width="1600" height="900" loading="lazy" decoding="async" />
              <img class="hero__slide" data-src="/assets/campaign/hero-life-3.webp" data-slogan-title="ENJOY" data-slogan-line="Make the moment yours." alt="Lusmind Arc Pod S metal edition on a coastal mountain drive" width="1600" height="898" loading="lazy" decoding="async" />
              <img class="hero__slide" data-src="/assets/campaign/hero-life-4.webp" data-slogan-title="COMPANION" data-slogan-line="With you, wherever life leads." alt="Lusmind Fusion One carried on an alpine forest trail" width="1600" height="900" loading="lazy" decoding="async" />
              <img class="hero__slide" data-src="/assets/campaign/hero-life-5.webp" data-slogan-title="FOCUS" data-slogan-line="Stay with what matters." alt="Lusmind Core 20 heat device on a night-time city desk" width="1600" height="900" loading="lazy" decoding="async" />
              <img class="hero__slide" data-src="/assets/campaign/hero-life-6.webp" data-slogan-title="PASSION" data-slogan-line="Follow what moves you." alt="Lusmind Royal Heat held at an evening terrace dinner" width="1600" height="900" loading="lazy" decoding="async" />
            </div>
            <span class="hero__scan"></span>
            <div class="hero__media-label" aria-live="polite">
              <strong class="hero__media-label__title">ENJOY</strong>
              <span class="hero__media-label__line">Make the moment yours.</span>
            </div>
          </a>

          <div class="hero__content page-width">
            <div class="hero__copy">
              <p class="eyebrow reveal">Lusmind product systems / 2026</p>
              <h1 id="hero-title" class="reveal reveal--delay-1">Designed to<br /><span>move markets.</span></h1>
              <p class="hero__lede reveal reveal--delay-2">Six differentiated platforms and seven distinct products for distributors who need shelf impact, flexible customization and a manufacturing path built to scale.</p>
              <div class="hero__actions reveal reveal--delay-3">
                <a class="button button--acid" href="#visual-index">Explore the collection <span aria-hidden="true">↓</span></a>
                <a class="button button--line" href="/products/ai-pulse">Discover AI Pulse <span aria-hidden="true">↗</span></a>
              </div>
            </div>

            <div class="hero__rail" aria-label="Portfolio summary">
              <div><span>Platforms</span><strong>05</strong></div>
              <div><span>Wholesale MOQ</span><strong>5,000+</strong></div>
              <div><span>Customization</span><strong>OEM / ODM</strong></div>
              <div><span>Launch support</span><strong>End to end</strong></div>
            </div>
          </div>

          <a class="scroll-cue" href="#visual-index"><span>Scroll to discover</span><i aria-hidden="true"></i></a>
        </section>

        <section class="visual-index dark-section" id="visual-index" aria-labelledby="visual-index-title">
          <div class="page-width">
            <div class="section-index section-index--dark reveal"><span>Product stories</span></div>
            <div class="visual-index__intro">
              <h2 id="visual-index-title" class="reveal">Six platforms.<br /><span>Seven distinct products.</span></h2>
              <p class="reveal reveal--delay-1">Open any story to see its architecture, finishes, provisional specifications and distributor program.</p>
            </div>
            <div class="campaign-grid">
              <a class="campaign-card campaign-card--wide reveal" href="/products/royal-heat">
                <img data-src="${royalHeatSeriesAsset.url}" alt="Royal Heat series with Royal Slim and Royal Classic products displayed on illuminated marble" width="1365" height="768" loading="lazy" decoding="async" />
                <span class="campaign-card__shade"></span><span class="campaign-card__meta"><small>01 / Series · Slim + Classic</small><strong>Royal Heat</strong><em>Explore series ↗</em></span>
              </a>
              <a class="campaign-card campaign-card--tall reveal reveal--delay-1" href="/products/fusion-one">
                <img data-src="${fusionOneCollectionAsset.url}" alt="Fusion One hybrid device collection showing detail finishes and six color variants on a coastal stone surface" width="1672" height="941" loading="lazy" decoding="async" />
                <span class="campaign-card__shade"></span><span class="campaign-card__meta"><small>02 / Hybrid device</small><strong>Fusion One</strong><em>Explore product ↗</em></span>
              </a>
              <a class="campaign-card reveal" href="/products/arc-pod-s">
                <img data-src="/assets/campaign/arc-pod-s-hero.webp" alt="Arc Pod S material-led campaign setting" width="1536" height="1024" loading="lazy" decoding="async" />
                <span class="campaign-card__shade"></span><span class="campaign-card__meta"><small>03 / Refillable pod</small><strong>Arc Pod S</strong><em>Explore product ↗</em></span>
              </a>
              <a class="campaign-card reveal reveal--delay-1" href="/products/core-20">
                <img data-src="/assets/campaign/core-20-hero.webp" alt="Core 20 executive lounge campaign" width="1717" height="916" loading="lazy" decoding="async" />
                <span class="campaign-card__shade"></span><span class="campaign-card__meta"><small>04 / Heat-not-burn</small><strong>Core 20</strong><em>Explore product ↗</em></span>
              </a>
              <a class="campaign-card reveal reveal--delay-2" href="/products/ai-pulse">
                <img data-src="/assets/campaign/ai-pulse-hero.webp" alt="AI Pulse digital materials campaign" width="1672" height="941" loading="lazy" decoding="async" />
                <span class="campaign-card__shade"></span><span class="campaign-card__meta"><small>05 / Smart disposable</small><strong>AI Pulse</strong><em>Explore product ↗</em></span>
              </a>
              <a class="campaign-card campaign-card--wide reveal reveal--delay-3" href="/products/e-liquid">
                <img class="eliquid-stage-image" data-src="${eliquidStageAsset.url}" alt="Lusmind e-liquid range displayed on illuminated black and glass plinths" width="1672" height="941" loading="lazy" decoding="async" />
                <span class="campaign-card__shade"></span><span class="campaign-card__meta"><small>06 / Flavor platform</small><strong>E-Liquid</strong><em>Explore range ↗</em></span>
              </a>
            </div>
          </div>
        </section>

        <section class="positioning flavor-proposition light-section" id="positioning" aria-labelledby="flavor-proposition-title">
          <div class="page-width">
            <div class="section-index reveal"><span>Flavor proposition</span></div>
            <div class="flavor-proposition__grid">
              <div class="flavor-proposition__copy">
                <p class="eyebrow reveal">Why flavor leads</p>
                <h2 id="flavor-proposition-title" class="reveal reveal--delay-1">Hardware earns attention.<br /><em>Flavor earns the reorder.</em></h2>
                <div class="flavor-proposition__actions reveal reveal--delay-3">
                  <a class="button button--ink" href="/flavor">Explore the flavor system <span aria-hidden="true">↗</span></a>
                  <a class="text-link" href="/products/e-liquid">View the e-liquid range <span aria-hidden="true">↗</span></a>
                </div>
              </div>

              <a class="flavor-proposition__media reveal reveal--delay-1" href="/flavor" aria-label="Explore the Lusmind flavor system">
                <img data-src="/assets/flavor/flavor-streams-1672.webp" data-srcset="/assets/flavor/flavor-streams-960.webp 960w, /assets/flavor/flavor-streams-1672.webp 1672w" sizes="(max-width: 900px) 100vw, 58vw" alt="Transparent flavor streams carrying citrus, berry, botanical and tobacco notes" width="1672" height="941" loading="lazy" decoding="async" />
                <span class="flavor-proposition__caption"><span>Flavor is the system</span><span>Profile · Device · Market</span></span>
              </a>

              <p class="flavor-proposition__description reveal reveal--delay-2">At Lusmind, flavor is not a final layer added to hardware. It is a system that connects sensory architecture, formulation, delivery behavior and market fit.</p>

              <dl class="flavor-proposition__system">
                <div class="reveal"><dt>Sensory architecture</dt><dd>Sweetness, cooling, acidity, body, aroma and finish shaped as one profile.</dd></div>
                <div class="reveal reveal--delay-1"><dt>Device calibration</dt><dd>Flavor direction reviewed against delivery geometry, power and coil behavior.</dd></div>
                <div class="reveal reveal--delay-2"><dt>Market localization</dt><dd>Directions adapted around channel, climate and regional preference.</dd></div>
                <div class="reveal reveal--delay-3"><dt>Production reference</dt><dd>Approved samples guide scale-up, documentation and repeat batch review.</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section class="collection dark-section" id="collection" aria-labelledby="collection-title">
          <div class="page-width">
            <div class="section-index section-index--dark reveal"><span>2026 collection</span></div>
            <div class="section-heading">
              <h2 id="collection-title" class="reveal">Six platforms.<br /><span>Seven distinct products.</span></h2>
              <p class="reveal reveal--delay-1">Select a platform to review its positioning, provisional specification and partner terms.</p>
            </div>

            <div class="product-explorer">
              <div class="product-explorer__visual reveal">
                <div class="product-stage" data-product-stage>
                  <a class="product-stage__media-link" href="/products/ai-pulse" data-product-page-link aria-label="Open the AI Pulse product page">
                    <span class="product-stage__grid" aria-hidden="true"></span>
                    <img data-product-image data-src="/assets/products/ai-pulse.webp" alt="Lusmind AI Pulse product platform" width="1672" height="941" loading="lazy" decoding="async" />
                    <span class="product-stage__beam" aria-hidden="true"></span>
                    <span class="product-stage__topline"><span data-product-code>DSP / 05</span><span data-product-category>AI disposable</span></span>
                    <span class="product-stage__open">Full product story <b aria-hidden="true">↗</b></span>
                  </a>
                  <div class="product-stage__variants" data-variant-controls hidden>
                    <button class="is-active" type="button" data-variant="metal">Metal</button>
                    <button type="button" data-variant="leather">Leather</button>
                  </div>
                </div>
              </div>

              <div class="product-explorer__content">
                <div class="product-selector" aria-label="Choose a product platform">
                  <a href="/products/royal-slim" data-product-id="royal-slim">
                    <span>01A</span><strong>Royal Slim</strong><small>Cigarette format</small>
                  </a>
                  <a href="/products/royal-classic" data-product-id="royal-classic">
                    <span>01B</span><strong>Royal Classic</strong><small>Cigarette format</small>
                  </a>
                  <a href="/products/fusion-one" data-product-id="fusion">
                    <span>02</span><strong>Fusion One</strong><small>Hybrid device</small>
                  </a>
                  <a href="/products/arc-pod-s" data-product-id="arc">
                    <span>03</span><strong>Arc Pod S</strong><small>Refillable pod</small>
                  </a>
                  <a href="/products/core-20" data-product-id="core">
                    <span>04</span><strong>Core 20</strong><small>Heat-not-burn</small>
                  </a>
                  <a class="is-active" href="/products/ai-pulse" aria-current="true" data-product-id="pulse">
                    <span>05</span><strong>AI Pulse</strong><small>AI disposable</small>
                  </a>
                  <a href="/products/e-liquid" data-product-id="eliquid">
                    <span>06</span><strong>E-Liquid</strong><small>Flavor platform</small>
                  </a>
                </div>

                <div class="product-detail" aria-live="polite">
                  <p class="eyebrow" data-product-kicker>Adaptive flavor platform</p>
                  <h3><a href="/products/ai-pulse" data-product-page-link data-product-name>AI Pulse</a></h3>
                  <p class="product-detail__statement" data-product-statement>A display-led disposable engineered to turn real-time status and selectable output into a stronger premium shelf story.</p>
                  <div class="product-specs" data-product-specs></div>
                  <div class="product-commercial">
                    <span>Indicative MOQ</span>
                    <strong data-product-moq>5,000 units</strong>
                  </div>
                  <div class="product-detail__actions">
                    <a class="button button--line" href="/products/ai-pulse" data-product-page-link>View full product <span aria-hidden="true">↗</span></a>
                    <button class="button button--acid" type="button" data-product-inquiry>Request quotation</button>
                    <button class="text-button" type="button" data-compare-open>Compare all models <span aria-hidden="true">↗</span></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="mystery-editions dark-section" id="custom-appearance" aria-labelledby="mystery-title">
          <div class="page-width">
            <div class="section-index section-index--dark reveal"><span>Custom appearance</span></div>
            <div class="mystery-editions__intro">
              <div><p class="eyebrow reveal">Mystery editions / 05 silhouettes</p><h2 id="mystery-title" class="reveal reveal--delay-1">Your product.<br /><span>Still under wraps.</span></h2></div>
              <div class="mystery-editions__copy reveal reveal--delay-2"><p>Every Lusmind device can become a market-specific edition. Color, surface treatment, graphic language and packaging are developed around your channel while the underlying product architecture stays recognizable.</p><span><b>05</b> customizable product forms</span></div>
            </div>
            <div class="mystery-grid">
              <a class="mystery-card reveal" href="/products/royal-heat" aria-label="Explore Royal Heat customization"><span class="mystery-card__media"><img data-src="${royalHeatSeriesAsset.url}" sizes="(max-width:760px) 82vw,(max-width:820px) 44vw,(max-width:1120px) 30vw,18vw" width="1365" height="768" alt="Royal Heat series product and packaging collection" loading="lazy" decoding="async" /></span><span class="mystery-card__name">Royal Heat</span></a>
              <a class="mystery-card reveal reveal--delay-1" href="/products/fusion-one" aria-label="Explore Fusion One customization"><span class="mystery-card__media"><img data-src="/assets/mystery/fusion-one-700.webp" data-srcset="/assets/mystery/fusion-one-700.webp 700w, /assets/mystery/fusion-one.webp 1400w" sizes="(max-width:760px) 82vw,(max-width:820px) 44vw,(max-width:1120px) 30vw,18vw" width="1400" height="1400" alt="Fusion One custom appearance edition" loading="lazy" decoding="async" /></span><span class="mystery-card__name">Fusion One</span></a>
              <a class="mystery-card reveal reveal--delay-2" href="/products/arc-pod-s" aria-label="Explore Arc Pod S customization"><span class="mystery-card__media"><img data-src="/assets/mystery/arc-pod-s-700.webp" data-srcset="/assets/mystery/arc-pod-s-700.webp 700w, /assets/mystery/arc-pod-s.webp 1400w" sizes="(max-width:760px) 82vw,(max-width:820px) 44vw,(max-width:1120px) 30vw,18vw" width="1400" height="1400" alt="Arc Pod S custom appearance edition" loading="lazy" decoding="async" /></span><span class="mystery-card__name">Arc Pod S</span></a>
              <a class="mystery-card reveal" href="/products/core-20" aria-label="Explore Core 20 customization"><span class="mystery-card__media"><img data-src="/assets/mystery/core-20-700.webp" data-srcset="/assets/mystery/core-20-700.webp 700w, /assets/mystery/core-20.webp 1400w" sizes="(max-width:760px) 82vw,(max-width:820px) 44vw,(max-width:1120px) 30vw,18vw" width="1400" height="1400" alt="Core 20 custom appearance edition" loading="lazy" decoding="async" /></span><span class="mystery-card__name">Core 20</span></a>
              <a class="mystery-card reveal reveal--delay-1" href="/products/ai-pulse" aria-label="Explore AI Pulse customization"><span class="mystery-card__media"><img data-src="/assets/mystery/ai-pulse-700.webp" data-srcset="/assets/mystery/ai-pulse-700.webp 700w, /assets/mystery/ai-pulse.webp 1400w" sizes="(max-width:760px) 82vw,(max-width:820px) 44vw,(max-width:1120px) 30vw,18vw" width="1400" height="1400" alt="AI Pulse custom appearance edition" loading="lazy" decoding="async" /></span><span class="mystery-card__name">AI Pulse</span></a>
            </div>

            <div class="mystery-editions__footer reveal"><p>Finish architecture, CMF, graphics and packaging are confirmed through sampling and market review.</p><a class="button button--acid" href="#contact">Brief a custom edition <span aria-hidden="true">↗</span></a></div>
          </div>
        </section>

        <section class="technology light-section" id="technology" aria-labelledby="technology-title">
          <div class="page-width">
            <div class="section-index reveal"><span>Platform thinking</span></div>
            <div class="technology__intro">
              <h2 id="technology-title" class="reveal">Innovation that earns<br /><em>its place on the shelf.</em></h2>
              <p class="reveal reveal--delay-1">Every feature must improve one of three things: the adult user experience, retail differentiation, or operating confidence for the distributor.</p>
            </div>

            <div class="bento-grid">
              <a class="bento bento--hero reveal" href="/products/fusion-one">
                <div class="bento__media">
                  <img data-src="${fusionOnePlatformThinkingAsset.url}" alt="Fusion One system architecture diagram showing cigarette filter, removable oil pod, smoking rod, embedded white light indicator and Type-C port with six anodized color variants" width="1672" height="941" loading="lazy" decoding="async" />
                </div>
                <div class="bento__content">
                  <span class="bento__number">T / 01</span>
                  <h3>Hybrid architecture</h3>
                  <p>One compact industrial platform designed to bridge refillable oil-pod use and selected heat-stick formats.</p>
                </div>
              </a>

              <a class="bento bento--signal reveal reveal--delay-1" href="/products/ai-pulse">
                <span class="bento__number">T / 02</span>
                <div class="signal-orbit" aria-hidden="true"><i></i><i></i><i></i><b>AI</b></div>
                <h3>Adaptive output</h3>
                <p>Mode logic, usage status and adjustable delivery give the AI Pulse a demonstrable retail story.</p>
              </a>

              <a class="bento bento--finish reveal" href="/products/arc-pod-s">
                <span class="bento__number">T / 03</span>
                <div class="finish-swatches" aria-label="Available finish directions">
                  <span style="--swatch:#24352f"></span><span style="--swatch:#8d2332"></span><span style="--swatch:#bd5b1d"></span><span style="--swatch:#24304b"></span>
                </div>
                <h3>CMF systems</h3>
                <p>Metallic shells, wrapped tactile finishes and controlled color libraries designed for coherent SKU families.</p>
              </a>

              <a class="bento bento--engineering reveal reveal--delay-1" href="/products/core-20">
                <span class="bento__number">T / 04</span>
                <div class="engineering-readout" aria-hidden="true">
                  <span>20<small>s</small></span>
                  <div><i style="--level:78%"></i><i style="--level:56%"></i><i style="--level:91%"></i><i style="--level:68%"></i></div>
                </div>
                <h3>Controlled heat</h3>
                <p>Preheat logic and repeatable temperature profiles are developed to protect consistency session after session.</p>
              </a>

              <a class="bento bento--royal reveal reveal--delay-2" href="/products/royal-heat">
                <img data-src="${royalHeatSeriesAsset.url}" alt="Royal Slim and Royal Classic dual-format system" width="1365" height="768" loading="lazy" decoding="async" />
                <span class="bento__number">T / 05</span>
                <div class="bento__content"><h3>Dual-format system</h3><p>Slim and classic formats translated through one premium shelf language.</p></div>
              </a>
            </div>
          </div>
        </section>

        <section class="wholesale dark-section" id="wholesale" aria-labelledby="wholesale-title">
          <div class="page-width">
            <div class="section-index section-index--dark reveal"><span>Wholesale program</span></div>
            <div class="wholesale__hero">
              <div>
                <p class="eyebrow reveal">Built for qualified partners</p>
                <h2 id="wholesale-title" class="reveal reveal--delay-1">From first brief<br />to first shipment.</h2>
              </div>
              <p class="reveal reveal--delay-2">We work with established importers, national distributors, retail groups and brand owners who need more than a unit price: clear decisions, controlled customization and reliable milestones.</p>
            </div>

            <div class="partner-path">
              <article class="partner-step reveal">
                <span>01 / Qualify</span>
                <h3>Market & channel brief</h3>
                <p>Share target markets, route to retail, projected volume and desired launch window.</p>
              </article>
              <article class="partner-step reveal reveal--delay-1">
                <span>02 / Configure</span>
                <h3>SKU & compliance map</h3>
                <p>Align product format, finish, packaging, documentation pathway and commercial scope.</p>
              </article>
              <article class="partner-step reveal reveal--delay-2">
                <span>03 / Validate</span>
                <h3>Sample & pilot approval</h3>
                <p>Review industrial samples, artwork, flavor direction and final bill of materials.</p>
              </article>
              <article class="partner-step reveal reveal--delay-3">
                <span>04 / Scale</span>
                <h3>Production & launch</h3>
                <p>Move through production control, batch documentation, logistics and reorder planning.</p>
              </article>
            </div>

            <div class="commercial-table-wrap reveal">
              <div class="commercial-table__header">
                <div>
                  <span class="eyebrow">Indicative commercial matrix</span>
                  <h3>Choose a starting platform.</h3>
                </div>
                <button class="button button--line" type="button" data-catalog-download>Export line sheet</button>
              </div>
              <div class="commercial-table" role="table" aria-label="Indicative wholesale terms">
                <div class="commercial-row commercial-row--head" role="row">
                  <span role="columnheader">Platform</span><span role="columnheader">Standard MOQ</span><span role="columnheader">Customization</span><span role="columnheader">Indicative lead</span>
                </div>
                <div class="commercial-row" role="row"><strong role="cell"><a href="/products/royal-slim">Royal Slim ↗</a></strong><span role="cell">5,000 units</span><span role="cell">Liquid · pack · finish</span><span role="cell">30–40 days</span></div>
                <div class="commercial-row" role="row"><strong role="cell"><a href="/products/royal-classic">Royal Classic ↗</a></strong><span role="cell">5,000 units</span><span role="cell">Liquid · pack · finish</span><span role="cell">30–40 days</span></div>
                <div class="commercial-row" role="row"><strong role="cell"><a href="/products/fusion-one">Fusion One ↗</a></strong><span role="cell">5,000 units</span><span role="cell">CMF · logo · pack</span><span role="cell">35–45 days</span></div>
                <div class="commercial-row" role="row"><strong role="cell"><a href="/products/arc-pod-s">Arc Pod S ↗</a></strong><span role="cell">5,000 units</span><span role="cell">Shell · wrap · coil</span><span role="cell">30–40 days</span></div>
                <div class="commercial-row" role="row"><strong role="cell"><a href="/products/core-20">Core 20 ↗</a></strong><span role="cell">5,000 units</span><span role="cell">CMF · UI · pack</span><span role="cell">40–50 days</span></div>
                <div class="commercial-row" role="row"><strong role="cell"><a href="/products/ai-pulse">AI Pulse ↗</a></strong><span role="cell">5,000 units</span><span role="cell">Flavor · UI · artwork</span><span role="cell">30–45 days</span></div>
                <div class="commercial-row" role="row"><strong role="cell"><a href="/products/e-liquid">E-Liquid ↗</a></strong><span role="cell">5,000 units</span><span role="cell">Flavor · formulation · pack</span><span role="cell">Project dependent</span></div>
              </div>
              <p class="data-note data-note--dark">Terms are non-binding estimates for planning only. Final MOQ, lead time, specifications and available customization depend on configuration, market and compliance requirements.</p>
            </div>

            <div class="partner-models">
              <div class="partner-models__intro reveal">
                <p class="eyebrow">Three ways to work</p>
                <h3>Choose the level of ownership your market needs.</h3>
              </div>
              <article class="partner-model reveal">
                <span>01</span><h4>Lusmind distribution</h4><p>Carry the Lusmind portfolio with coordinated products, packaging and brand assets.</p>
              </article>
              <article class="partner-model reveal reveal--delay-1">
                <span>02</span><h4>Private label</h4><p>Configure proven platforms with your identity, finish system, flavors and packaging.</p>
              </article>
              <article class="partner-model reveal reveal--delay-2">
                <span>03</span><h4>Joint development</h4><p>Build a market-specific product around an agreed industrial, technical and commercial brief.</p>
              </article>
            </div>
          </div>
        </section>

        <section class="assurance light-section" aria-labelledby="assurance-title">
          <div class="page-width">
            <div class="section-index reveal"><span>Market readiness</span></div>
            <div class="assurance__grid">
              <div class="assurance__title">
                <h2 id="assurance-title" class="reveal">Evidence before<br /><em>ambition.</em></h2>
                <p class="reveal reveal--delay-1">A responsible launch begins with the destination market—not with a generic certificate list.</p>
              </div>
              <div class="assurance__content reveal reveal--delay-2">
                <p>Our project workflow can support documentation and testing paths commonly requested for adult nicotine products and electronic devices. Final requirements are mapped by SKU and jurisdiction with the buyer’s compliance team.</p>
                <ul class="check-list">
                  <li><span>01</span> Material and component documentation</li>
                  <li><span>02</span> Battery transport and safety test coordination</li>
                  <li><span>03</span> Market-specific labeling and packaging review</li>
                  <li><span>04</span> Batch, inspection and production records</li>
                </ul>
                <p class="legal-note">No certification or market authorization is implied by this website. Availability and documentation vary by product, configuration and market.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="company" id="company" aria-labelledby="company-title">
          <div class="company__media">
            <img data-src="${royalClassicYachtAsset.url}" alt="Lusmind Royal Classic presented aboard a yacht" width="1365" height="768" loading="lazy" decoding="async" />
          </div>
          <div class="company__shade" aria-hidden="true"></div>
          <div class="company__content page-width">
            <div class="section-index section-index--dark reveal"><span>Loose your mind</span></div>
            <div class="company__statement">
              <p class="eyebrow reveal">The Lusmind position</p>
              <h2 id="company-title" class="reveal reveal--delay-1">Curious by design.<br />Disciplined by delivery.</h2>
              <p class="reveal reveal--delay-2">Lusmind is a product-led nicotine brand and development partner. We combine a restless approach to form with a structured approach to getting products approved, produced and placed.</p>
              <div class="company__actions reveal reveal--delay-3"><a class="button button--acid" href="#contact">Build your next range</a><a class="button button--line" href="/products/royal-heat">Explore the Royal Heat series ↗</a></div>
            </div>
            <div class="company__values">
              <span>Industrial clarity</span><span>Market curiosity</span><span>Commercial discipline</span>
            </div>
          </div>
        </section>

        <section class="faq light-section" aria-labelledby="faq-title">
          <div class="page-width faq__grid">
            <div class="faq__intro">
              <div class="section-index reveal"><span>Partner FAQ</span></div>
              <h2 id="faq-title" class="reveal">Before we<br /><em>start talking.</em></h2>
              <p class="reveal reveal--delay-1">The short answers to the questions most wholesale partners ask first.</p>
            </div>
            <div class="faq__list reveal reveal--delay-1">
              <details>
                <summary>Do you sell directly to consumers?<span></span></summary>
                <p>This website is structured for trade inquiries. Consumer availability depends on appointed distributors and local market rules.</p>
              </details>
              <details>
                <summary>Can we order below the stated MOQ?<span></span></summary>
                <p>Sample and pilot quantities may be available for qualified projects. Production orders generally follow the indicative MOQ shown for each platform.</p>
              </details>
              <details>
                <summary>What can be customized?<span></span></summary>
                <p>Options may include color and finish, logo application, packaging, user-interface details, coil or output configuration, and flavor direction. Scope varies by platform.</p>
              </details>
              <details>
                <summary>Can you support market compliance?<span></span></summary>
                <p>We can coordinate product documentation and applicable testing pathways, but the importer or brand owner remains responsible for final market authorization and local legal review.</p>
              </details>
              <details>
                <summary>How do samples and payments work?<span></span></summary>
                <p>After project qualification, the commercial team provides a sample plan, quotation, payment milestones and an indicative production schedule for approval.</p>
              </details>
            </div>
          </div>
        </section>

        <section class="contact dark-section" id="contact" aria-labelledby="contact-title">
          <div class="contact__signal" aria-hidden="true"></div>
          <div class="page-width">
            <div class="section-index section-index--dark reveal"><span>Open a project</span></div>
            <div class="contact__grid">
              <div class="contact__intro">
                <p class="eyebrow reveal">Distributor · Wholesale · OEM / ODM</p>
                <h2 id="contact-title" class="reveal reveal--delay-1">Tell us where<br />you want to go.</h2>
                <p class="reveal reveal--delay-2">A useful first message includes your market, channel, product interest, target quantity and launch timing.</p>
                <div class="contact__direct reveal reveal--delay-3">
                  <span>Direct inquiries</span>
                  <a href="mailto:support@lusmind.com">support@lusmind.com</a>
                  <small>Typical reply target: within two business days</small>
                </div>
              </div>

              <form class="inquiry-form reveal reveal--delay-1" id="inquiry-form">
                <div class="form-row">
                  <label>Full name<input type="text" name="name" autocomplete="name" required placeholder="Your name" /></label>
                  <label>Company<input type="text" name="company" autocomplete="organization" required placeholder="Company name" /></label>
                </div>
                <div class="form-row">
                  <label>Business email<input type="email" name="email" autocomplete="email" required placeholder="name@company.com" /></label>
                  <label>Target market<input type="text" name="market" required placeholder="Country / region" /></label>
                </div>
                <div class="form-row">
                  <label>Product interest
                    <select name="product" id="product-interest" required>
                      <option value="">Select a platform</option>
                      <option>Royal Slim</option><option>Royal Classic</option><option>Fusion One</option><option>Arc Pod S</option><option>Core 20</option><option>AI Pulse</option><option>E-Liquid range</option><option>Multiple platforms</option>
                    </select>
                  </label>
                  <label>Estimated quantity
                    <select name="quantity" required>
                      <option value="">Select a range</option>
                      <option>5,000–9,999 units</option><option>10,000–49,999 units</option><option>50,000+ units</option><option>Carton program</option>
                    </select>
                  </label>
                </div>
                <a class="form-product-link" href="/products/ai-pulse" data-interest-product-link hidden>View selected product details <span aria-hidden="true">↗</span></a>
                <label>Project brief<textarea name="message" rows="5" required placeholder="Tell us about your channel, timeline and customization needs."></textarea></label>
                <label class="consent"><input type="checkbox" name="consent" required /><span>I confirm that I represent a legitimate adult-only trade business and agree to be contacted about this inquiry.</span></label>
                <div class="form-submit">
                  <button class="button button--acid" type="submit">Prepare inquiry <span aria-hidden="true">↗</span></button>
                  <p id="form-status" role="status" aria-live="polite"></p>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer class="site-footer">
        <div class="page-width">
          <div class="footer__top">
            <a class="footer__brand" href="#top"><img src="/assets/brand/lusmind-logo-720.webp" alt="Lusmind" width="360" height="79" /></a>
            <p>Product systems for adult markets.<br />Built with intent. Scaled with discipline.</p>
            <div class="footer__nav">
              <a href="/products/royal-slim">Royal Slim</a><a href="/products/royal-classic">Royal Classic</a><a href="/products/royal-heat">Royal Heat series</a><a href="/products/fusion-one">Fusion One</a><a href="/products/arc-pod-s">Arc Pod S</a><a href="/products/core-20">Core 20</a><a href="/products/ai-pulse">AI Pulse</a><a href="/products/e-liquid">E-Liquid</a><a href="/flavor">Flavor</a><a href="#technology">Technology</a><a href="#wholesale">Wholesale</a><a href="#contact">Contact</a>
            </div>
          </div>
          <div class="footer__legal">
            <p>WARNING: Nicotine is an addictive chemical. Products shown are intended only for adults of legal smoking age and are not smoking-cessation devices. Availability is subject to local law.</p>
            <p>IQOS and TEREA are trademarks of their respective owners. Lusmind is not affiliated with or endorsed by those owners. Compatibility references, where applicable, describe form-factor intent only and require final validation.</p>
          </div>
          <div class="footer__bottom">
            <span>© 2026 Lusmind. All rights reserved.</span>
            <span>Preliminary B2B product presentation / V1.0</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>

    <dialog class="comparison-dialog" id="comparison-dialog" aria-labelledby="compare-title">
      <div class="dialog__header">
        <div><p class="eyebrow">Portfolio matrix / 07 products</p><h2 id="compare-title">Compare products</h2></div>
        <button class="dialog__close" type="button" data-compare-close aria-label="Close comparison">×</button>
      </div>
      <div class="dialog__body">
        <div class="comparison-grid">
          <article><span>01A</span><h3><a href="/products/royal-slim">Royal Slim ↗</a></h3><p>Cigarette format</p><dl><div><dt>E-liquid</dt><dd>2.2 mL</dd></div><div><dt>Battery</dt><dd>250 mAh</dd></div><div><dt>Coil</dt><dd>1.0 / 1.5 Ω</dd></div></dl></article>
          <article><span>01B</span><h3><a href="/products/royal-classic">Royal Classic ↗</a></h3><p>Cigarette format</p><dl><div><dt>E-liquid</dt><dd>1.8 mL</dd></div><div><dt>Battery</dt><dd>200 mAh</dd></div><div><dt>Coil</dt><dd>1.0 / 1.5 Ω</dd></div></dl></article>
          <article><span>02</span><h3><a href="/products/fusion-one">Fusion One ↗</a></h3><p>Hybrid device</p><dl><div><dt>Battery</dt><dd>300 mAh</dd></div><div><dt>Pod</dt><dd>2 mL</dd></div><div><dt>Coil</dt><dd>0.8 / 1.2 Ω</dd></div></dl></article>
          <article><span>03</span><h3><a href="/products/arc-pod-s">Arc Pod S ↗</a></h3><p>Refillable pod</p><dl><div><dt>Battery</dt><dd>600 mAh</dd></div><div><dt>E-liquid</dt><dd>2 mL + 10 mL</dd></div><div><dt>Power</dt><dd>14 W</dd></div></dl></article>
          <article><span>04</span><h3><a href="/products/core-20">Core 20 ↗</a></h3><p>Heat-not-burn</p><dl><div><dt>Sessions</dt><dd>Up to 20</dd></div><div><dt>Preheat</dt><dd>20 sec</dd></div><div><dt>MOQ</dt><dd>5,000 units</dd></div></dl></article>
          <article><span>05</span><h3><a href="/products/ai-pulse">AI Pulse ↗</a></h3><p>AI disposable</p><dl><div><dt>E-liquid</dt><dd>30 mL</dd></div><div><dt>Battery</dt><dd>850 mAh</dd></div><div><dt>Power</dt><dd>25 W</dd></div></dl></article>
          <article><span>06</span><h3><a href="/products/e-liquid">E-Liquid ↗</a></h3><p>Flavor platform</p><dl><div><dt>Flavors</dt><dd>24 profiles</dd></div><div><dt>Nicotine</dt><dd>On inquiry</dd></div><div><dt>Artwork</dt><dd>US / ME</dd></div></dl></article>
        </div>
        <p class="data-note">All specifications are provisional concept data pending final engineering, testing and commercial confirmation.</p>
      </div>
    </dialog>
`;
