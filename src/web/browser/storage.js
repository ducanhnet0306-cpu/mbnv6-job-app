export const storage = {
  setCache: (key, v) => {
    localStorage.setItem(key, JSON.stringify(v));
  },

  getCache: (key) => {
    try {
      let s = localStorage.getItem(key);
      return JSON.parse(s);
    } catch (e) {
      return null;
    }
  },

  removeCache: (key) => {
    localStorage.removeItem(key);
  },
};
