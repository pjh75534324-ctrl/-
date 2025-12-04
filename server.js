const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/calc', (req, res) => {
  const { productName, initialStock, requirement } = req.body || {};
  const name = typeof productName === 'string' ? productName.trim() : '';
  const initial = Number(initialStock);
  const reqQty = Number(requirement);

  if (!name) return res.status(400).json({ error: 'productName required' });
  if (!Number.isFinite(initial) || initial < 0) return res.status(400).json({ error: 'initialStock must be >= 0' });
  if (!Number.isFinite(reqQty) || reqQty < 0) return res.status(400).json({ error: 'requirement must be >= 0' });

  const shortage = Math.max(0, reqQty - initial);
  const remaining = Math.max(0, initial - reqQty);
  res.json({ productName: name, initialStock: initial, requirement: reqQty, shortage, remaining });
});

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.listen(port, () => {
  console.log(`listening on ${port}`);
});
