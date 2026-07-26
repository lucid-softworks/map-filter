/** Returns entries matching predicate, preserving iteration order. */
export function filterMap<K, V>(
  map: ReadonlyMap<K, V>,
  predicate: (value: V, key: K, map: ReadonlyMap<K, V>) => boolean,
): Map<K, V> {
  const result = new Map<K, V>();
  for (const [key, value] of map) {
    if (predicate(value, key, map)) result.set(key, value);
  }
  return result;
}
