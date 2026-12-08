---
title: 'Svelte Scoped CSS Over BEM'
description:
  'Why short class names in a Svelte component style block replace BEM prefixes.'
published: 'December 8, 2026 14:00'
tags: ['svelte', 'css']
---

I stopped using BEM in my Svelte components because it solves a problem Svelte
already solves. BEM keeps class names from colliding in one global stylesheet,
but every rule in a component's `<style>` block is compiled with a hash class,
so `.item` in one component can never match `.item` in another. A prefix like
`note-links__item` only repeats what the compiler guarantees, so I use plain
names.

```svelte
<ul class="list">
  <li class="item">...</li>
</ul>

<style>
  .list {
    display: grid;
  }
  .item {
    color: var(--color-text);
  }
</style>
```

I still reach for BEM-style names in a few places where scoping does not help.
That means global stylesheets like `prose.css`, selectors wrapped in
`:global(...)` for markup the component does not render itself, and classes
shared across components.
