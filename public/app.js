const form = document.getElementById('calc-form');
const result = document.getElementById('result');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const productName = document.getElementById('productName').value.trim();
  const initialStock = document.getElementById('initialStock').value;
  const requirement = document.getElementById('requirement').value;

  result.classList.remove('hidden');
  result.textContent = '계산 중...';
  try {
    const resp = await fetch('/api/calc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productName, initialStock, requirement })
    });
    const data = await resp.json();
    if (!resp.ok) {
      result.textContent = data.error || '오류가 발생했습니다';
      return;
    }
    result.innerHTML = `
      <div><strong>${data.productName}</strong></div>
      <div>기초재고: ${data.initialStock}</div>
      <div>소요량: ${data.requirement}</div>
      <div>부족분: ${data.shortage}</div>
      <div>잔여재고: ${data.remaining}</div>
    `;
  } catch (err) {
    result.textContent = '네트워크 오류가 발생했습니다';
  }
});
