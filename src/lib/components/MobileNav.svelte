<script>
    import House from '@lucide/svelte/icons/house';
    import CalendarDays from '@lucide/svelte/icons/calendar-days';
    import Dumbbell from '@lucide/svelte/icons/dumbbell';
    import MapPin from '@lucide/svelte/icons/map-pin';
    import { t } from 'svelte-i18n';

    let { path } = $props();
    const links = [
        { href: '/', icon: House, label: 'nav.home' },
        { href: '/jams', icon: CalendarDays, label: 'nav.shortJams' },
        { href: '/open-gyms', icon: Dumbbell, label: 'nav.openGyms' },
        { href: '/spots', icon: MapPin, label: 'nav.spots' }
    ];
</script>

<nav class="mobile-nav" aria-label={$t('home.quickNavTitle')}>
    {#each links as { href, icon: Icon, label }}
        <a {href} aria-current={path === href ? 'page' : path.startsWith(href + '/') ? 'location' : undefined}>
            <Icon size={22} aria-hidden="true" />
            {$t(label)}
        </a>
    {/each}
</nav>

<style>
    .mobile-nav { display: none; }

    @media (width < 60rem) {
        .mobile-nav {
            position: fixed;
            z-index: 40;
            inset: auto 0 0;
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            background: var(--color-card);
            border-top: 1px solid var(--color-border);
            padding-bottom: env(safe-area-inset-bottom);
        }

        .mobile-nav a {
            display: grid;
            place-items: center;
            align-content: center;
            gap: 4px;
            min-height: 64px;
            font-size: 12px;
            font-weight: 600;
            color: var(--color-muted-foreground);
            text-decoration: none;
            position: relative;
        }

        .mobile-nav a[aria-current] { color: var(--color-primary); }

        .mobile-nav a[aria-current]::before {
            content: '';
            position: absolute;
            inset: 0 20% auto;
            height: 3px;
            background: currentColor;
        }
    }

    @media (width < 60rem) and (height < 480px) {
        .mobile-nav a {
            display: flex;
            justify-content: center;
            min-height: 46px;
            gap: 6px;
        }
        .mobile-nav :global(svg) { width: 18px; height: 18px; }
    }
</style>
