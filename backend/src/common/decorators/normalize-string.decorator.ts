import { Transform } from 'class-transformer';

export function NormalizeString() {
  return Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  );
}
