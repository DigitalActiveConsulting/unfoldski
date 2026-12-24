# Check highlighted ER relationships

Use a disposable drawing with this Current diagram.

```mermaid
erDiagram
  STORES ||--o{ ITEMS : stocks
```

Replace it in one step with this After diagram.

```mermaid
erDiagram
  SHOPS ||--o{ PRODUCTS : sells
  PRODUCTS ||--o{ REVIEWS : receives
```

1. Compare Current and After at 1540 × 940. Confirm one removed link on the left and two added links on the right.
2. Press Fit. For every link, check that the two bars are separate, the circle has a clear center, and the three branches of the crow’s foot are visible. The label must sit between the end symbols without touching them.
3. Zoom in three times and pan to each endpoint. Check the same details.
4. Switch themes and repeat. The circle center should match the panel and mask the connector in both themes.
