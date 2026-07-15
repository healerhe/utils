type ClassValue = string | number | boolean | undefined | null;

export function classNames(...args: ClassValue[]): string {
  return args
    .filter((arg): arg is string | number => Boolean(arg))
    .map(String)
    .join(" ");
}