
/* A local, illustrative image preview. No camera or server permissions. */
(() => {
  const finder = document.getElementById('c3-viewfinder');
  if (!finder) return;
  const byId = id => document.getElementById(id);
  const focal = byId('c3-focus-range'), exposure = byId('c3-exposure-range'), grid = byId('c3-grid-toggle'), mono = byId('c3-mono-toggle'), reset = byId('c3-reset');
  const values = [24,35,50,85,120], zooms=[1,1,1.25,1.65,2.2];
  function render(){
    const i=Number(focal.value), ev=Number(exposure.value);
    const focalText=values[i]+'mm', evText=(ev>0?'+':'')+ev.toFixed(1)+' EV';
    byId('c3-focus-output').value=focalText;
    byId('c3-focal-readout').textContent=focalText;
    byId('c3-exposure-output').value=evText;
    byId('c3-ev-readout').value=evText;
    finder.style.setProperty('--c3-zoom',String(zooms[i]));
    finder.style.setProperty('--c3-exposure',String(Math.pow(2,ev*.58)));
    finder.style.setProperty('--c3-mono',mono.getAttribute('aria-pressed')==='true'?'1':'0');
    finder.classList.toggle('no-grid',grid.getAttribute('aria-pressed')!=='true');
  }
  [focal,exposure].forEach(el=>el.addEventListener('input',render));
  [grid,mono].forEach(el=>el.addEventListener('click',()=>{el.setAttribute('aria-pressed',String(el.getAttribute('aria-pressed')!=='true'));render();}));
  reset.addEventListener('click',()=>{focal.value='1';exposure.value='0';grid.setAttribute('aria-pressed','true');mono.setAttribute('aria-pressed','false');render();});
  render();
})();
