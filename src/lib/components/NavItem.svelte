<script lang="ts">
	import { currentPage, isMenuOpen } from '$lib/assets/js/store'

	let { href, children } = $props();
	const isExternal = $derived(href?.startsWith('http'));

	let isCurrentPage = $derived($currentPage.startsWith(href))

	const closeMenu = () => isMenuOpen.set(false)
</script>


<li>
	<a
		href={href}
		onclick={closeMenu}
		class:active={isCurrentPage}
		aria-current={isCurrentPage ? 'page' : false}
		target={isExternal ? '_blank' : undefined}
		rel={isExternal ? 'noopener noreferrer' : undefined}
	>
		{@render children?.()}
	</a>
</li>