<script lang="ts">
  import './hero.css'

  interface Props {
    heading: string
    subHeading: string
  }

  const { heading, subHeading }: Props = $props()
</script>

<section class="hero" aria-labelledby="hero-heading">
  <h1 class="hero__heading" id="hero-heading">
    {heading}
  </h1>
  <p class="hero__subheading">{subHeading}</p>
</section>
