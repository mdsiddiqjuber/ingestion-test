export function mergeRecords<T, U>(first: T, second: U): T & U {
  return Object.assign({}, first, second);
}

export function hasOwnField(value: object, field: string): boolean {
  return Object.prototype.hasOwnProperty.call(value, field);
}
