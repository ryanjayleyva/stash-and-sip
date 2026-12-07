<script lang="ts">
  import NotFound from '#lib/components/NotFound.svelte'
  import { page } from '$app/state'
</script>

<NotFound status={page.status} path={page.url.pathname} />
