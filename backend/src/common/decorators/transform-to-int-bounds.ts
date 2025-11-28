import { Transform } from "class-transformer";

export function TransformToIntBounds(min: number, max: number) {
  return Transform(({ value }) => {
    const parsed = parseInt(value, 10);
    if (isNaN(parsed)) return undefined;
    return Math.max(min, Math.min(parsed, max));
  });
}