# `@lucid-softworks/map-filter`

Filter Map entries into a new Map.

```ts
import { filterMap } from "@lucid-softworks/map-filter";

const scores = new Map([
  ["Ada", 12],
  ["Grace", 9],
]);
filterMap(scores, (score) => score >= 10);
```

See the exported types and tests for exact edge-case behavior.
