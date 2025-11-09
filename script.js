// script.js - client side handling for zakaz (orders) with totals
document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('zakazForm');
  const msg = document.getElementById('msg');
  const clear = document.getElementById('clear');
  const totalCountEl = document.getElementById('totalCount');
  const totalSumEl = document.getElementById('totalSum');
  // price map
  const prices = {
    'Soch kesish': 30000,
    'Soqol olish': 20000,
    "To'liq paket": 60000
  };

  function updateTotals(){
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const count = orders.length;
    const sum = orders.reduce((s,o)=> s + (prices[o.service] || 0), 0);
    if(totalCountEl) totalCountEl.textContent = count;
    if(totalSumEl) totalSumEl.textContent = sum.toLocaleString();
  }

  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const service = document.getElementById('service').value;
      const note = document.getElementById('note').value.trim();
      if(!name || !phone){ msg.textContent = 'Iltimos, ism va telefonni kiriting.'; return; }
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      const order = { id: Date.now(), name, phone, service, note, time: new Date().toLocaleString(), from: 'web' };
      orders.push(order);
      localStorage.setItem('orders', JSON.stringify(orders));
      msg.textContent = '✅ Buyurtma qabul qilindi. Admin panelda ko‘rinadi.';
      form.reset();
      updateTotals();
    });
    clear.addEventListener('click', ()=>{ form.reset(); msg.textContent = ''; });
  }

  // update totals on load
  updateTotals();

  // also listen to storage events (if admin on another tab updates)
  window.addEventListener('storage', (e)=>{
    if(e.key === 'orders') updateTotals();
  });
});
