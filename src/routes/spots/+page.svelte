<script>
	import { ArrowUpRight, ChevronDown, ChevronRight, Dumbbell, Map, MapPin } from '@lucide/svelte';
	import { t } from 'svelte-i18n';
	import PlacelistFilter from '$lib/components/PlacelistFilter.svelte';
</script>

<section class="spotlight" aria-labelledby="spot-title">
	<div class="intro">
		<div class="eyebrow"><MapPin size={16} aria-hidden="true" />{$t('spots.title')}</div>
		<h1 id="spot-title">Parkour<span>.</span>Spot</h1>
		<p>{$t('spots.parkourSpotDescription')}</p>
		<a class="open-map" href="https://parkour.spot/" target="_blank" rel="noopener noreferrer">
			{$t('spots.parkourSpotButton')} <ArrowUpRight size={20} aria-hidden="true" />
		</a>
		<small>{$t('spots.credit')}</small>
	</div>
	<div class="preview" aria-hidden="true">
		<picture>
			<source media="(prefers-reduced-motion: reduce)" srcset="/images/hero-images/363de2f1-1c2d-4d56-8f11-06194e91d351_rw_1920.webp" />
			<img src="/images/parkour-spot-app-device-mockup.webp" width="250" height="529" fetchpriority="high" alt="" />
		</picture>
	</div>
</section>

<section class="alternatives" aria-labelledby="indoor-title">
	<h2 id="indoor-title">{$t('spots.indoorSpotsTitle')}</h2>
	<a class="row" href="https://parkour.spot/list/TERjePbjxp849xKTsvrQ" target="_blank" rel="noopener noreferrer">
		<MapPin size={20} aria-hidden="true" />
		{$t('tools.gymFinder.parkourSpotList')}
		<ArrowUpRight size={18} aria-hidden="true" />
	</a>
	<a class="row" href="/tools/gym-finder">
		<Dumbbell size={20} aria-hidden="true" />
		{$t('spots.findGym')}
		<ChevronRight size={18} aria-hidden="true" />
	</a>
</section>

<details class="other-maps">
	<summary class="row">
		<Map size={20} aria-hidden="true" />
		{$t('spots.spotMapsTitle')}
		<ChevronDown size={18} aria-hidden="true" />
	</summary>
	<PlacelistFilter />
	<a class="share-map" href="/tools/spot-map-finder#add-map">{$t('spots.shareSpotList')} →</a>
</details>

<a class="citylegends" href="https://citylegends.io/download-app" target="_blank" rel="noopener noreferrer">
	CityLegends <ArrowUpRight size={15} aria-hidden="true" />
</a>

<style>
	.spotlight {
		position: relative;
		isolation: isolate;
		margin: 0;
		display: grid;
		grid-template-columns: 55% 45%;
		background: #083d4c;
		color: #fff;
		overflow: hidden;
		border-radius: 20px;
	}

	.intro {
		padding: clamp(32px, 5vw, 72px) 0 clamp(32px, 5vw, 72px) clamp(28px, 5vw, 72px);
		align-self: center;
	}

	.eyebrow {
		display: flex;
		align-items: center;
		gap: 6px;
		color: #8debd9;
		font: 700 13px/1.3 var(--primaryFont);
		text-transform: uppercase;
		letter-spacing: .1em;
	}

	.intro h1 {
		font: 800 clamp(42px, 6vw, 80px)/1.1 var(--primaryFont) !important;
		color: white;
		letter-spacing: -.025em;
		margin: 14px 0;
		padding: 0;
	}

	.intro h1 span { color: #67ecd0; }

	.intro p {
		color: #e4f4f6;
		max-width: 39ch;
		margin: 0;
		font: 450 clamp(16px, 1.55vw, 21px)/1.5 var(--primaryFont);
	}

	.spotlight .open-map {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 12px;
		background: #81f2d5;
		color: #07333e;
		font: 750 17px/1.3 var(--primaryFont);
		margin: 26px 0 14px;
		padding: 15px 22px;
		border-radius: 10px;
		text-decoration: none;
	}

	/* The phone preview and the title open the same map as the button. */
	.open-map::after { content: ''; position: absolute; inset: 0; z-index: 1; }
	.open-map:hover, .open-map:focus-visible { background: white; }
	.open-map:focus-visible { outline: 3px solid white; outline-offset: 5px; }
	.intro small { display: block; color: #b7d8df; font-size: 13px; line-height: 1.5; }

	.preview {
		position: relative;
		z-index: -1;
		background: radial-gradient(circle at 50% 65%, #197d8a, transparent 70%);
	}

	.preview::before {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-radial-gradient(circle at 52% 64%, transparent 0 48px, #94ffea30 49px 50px);
		mask-image: linear-gradient(90deg, transparent, black 36%);
	}

	.preview img {
		position: absolute;
		width: min(57%, 265px);
		height: auto;
		top: 12%;
		left: 50%;
		transform: translateX(-50%) rotate(9deg);
		filter: drop-shadow(0 10px 20px #001c2680);
	}

	.alternatives { margin: 0; }
	.alternatives h2 {
		font-size: clamp(21px, 3vw, 26px) !important;
		margin: 30px 0 10px;
		color: var(--color-foreground);
	}

	.alternatives .row, .other-maps summary {
		display: grid;
		grid-template-columns: 20px minmax(0, 1fr) 18px;
		align-items: center;
		gap: 12px;
		padding: 17px 0;
		border-bottom: 1px solid var(--color-border);
		color: var(--color-foreground);
		font: 600 16px/1.4 var(--primaryFont);
		text-decoration: none;
		cursor: pointer;
	}

	.row :global(svg) { color: var(--color-primary); }
	.row:hover { color: var(--color-primary); }
	.other-maps summary::-webkit-details-marker { display: none; }
	.other-maps[open] summary { margin-bottom: 16px; }
	.other-maps[open] summary :global(svg:last-child) { transform: rotate(180deg); }
	.other-maps .share-map, a.citylegends {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 12px 0;
		color: var(--color-primary);
		font: 600 15px/1.4 var(--primaryFont);
	}
	a.citylegends { color: var(--color-muted-foreground); font-size: 14px; margin-top: 8px; }

	@media (width >= 60rem) {
		:global(main.main-content):has(> .spotlight) { margin-top: 0; padding-top: 40px; }
	}

	@media (width < 60rem) {
		.spotlight { margin-top: 10px; }
		.intro { padding: 28px 0 28px 26px; }
		.intro h1 { font-size: clamp(32px, 6.7vw, 60px) !important; }
		.spotlight .open-map { margin: 18px 0 10px; padding: 14px 18px; font-size: 16px; }
	}

	@media (width < 600px) {
		.spotlight { grid-template-columns: 1fr; border-radius: 16px; }
		.intro { padding: 24px 20px 0; }
		.intro h1 { margin: 10px 0; font-size: clamp(32px, 10.6vw, 54px) !important; }
		.spotlight .open-map { width: 100%; }
		.preview { height: clamp(150px, 50vw, 230px); }
		.preview::before { mask-image: linear-gradient(transparent, black 50%); }
		.preview img { top: 16%; width: min(60%, 220px); transform: translateX(-50%) rotate(-7deg); }
		.alternatives h2 { margin-top: 24px; }
	}

	@media (height < 480px) and (width >= 600px) {
		.intro { padding-block: 16px; }
		.intro h1 { margin: 6px 0; font-size: 36px !important; }
		.spotlight .open-map { margin: 10px 0 6px; padding-block: 12px; }
	}

	@media (prefers-reduced-motion: reduce) {
		.preview img { inset: 0; width: 100%; height: 100%; transform: none; object-fit: cover; filter: none; }
		.preview { margin: 20px; overflow: hidden; border-radius: 12px; }
	}
</style>
