---
title: 'Prettier Configuration (TypeScript)'
description:
  'A typed Prettier config in TypeScript with no semicolons, single quotes, and
  import sorting through @ianvs/prettier-plugin-sort-imports.'
published: 'December 7, 2026 09:50'
tags: ['prettier', 'typescript']
---

```typescript
import type { Config } from 'prettier'

const config: Config = {
  arrowParens: 'avoid',
  bracketSpacing: true,
  endOfLine: 'lf',
  printWidth: 80,
  semi: false,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'none',
  plugins: ['@ianvs/prettier-plugin-sort-imports'],
  importOrder: [
    '^react$',
    '<BUILTIN_MODULES>',
    '<THIRD_PARTY_MODULES>',
    '^types$',
    '^@types',
    '^@[a-zA-Z0-9-]+/',
    '^@/.*$',
    '^\\w+/',
    '^\\.\\.?.*$',
    '\\.css$',
  ],
}

export default config
```
