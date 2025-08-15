
// Offline, localStorage-backed doctor-patient chat
(function(){
  const KEY = "dvc-chat-v1";
  let role = "patient"; // or "doctor"
  let messages = [];

  function load(){
    try { messages = JSON.parse(localStorage.getItem(KEY) || "[]") } catch(e){ messages = [] }
  }
  function save(){ localStorage.setItem(KEY, JSON.stringify(messages)) }

  function render(){
    const box = document.getElementById('chat-box');
    box.innerHTML = "";
    messages.forEach(m => {
      const el = document.createElement('div');
      el.className = `msg ${m.role}`;
      el.innerHTML = `<div class="bubble"><div style="font-size:12px;opacity:.75;margin-bottom:4px">${m.role === 'patient' ? 'Patient' : 'Doctor'}</div>${m.text}</div>`;
      box.appendChild(el);
    });
    box.scrollTop = box.scrollHeight;
    document.getElementById('export-json').value = JSON.stringify(messages, null, 2);
  }

  function addMessage(text){
    const t = text.trim();
    if(!t) return;
    messages.push({ role, text: t, ts: Date.now() });
    save();
    render();
  }

  function clearChat(){
    if(confirm("Clear all messages?")){
      messages = [];
      save();
      render();
    }
  }

  function switchRole(to){
    role = to;
    [...document.querySelectorAll('.role-toggle .opt')].forEach(el=>el.classList.remove('active'));
    document.querySelector(`[data-role="${to}"]`).classList.add('active');
    document.getElementById('msg').placeholder = to === "patient" ? "Type as Patient..." : "Type as Doctor...";
  }

  function exportFile(){
    const blob = new Blob([JSON.stringify(messages, null, 2)], {type: 'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'doc-virtual-clinic-chat-export.json';
    a.click();
    URL.revokeObjectURL(a.href);
  }

  // Bindings
  document.addEventListener('DOMContentLoaded', ()=>{
    load();
    render();

    document.getElementById('send').addEventListener('click', ()=>{
      addMessage(document.getElementById('msg').value);
      document.getElementById('msg').value = "";
    });
    document.getElementById('msg').addEventListener('keydown', (e)=>{
      if(e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); document.getElementById('send').click(); }
    });
    document.getElementById('clear').addEventListener('click', clearChat);
    document.getElementById('download').addEventListener('click', exportFile);

    document.querySelector('[data-role="patient"]').addEventListener('click', ()=>switchRole('patient'));
    document.querySelector('[data-role="doctor"]').addEventListener('click', ()=>switchRole('doctor'));
  });
})();
