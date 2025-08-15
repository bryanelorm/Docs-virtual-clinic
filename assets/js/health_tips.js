
// Simple offline health tips (search + filter + "daily tip")
const TIPS = [
  { id: 1, title: "Hydrate Regularly", body: "Aim for 6–8 glasses of water daily; more in hot weather.", tags: ["hydration","general"] },
  { id: 2, title: "30-Minute Walk", body: "Brisk walking improves heart health and mood.", tags: ["fitness","cardio"] },
  { id: 3, title: "Colorful Plate", body: "Eat fruits and vegetables of different colors for diverse nutrients.", tags: ["nutrition","diet"] },
  { id: 4, title: "Sleep Routine", body: "Keep consistent sleep and wake times—7–9 hours for adults.", tags: ["sleep","mental"] },
  { id: 5, title: "Hand Hygiene", body: "Wash hands for 20 seconds, especially before meals.", tags: ["hygiene","prevention"] },
  { id: 6, title: "Limit Added Sugar", body: "Check labels and reduce sugary drinks and snacks.", tags: ["nutrition"] },
  { id: 7, title: "Stretch Breaks", body: "Stand up and stretch every 45–60 minutes.", tags: ["ergonomics","fitness"] },
  { id: 8, title: "Safe Food", body: "Refrigerate leftovers within 2 hours; reheat thoroughly.", tags: ["food-safety","prevention"] },
  { id: 9, title: "Sun Safety", body: "Use shade and protective clothing between 10am–4pm.", tags: ["skin","prevention"] },
  { id: 10, title: "Routine Checkups", body: "Regular screenings help detect problems early.", tags: ["screening","general"] },
];

function renderTips(list){
  const target = document.getElementById('tips-list');
  target.innerHTML = "";
  if(list.length === 0){
    target.innerHTML = `<div class="card"><div class="card-inner"><em>No tips match your filters.</em></div></div>`;
    return;
  }
  list.forEach(t => {
    const el = document.createElement('div');
    el.className = "card tip reveal";
    el.innerHTML = `
      <div class="icon">💡</div>
      <div>
        <div style="font-weight:800">${t.title}</div>
        <div style="color:var(--muted)">${t.body}</div>
        <div class="badges" style="margin-top:8px">${t.tags.map(x=>`<span class="badge">#${x}</span>`).join("")}</div>
      </div>`;
    target.appendChild(el);
    // trigger reveal
    requestAnimationFrame(()=>el.classList.add('show'));
  });
}

function dailyTip(){
  const dateKey = new Date().toISOString().slice(0,10);
  const saved = localStorage.getItem('dvc-daily-tip');
  let idx;
  if(saved){
    const obj = JSON.parse(saved);
    if(obj.date === dateKey){ idx = obj.idx }
  }
  if(typeof idx !== 'number'){
    idx = Math.floor(Math.random()*TIPS.length);
    localStorage.setItem('dvc-daily-tip', JSON.stringify({date: dateKey, idx}));
  }
  const t = TIPS[idx];
  const box = document.getElementById('daily-tip');
  box.innerHTML = `<div class="tip"><div class="icon">🌿</div><div><div style="font-weight:800">${t.title}</div><div style="color:var(--muted)">${t.body}</div></div></div>`;
}

function initTips(){
  const q = document.getElementById('q');
  const tag = document.getElementById('tag');
  const go = ()=>{
    const s = (q.value||"").toLowerCase().trim();
    const tg = tag.value;
    const filtered = TIPS.filter(t => {
      const sOK = !s || t.title.toLowerCase().includes(s) || t.body.toLowerCase().includes(s);
      const tOK = !tg || t.tags.includes(tg);
      return sOK && tOK;
    });
    renderTips(filtered);
  };
  q.addEventListener('input', go);
  tag.addEventListener('change', go);
  dailyTip();
  renderTips(TIPS);
}

document.addEventListener('DOMContentLoaded', initTips);
