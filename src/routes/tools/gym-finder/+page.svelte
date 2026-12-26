<script lang="ts">
	import { onMount } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { ChevronRight, LocateFixed } from '@lucide/svelte';
	import { getGyms } from '$lib/assets/js/gyms.js';
	import { gymPath, gymDescription, gymMapUrl } from '$lib/gymDetails';
	import Autoplay from "embla-carousel-autoplay";
	import * as Carousel from "$lib/components/ui/carousel/index.js";
	import * as Alert from "$lib/components/ui/alert/index.js";
	import Icon from 'svelte-awesome';
	import locationArrow from 'svelte-awesome/icons/locationArrow';
	import { Image } from "@unpic/svelte";
	import { slide } from 'svelte/transition';
	import { t, locale } from 'svelte-i18n';


	const mobile = new MediaQuery('(width < 60rem)', false);
	let latitude = $state<number>();
	let longitude = $state<number>();
	let query = $state('');
	let locating = $state(false);
	let failed = $state(false);

	function locate() {
		if (!navigator.geolocation) {
			failed = true;
			return;
		}
		locating = true;
		failed = false;
		navigator.geolocation.getCurrentPosition(({ coords }) => {
			latitude = coords.latitude;
			longitude = coords.longitude;
			locating = false;
		}, () => {
			failed = true;
			locating = false;
		}, { timeout: 10000 });
	}

	onMount(() => {
		if (!mobile.current) locate();
	});

	const gyms = $derived(getGyms(latitude, longitude));
	const term = $derived(query.trim().toLowerCase());
	const results = $derived(mobile.current && term
		? gyms.filter((gym) => [gym.name, gym.city, gym.address].some(value => value.toLowerCase().includes(term)))
		: gyms);
	const mapUrl = 'https://maps.app.goo.gl/4n4oQeJ4FysKAkcy5?g_st=ac';
	const listUrl = 'https://parkour.spot/list/TERjePbjxp849xKTsvrQ';
	const heroPhoto = '/images/gyms/jump-freerun/jump-freerun-den-haag-ninja-academy-3.jpg';
</script>

<style>
	.gym-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.5rem;
	}

	.location-notice {
		margin-bottom: 1.5rem;
	}

	.gym-card {
		display: flex;
		flex-direction: column;
		background: var(--color-card);
		box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
		border: 1px solid var(--color-border);
		border-radius: 12px;
		overflow: hidden;
		transition: all 0.3s ease;
		position: relative;
		min-width: 0;
	}

	.gym-card:hover {
		transform: translateY(-4px);
		box-shadow: 0 12px 35px rgba(0, 0, 0, 0.18);
	}

	.gym-content {
		display: flex;
		flex: 1;
		flex-direction: column;
		padding: 1.5rem;
		position: relative;
	}

	.carousel-container {
		position: relative;
		aspect-ratio: 4 / 3;
		background: color-mix(in oklab, var(--color-card) 82%, var(--color-foreground) 18%);
		overflow: hidden;
	}

	.carousel-container :global([role='region']),
	.carousel-container :global(.overflow-hidden),
	.carousel-container :global([data-embla-container]),
	.carousel-container :global([data-embla-slide]) {
		height: 100%;
	}

	.gym-photo-frame {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
	}

	.gym-photo-frame :global(img) {
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
	}

	.gym-photo-frame :global(.gym-photo-backdrop) {
		object-fit: cover;
		filter: blur(24px) brightness(0.7);
		transform: scale(1.12);
	}

	.gym-photo-frame :global(.gym-photo-main) {
		object-fit: contain;
	}

	.gym-name {
		font-size: 1.125rem;
		margin: 0;
		font-weight: 700;
	}

	.gym-distance {
		position: absolute;
		right: 0.875rem;
		bottom: 0.875rem;
		z-index: 1;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 0.875rem;
		border: 1px solid rgba(255, 255, 255, 0.28);
		border-radius: 999px;
		background: rgba(12, 20, 32, 0.84);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
		color: white;
		font-size: 0.875rem;
		font-weight: 700;
		line-height: 1;
		pointer-events: none;
		backdrop-filter: blur(6px);
	}

	.button-group {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
		margin-top: auto;
		padding-top: 1rem;
	}

	.button-group .button {
		margin: 0;
		cursor: pointer;
		flex: 1;
		min-width: 120px;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		font-size: 0.9rem;
	}
	.gym-name a { color: var(--color-foreground); }
	.gym-city { margin: -.25rem 0 .75rem; font-size: .8125rem; color: var(--color-muted-foreground); }
	.gym-summary { margin: 0 0 .75rem; font-size: .875rem; color: var(--color-muted-foreground); line-height: 1.6; }
	.gym-source-note { font-size: .8125rem; font-weight: 600; margin: 0 0 .75rem; }
	.secondary-links { display: flex; flex-wrap: wrap; gap: 1rem; padding-top: 1rem; font-size: .8125rem; }
	.button-group a:focus-visible, .gym-name a:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 4px; }

	@media (max-width: 768px) {
		.location-notice {
			margin-bottom: 1rem;
		}

		.gym-grid {
			grid-template-columns: minmax(0, 1fr);
			gap: 1rem;
		}

		.gym-card {
			border-radius: 8px;
		}

		.gym-content {
			padding: 1rem;
		}

		.gym-name {
			font-size: 1rem;
		}

		.button-group {
			flex-direction: column;
			gap: 0.5rem;
		}

		.button-group .button {
			flex: none;
			min-width: auto;
			font-size: 0.85rem;
			width: 100%;
			margin: 0;
		}
	}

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
		max-width: 56rem;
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
		font-weight: 600;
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
		max-width: 42rem;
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

	.hero-actions {
		margin-top: 1.5rem;
		display: flex;
		justify-content: center;
	}

	@media (width < 60rem) {
		.search { min-height: 48px; font-size: 16px; }
		.finder-controls {
			display: flex;
			align-items: center;
			justify-content: space-between;
			font-size: 14px;
			color: var(--color-muted-foreground);
			margin: 4px 0;
		}
		.finder-controls button, .clear {
			display: inline-flex;
			align-items: center;
			gap: 6px;
			min-height: 44px;
			color: var(--color-primary);
			font-size: 15px;
			font-weight: 600;
		}
		.finder-controls .located { text-decoration: underline; text-underline-offset: 4px; }
		.notice { font-size: 15px; }
		.gym-grid { gap: 0; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); column-gap: 24px; }
		.gym-row {
			display: grid;
			align-items: center;
			grid-template-columns: clamp(72px, 23vw, 110px) minmax(0, 1fr) 18px;
			gap: 12px;
			padding: 14px 0;
			border-top: 1px solid var(--color-border);
			text-decoration: none;
			color: var(--color-muted-foreground);
			font-size: 14px;
			line-height: 1.4;
			overflow-wrap: anywhere;
		}
		.gym-row :global(img) {
			width: 100%;
			aspect-ratio: 5/4;
			object-fit: cover;
			background: var(--color-muted);
			border-radius: 8px;
		}
		.gym-row h2 { font: 700 16px/1.3 var(--primaryFont) !important; color: var(--color-foreground); margin: 0 0 4px; }
		.gym-row small { display: block; font-size: 13px; font-weight: 600; }
		.list-link { padding: 14px 0; font-size: 15px; color: var(--color-primary); }
	}
</style>


<div class="mobile-only">
	<div class="mobile-heading">
		<h1>{$t('tools.gymFinder.heading')}</h1>
		<a href={mapUrl} target="_blank" rel="noopener noreferrer">{$t('mobile.map')} ↗</a>
	</div>
	<input type="search" class="input search" bind:value={query}
		aria-label={$t('openGymSchedule.search')} placeholder={$t('openGymSchedule.search')} />
	<div class="finder-controls">
		<span role="status">{$t('mobile.totalGyms', { values: { count: results.length } })}</span>
		<button type="button" disabled={locating} class:located={latitude != null} onclick={locate}>
			<LocateFixed size={16} aria-hidden="true" />
			{$t(locating ? 'mobile.locating' : 'mobile.nearby')}
		</button>
	</div>
	{#if failed}<p class="notice" role="status">{$t('mobile.locationFailed')}</p>{/if}
	{#if !results.length}<button class="clear" onclick={() => query = ''}>{$t('mobile.showAll')}</button>{/if}
</div>

<section class="page-hero desktop-only" style={`--hero-photo: url(\"${heroPhoto}\")`}>
	<div class="hero-content">
		<span class="hero-badge">📍 Tool</span>
		<h1>{$t('tools.gymFinder.heading')}</h1>
		<p class="hero-description">{@html $t('tools.gymFinder.intro').replace('{count}', `${gyms.length}`)}</p>
		<div class="hero-actions">
			<a
				class="button"
				href={mapUrl} target="_blank" rel="noopener noreferrer"
			>
				{$t('tools.gymFinder.viewAllOnMap')}
			</a>
		</div>
		<p class="mt-4">
			<a href={listUrl} target="_blank" rel="noopener noreferrer">
				{$t('tools.gymFinder.parkourSpotList')} ↗
			</a>
		</p>
	</div>
</section>

{#if !latitude && !longitude}
	<div class="location-notice desktop-only" transition:slide>
		<Alert.Root>
			<Icon data={locationArrow} class="h-4 w-4"/>
			<Alert.Title>{$t('tools.gymFinder.permissionTitle')}</Alert.Title>
			<Alert.Description>
				{$t('tools.gymFinder.permissionDescription')}
			</Alert.Description>
		</Alert.Root>
	</div>
{/if}
<div class="gym-grid">
	{#each results as gym (gym.slug)}
		{#if mobile.current}
			<a href={gymPath(gym)} class="gym-row">
				<Image src={`/${gym.images[0]}`} width={160} height={128}
					layout="constrained" alt="" loading="lazy"
					cdn={import.meta.env.DEV ? undefined : "netlify"} />
				<div>
					<h2>{gym.name}</h2>
					<span>{gym.city}{#if gym.distance != null}{' · '}{gym.distance.toFixed(1)} km{/if}</span>
					{#if gym.note}<small>{$t('gymDetails.locationNotice')}</small>{/if}
				</div>
				<ChevronRight size={18} aria-hidden="true" />
			</a>
		{:else}
			<div class="gym-card">
				<div class="carousel-container">
					<Carousel.Root
						plugins={[
							Autoplay({
							delay: 2000,
							}),
						]}
						>
						<Carousel.Content>
							{#each gym.images as image}
								<Carousel.Item>
									<div class="gym-photo-frame">
										<Image
											src={`/${image}`}
											layout="constrained"
											alt=""
											aria-hidden="true"
											class="gym-photo-backdrop"
											cdn={import.meta.env.DEV ? undefined : "netlify"}
										/>
										<Image
											src={`/${image}`}
											layout="constrained"
											alt={gym.name}
											class="gym-photo-main"
											cdn={import.meta.env.DEV ? undefined : "netlify"}
										/>
									</div>
								</Carousel.Item>
							{/each}
						</Carousel.Content>
					</Carousel.Root>
					{#if latitude && longitude}
						<div class="gym-distance"><Icon data={locationArrow} class="h-3 w-3"/>{gym.distance.toFixed(1)} km</div>
					{/if}
				</div>
				<div class="gym-content">
					<h2 class="gym-name"><a href={gymPath(gym)}>{gym.name}</a></h2>
					<p class="gym-city">{gym.city}</p>
					<p class="gym-summary">{gymDescription(gym, $locale)}</p>
					{#if gym.note}<p class="gym-source-note">{$t('gymDetails.locationNotice')}</p>{/if}
					<div class="button-group">
						<a class="button" href={gymPath(gym)}>{$t('gymDetails.viewGym')} →</a>
					</div>
					<div class="secondary-links">
						{#if !gym.locationUnconfirmed}<a href={gymMapUrl(gym)} target="_blank" rel="noopener noreferrer">{$t('tools.gymFinder.viewLocation')} ↗</a>{/if}
						<a href={gym.website} target="_blank" rel="noopener noreferrer">{$t('tools.gymFinder.visitWebsite')} ↗</a>
					</div>
				</div>
			</div>
		{/if}
	{/each}
</div>
<a class="mobile-only list-link" href={listUrl} target="_blank" rel="noopener noreferrer">
	{$t('tools.gymFinder.parkourSpotList')} ↗
</a>
