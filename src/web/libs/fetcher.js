import axios from 'axios';
export default async function fetcher(request) {
  const res = await axios(request || {}).then(res => res.data);
  return res;
}
