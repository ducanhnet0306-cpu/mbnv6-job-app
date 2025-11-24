const _cache = {};

export const getCategoryAncestors = (config, id) => {
  let res = _cache[id] || [];
  if (res.length || !id) return res;

  let catId = id;
  if (!config || !config[catId]) return res;
  res.unshift(config[catId].name);

  while (config[catId].parent) {
    catId = config[catId].parent;
    res.unshift(config[catId].name);
  }
  _cache[id] = res;
  return res;
};
