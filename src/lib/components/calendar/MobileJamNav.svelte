<script>
    import { t } from 'svelte-i18n';

    let { active } = $props();
    const pages = [
        { href: '/jams', label: 'mobile.country', title: 'nav.shortJams' },
        { href: '/jams/europe', label: 'jams.europeShort', title: 'mobile.europe' },
        { href: '/jams/archive', label: 'mobile.archive', title: 'jamArchive.badge' }
    ];
</script>

<div class="mobile-only">
    <div class="mobile-heading">
        <h1>{$t(pages.find((page) => page.href === active).title)}</h1>
        {#if active === '/jams'}
            <a href="#submit-jam">{$t('mobile.addJam')} ↓</a>
        {/if}
    </div>
    <nav class="mobile-tabs" aria-label={$t('nav.jams')}>
        {#each pages as page}
            <a href={page.href} aria-current={active === page.href ? 'page' : undefined}>
                {$t(page.label)}
            </a>
        {/each}
    </nav>
</div>
