// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

export default function handler(req, res) {
  const items = [
    { id: 1, name: 'Việc làm' },
    { id: 2, name: 'Bất động sản' }
  ];
  if (req.query.v === '1') items.push({ id: 3, name: 'Ô tô' });
  res.status(200).json(items);
}
