export function exhaustive(_: never): never {
  throw new Error(`Unhandled case: ${_} `);
}
