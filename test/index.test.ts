import { describe, expect, it } from "vitest";

import { filterMap } from "../src/index.js";

describe("filterMap", () => {
  it("filters entries in order and passes map context", () => {
    const input = new Map([
      ["a", 1],
      ["b", 2],
      ["c", 3],
    ]);
    expect([
      ...filterMap(input, (value, key, map) => value % 2 === 1 && map.has(key)),
    ]).toEqual([
      ["a", 1],
      ["c", 3],
    ]);
    expect(input.size).toBe(3);
  });
  it("handles empty input", () =>
    expect(filterMap(new Map(), () => true).size).toBe(0));
});
