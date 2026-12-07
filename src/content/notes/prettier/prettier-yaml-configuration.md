---
title: 'Prettier Configuration (YAML/YML)'
description:
  'A Prettier config in YAML with no semicolons, single quotes, and import
  sorting through @ianvs/prettier-plugin-sort-imports.'
published: 'December 7, 2026 09:56'
tags: ['prettier', 'yaml', 'yml']
---

```yaml
arrowParens: avoid
bracketSpacing: true
endOfLine: lf
printWidth: 80
semi: false
singleQuote: true
tabWidth: 2
trailingComma: none
plugins:
  - '@ianvs/prettier-plugin-sort-imports'
importOrder:
  - '^react$'
  - '<BUILTIN_MODULES>'
  - '<THIRD_PARTY_MODULES>'
  - '^types$'
  - '^@types'
  - '^@[a-zA-Z0-9-]+/'
  - '^@/.*$'
  - "^\\w+/"
  - "^\\.\\.?.*$"
  - "\\.css$"
```
