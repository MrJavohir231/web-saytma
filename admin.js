// admin.js - admin panel functionality (simple password + localStorage)
document.addEventListener('DOMContentLoaded', ()=>{
  const ordersArea = document.getElementById('ordersArea');
  const loginBtn = document.getElementById('loginBtn');
  const adminPass = document.getElementById('adminPass');
  const PASSWORD = 'Jamshid123'; // o'zgartirilishi mumkin

  function renderOrders(){
    ordersArea.innerHTML = '';
    const orders = JSON.parse(localStorage.getItem('orders') || '[]').reverse();
    if(orders.length === 0){
      ordersArea.innerHTML = '<p class="muted">Hozircha buyurtmalar yo‘q.</p>'; return;
    }
    orders.forEach(o=>{
      const div = document.createElement('div');
      div.className = 'order';
      div.innerHTML = `<h3>${o.name} — ${o.phone}</h3>
        <p><strong>Xizmat:</strong> ${o.service} <span class="small">(${o.time})</span></p>
        <p><strong>Izoh:</strong> ${o.note || '—'}</p>
        <div style="margin-top:8px"><button class="btn" data-id="${o.id}">✅ Belgilash bajarildi</button> <button class="btn ghost" data-del="${o.id}">🗑️ O'chirish</button></div>`;
      ordersArea.appendChild(div);
    });
    // attach handlers
    ordersArea.querySelectorAll('[data-id]').forEach(b=> b.addEventListener('click', markDone));
    ordersArea.querySelectorAll('[data-del]').forEach(b=> b.addEventListener('click', removeOrder));
  }

  function markDone(e){
    const id = Number(e.currentTarget.dataset.id);
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders = orders.map(o => o.id === id ? ({...o, done: true}) : o );
    localStorage.setItem('orders', JSON.stringify(orders));
    renderOrders();
  }

  function removeOrder(e){
    const id = Number(e.currentTarget.dataset.del);
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders = orders.filter(o=> o.id !== id);
    localStorage.setItem('orders', JSON.stringify(orders));
    renderOrders();
  }

  loginBtn.addEventListener('click', ()=>{
    if(adminPass.value === PASSWORD){
      document.querySelector('.admin-controls').style.display = 'none';
      renderOrders();
    } else {
      alert('Parol xato.'); adminPass.value = '';
    }
  });
});
