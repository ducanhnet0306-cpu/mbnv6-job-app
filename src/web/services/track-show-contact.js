import { storage } from '@/browser/storage';

const vln_track_contact = 'vln_track_contact';

export const allowShowContact = id => {
  let res = false;
  try {
    let v = storage.getCache(vln_track_contact),
      t = Date.now();
    if (!v || v.e < t) v = { ids: [], e: 0 };
    res = v.ids.includes(id);
    if (!res && v.ids.length < 3) {
      res = true;
      v.ids.push(id);
      v.e = t + 2592000000;
      storage.setCache(vln_track_contact, v);
    }
  } catch {
    storage.removeCache(vln_track_contact);
  }
  return res;
};
