---
title: 'Prettier Configuration (JSON)'
description:
  'A Prettier config in JSON with no semicolons, single quotes, and import
  sorting through @ianvs/prettier-plugin-sort-imports.'
published: 'December 7, 2026 09:53'
tags: ['prettier', 'json']
---

```json
{
  "arrowParens": "avoid",
  "bracketSpacing": true,
  "endOfLine": "lf",
  "printWidth": 80,
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "none",
  "plugins": ["@ianvs/prettier-plugin-sort-imports"],
  "importOrder": [
    "^react$",
    "<BUILTIN_MODULES>",
    "<THIRD_PARTY_MODULES>",
    "^types$",
    "^@types",
    "^@[a-zA-Z0-9-]+/",
    "^@/.*$",
    "^\\w+/",
    "^\\.\\.?.*$",
    "\\.css$"
  ]
}
```
