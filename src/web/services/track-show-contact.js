import { storage } from 'browser/storage';

const mbn_track_contact = 'mbn_track_contact';

export const allowShowContact = id => {
  let res = false;
  try {
    let v = storage.getCache(mbn_track_contact),
      t = Date.now();
    if (!v || v.e < t) v = { ids: [], e: 0 };
    res = v.ids.includes(id);
    if (!res && v.ids.length < 3) {
      res = true;
      v.ids.push(id);
      v.e = t + 2592000000;
      storage.setCache(mbn_track_contact, v);
    }
  } catch {
    storage.removeCache(mbn_track_contact);
  }
  return res;
};
