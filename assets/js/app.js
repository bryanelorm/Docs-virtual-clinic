
// Doc Virtual Clinic - base interactions
document.addEventListener('DOMContentLoaded', () => {
  // Reveal on scroll
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('show'); obs.unobserve(e.target) }
    })
  },{threshold: .12});
  els.forEach(el=>obs.observe(el));

  // Persist theme-like accent hue randomly on first load
  const key = 'dvc-accent-hue';
  if(!localStorage.getItem(key)){
    localStorage.setItem(key, String(Math.floor(Math.random()*360)));
  }
  try {
    const hue = parseInt(localStorage.getItem(key) || "189",10);
    document.documentElement.style.setProperty('--accent', `hsl(${hue} 86% 56%)`);
  } catch(e){}
});
