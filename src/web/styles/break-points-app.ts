// styles/break-points.ts
import { css } from 'styled-components';

export const size = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 990,
  xl: 1366,
  xxl: 1440
} as const;

type SizeKey = keyof typeof size;

const createMediaQuery =
  (minMax: 'min' | 'max', value: number) =>
  (strings: TemplateStringsArray, ...interpolations: any[]) => css`
    @media (${minMax}-width: ${value}px) {
      ${css(strings, ...interpolations)}
    }
  `;

const createRangeQuery =
  (min: number, max: number) =>
  (strings: TemplateStringsArray, ...interpolations: any[]) => css`
    @media (min-width: ${min}px) and (max-width: ${max}px) {
      ${css(strings, ...interpolations)}
    }
  `;

export const device = (() => {
  const keys = Object.keys(size) as SizeKey[];

  return keys.reduce(
    (acc, key, index) => {
      const min = size[key];

      acc.up[key] = createMediaQuery('min', min);
      acc.down[key] = createMediaQuery('max', min - 0.2);

      if (index < keys.length - 1) {
        const max = size[keys[index + 1]] - 0.2;
        acc.only[key] = createRangeQuery(min, max);
      }

      return acc;
    },
    { up: {}, only: {}, down: {} } as {
      up: Record<SizeKey, ReturnType<typeof createMediaQuery>>;
      only: Partial<Record<SizeKey, ReturnType<typeof createRangeQuery>>>;
      down: Record<SizeKey, ReturnType<typeof createMediaQuery>>;
    }
  );
})();
