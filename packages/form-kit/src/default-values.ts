type IncludesUndefined<T> = undefined extends T ? true : false;

type HasUnexpectedUndefined<TDefaults, TInput> = [TInput] extends [never]
  ? false
  : {
        [K in keyof TInput]: K extends keyof TDefaults
          ? IncludesUndefined<TInput[K]> extends true
            ? IncludesUndefined<TDefaults[K]> extends true
              ? false
              : true
            : false
          : true;
      }[keyof TInput] extends true
    ? true
    : false;

export function createDefaultValues<TDefaults extends Record<string, any>>(
  defaults: TDefaults,
) {
  function withDefaults(): TDefaults;
  function withDefaults<
    T extends Partial<{
      [K in keyof TDefaults]: TDefaults[K];
    }>,
  >(values: HasUnexpectedUndefined<TDefaults, T> extends true ? never : T): TDefaults;
  function withDefaults(values?: Record<string, unknown>) {
    return {
      ...defaults,
      ...values,
    } satisfies TDefaults;
  }

  return withDefaults;
}
