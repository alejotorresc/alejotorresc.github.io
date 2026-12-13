
document.documentElement.dataset.inputMode='pointer';
document.addEventListener('pointerdown',()=>document.documentElement.dataset.inputMode='pointer',true);
document.addEventListener('keydown',e=>{if(['Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))document.documentElement.dataset.inputMode='keyboard'},true);
