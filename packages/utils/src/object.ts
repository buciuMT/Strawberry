type Entries<T> = Array<{ [K in keyof T]: [K, T[K]] }[keyof T]>;

type Obj<T> = { [s: string]: T[keyof T] };

export function objectEntries<T extends Obj<T>>(obj: T): Entries<T> {
  return Object.entries(obj);
}

export function objectKeys<T extends Obj<T>>(obj: T): Array<keyof T> {
  return Object.keys(obj);
}

export function objectValues<T extends Obj<T>>(obj: T): Array<T[keyof T]> {
  return Object.values(obj);
}
