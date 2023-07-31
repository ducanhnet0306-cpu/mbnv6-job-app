export const size = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 990,
  xl: 1366,
  xxl: 1440
};

export const device = (function () {
  let resp = { up: {}, only: {}, down: {} };
  let keys = Object.keys(size);
  for (let i = 0, l = keys.length; i < l; i++) {
    let key = keys[i];
    let min = size[key];
    resp.up[key] = style => `@media (min-width: ${min}px) { ${style} }`;
    resp.down[key] = style => `@media (max-width: ${min - 0.2}px) { ${style} }`;
    if (i < l) {
      let max = size[keys[i + 1]] - 0.2;
      resp.only[key] = style =>
        `@media (min-width: ${min}px) and (max-width: ${max}px) { ${style} }`;
    }
  }
  return resp;
})();
