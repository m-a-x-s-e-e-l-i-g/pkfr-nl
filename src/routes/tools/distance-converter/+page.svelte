<script>
  import { t, locale } from 'svelte-i18n';
  import { myShoeSize, friendShoeSize } from '$lib/stores/settings';

  const heroPhoto = '/images/hero-images/7838e054-88de-4896-8fca-f80f125a7aa5_rw_1920.webp';

    // Reactive variables
    let steps = 10;
    let lastUpdated = 'my'; // Track the last updated field

    // Conversion function: Shoe size to foot length in CM (Paris point system)
    const shoeSizeToFootLength = (size) => size * 0.666;

    // Helper function to round to the nearest half
    const roundToNearestHalf = (value) => Math.round(value * 2) / 2;

    // Reactive calculations
    $: myFootLength = shoeSizeToFootLength($myShoeSize);
    $: friendFootLength = shoeSizeToFootLength($friendShoeSize);

    $: valid = $myShoeSize >= 30 && $myShoeSize <= 50 && $friendShoeSize >= 30 &&
        $friendShoeSize <= 50 && steps > 0 && steps <= 99;
    $: metres = steps * (lastUpdated === 'my' ? myFootLength : friendFootLength) / 100;
    $: myMeasuredDistance = lastUpdated === 'my' ? steps
        : valid ? roundToNearestHalf(metres * 100 / myFootLength) : undefined;
    $: friendMeasuredDistance = lastUpdated === 'friend' ? steps
        : valid ? roundToNearestHalf(metres * 100 / friendFootLength) : undefined;

    function updateDistance(value, source) {
        steps = value === '' ? undefined : Number(value);
        lastUpdated = source;
    }
</script>

<div class="mobile-only mobile-heading">
    <h1>{$t('mobile.distance')}</h1>
    <a href="/tools">{$t('nav.tools')} →</a>
</div>

<section class="page-hero desktop-only" style={`--hero-photo: url("${heroPhoto}")`}>
  <div class="hero-content">
    <span class="hero-badge">🧮 Tool</span>
    <h1>Distance Analyzer 5000™</h1>
    <p class="hero-description">
      For centuries traceurs have struggled with a fundamental problem…<br />
      Thanks to this revolutionary technology you can effortlessly convert jump distances to
      <b>the only correct unit: your shoe size</b>.<br />
      Enter your values and measure once and for all!
    </p>
  </div>
</section>

<p class="mobile-only instructions">{$t('mobile.calculate')}</p>
<section class="content-section">
  <div class="converter-grid">
    <div class="converter-card">
      <h2>{$t('mobile.mine')}</h2>
      <div class="fields">
        <label class="field">
          <span class="label">{$t('mobile.size')}</span>
          <input type="number" inputmode="decimal" bind:value={$myShoeSize} class="input" step="0.5" min="30" max="50" required />
        </label>
        <label class="field">
          <span class="label">{$t('mobile.steps')}</span>
          <input
            type="number" inputmode="decimal"
            value={myMeasuredDistance}
            oninput={(e) => updateDistance(e.currentTarget.value, 'my')}
            class="input"
            step="0.5"
            min="1"
            max="99"
            required
          />
        </label>
      </div>
    </div>

    <div class="converter-card">
      <h2>{$t('mobile.friend')}</h2>
      <div class="fields">
        <label class="field">
          <span class="label">{$t('mobile.size')}</span>
          <input type="number" inputmode="decimal" bind:value={$friendShoeSize} class="input" step="0.5" min="30" max="50" required />
        </label>
        <label class="field">
          <span class="label">{$t('mobile.steps')}</span>
          <input
            type="number" inputmode="decimal"
            value={friendMeasuredDistance}
            oninput={(e) => updateDistance(e.currentTarget.value, 'friend')}
            class="input"
            step="0.5"
            min="1"
            max="99"
            required
          />
        </label>
      </div>
    </div>
  </div>
</section>

<section class="content-section">
  <div class="results-card" aria-live="polite">
    <h2>{$t('mobile.result')}</h2>
    {#if valid}
      <p class="measurement"><strong>{metres.toLocaleString($locale, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</strong> {$t('mobile.meters')}</p>
      <p>{roundToNearestHalf(metres / 0.3).toLocaleString($locale)} {$t('mobile.tiles')} · {roundToNearestHalf(metres / 0.05715).toLocaleString($locale)} {$t('mobile.bags')}</p>
    {:else}
      <p>{$t('mobile.invalid')}</p>
    {/if}
  </div>
</section>

<style>
  .page-hero {
    position: relative;
    overflow: hidden;
    --hero-tint: rgba(255, 255, 255, 0.32);
    background: linear-gradient(
      180deg,
      color-mix(in oklab, var(--color-card) 92%, var(--color-primary) 8%) 0%,
      var(--color-background) 100%
    );
    border: 1px solid var(--color-border);
    border-radius: 1rem;
    padding: 4rem 1.5rem;
    margin: 0 0 2rem 0;
    text-align: center;
    color: var(--color-foreground);
  }

  .page-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      linear-gradient(var(--hero-tint), var(--hero-tint)),
      radial-gradient(
        900px 420px at 50% 0%,
        color-mix(in oklab, var(--color-primary) 26%, transparent),
        transparent 60%
      ),
      radial-gradient(
        800px 360px at 15% 15%,
        color-mix(in oklab, var(--color-accent) 18%, transparent),
        transparent 55%
      ),
      var(--hero-photo);
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    opacity: 0.65;
    pointer-events: none;
  }

  :global(.dark) .page-hero {
    --hero-tint: rgba(0, 0, 0, 0.58);
  }

  :global(.dark) .page-hero::before {
    opacity: 0.85;
  }

  .hero-content {
    position: relative;
    z-index: 1;
    max-width: 52rem;
    margin: 0 auto;
  }

  .hero-badge {
    display: inline-block;
    background: color-mix(in oklab, var(--color-card) 80%, transparent);
    border: 1px solid color-mix(in oklab, var(--color-border) 85%, transparent);
    backdrop-filter: blur(8px);
    padding: 0.5rem 1rem;
    border-radius: 2rem;
    font-size: 0.875rem;
    font-weight: 700;
    margin-bottom: 1rem;
  }

  .page-hero h1 {
    font-size: 2.5rem;
    font-weight: 800;
    margin-bottom: 1rem;
    color: var(--color-foreground);
  }

  .hero-description {
    font-size: 1.125rem;
    opacity: 1;
    color: color-mix(in oklab, var(--color-foreground) 78%, transparent);
    max-width: 44rem;
    margin: 0 auto;
  }

  .page-hero :global(a) {
    color: inherit;
    text-decoration-color: currentColor;
    text-underline-offset: 3px;
  }

  .page-hero :global(a:hover) {
    color: inherit;
    text-decoration-thickness: 2px;
  }

  .content-section {
    margin-bottom: 2rem;
  }

  .converter-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }

  @media (max-width: 768px) {
    .converter-grid {
      grid-template-columns: 1fr;
    }
  }

  .converter-card,
  .results-card {
    background: var(--color-card);
    border: 1px solid var(--color-border);
    border-radius: 1rem;
    padding: 2rem;
  }

  .converter-card h2,
  .results-card h2 {
    margin-top: 0;
  }

  .fields {
    margin-top: 1rem;
    display: grid;
    gap: 1rem;
  }

  .field {
    display: grid;
    gap: 0.5rem;
  }

  .label {
    font-weight: 700;
    color: var(--color-foreground);
  }

  @media (width < 48rem) {
    .instructions { margin: 0 0 14px; color: var(--color-muted-foreground); font-size: 15px; line-height: 1.4; }
    .content-section { margin: 0 0 18px; }
    .converter-grid { gap: 12px; grid-template-columns: minmax(0, 1fr); }
    .converter-card { padding: 0; border: 0; background: transparent; }
    .converter-card h2, .results-card h2 { font: 700 17px/1.3 var(--primaryFont) !important; color: var(--color-foreground); margin: 0; }
    .fields { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 6px; }
    .field { min-width: 0; gap: 4px; }
    .label { font-size: 14px; color: var(--color-muted-foreground); font-weight: 500; }
    .input { min-width: 0; font-size: 18px; height: 46px; }
    .results-card { padding: 14px; border-radius: 12px; }
    .results-card p { margin: 4px 0 0; font-size: 15px; line-height: 1.4; }
    .measurement strong { color: var(--color-primary); font-size: 26px; font-variant-numeric: tabular-nums; }
  }
</style>
