<script lang="ts">
  import './footer.css'
  import { author } from '#lib'

  const tagline = `© ${String(new Date().getFullYear())} ${author} · All Rights Reserved.`
</script>

<footer class="footer">
  <p class="footer__copyright">
    <span class="footer__marquee">
      <span class="footer__group">{tagline}</span>
      <span class="footer__group" aria-hidden="true">{tagline}</span>
      <span class="footer__group" aria-hidden="true">{tagline}</span>
    </span>
  </p>
</footer>
