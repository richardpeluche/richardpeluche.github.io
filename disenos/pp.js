/* Pago con tarjeta (Payphone) · RICCHARY */
(function(){
  var API='https://outmfhjwwghqqqaziwzf.supabase.co/functions/v1/payphone-crear';
  function msg(b,t){var m=b.parentNode.querySelector('.pp-msg');if(!m){m=document.createElement('div');m.className='pp-msg';b.insertAdjacentElement('afterend',m)}m.textContent=t}
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-pp]');if(!b)return;e.preventDefault();
    if(b.dataset.busy)return;b.dataset.busy=1;var t=b.innerHTML;b.innerHTML='Abriendo pago seguro…';
    try{localStorage.setItem('rch_pp_origen',location.pathname+location.hash)}catch(_){}
    fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({producto:b.dataset.pp})})
      .then(function(r){return r.json().then(function(j){return{s:r.status,j:j}})})
      .then(function(x){
        if(x.j&&x.j.url){location.href=x.j.url;return}
        b.innerHTML=t;delete b.dataset.busy;
        msg(b,x.j&&x.j.error==='agotado'?'Por ahora no hay códigos disponibles para pago con tarjeta. Escríbenos por WhatsApp 098 892 8651.':'No se pudo abrir el pago. Intenta de nuevo o escríbenos por WhatsApp 098 892 8651.');
      })
      .catch(function(){b.innerHTML=t;delete b.dataset.busy;msg(b,'Sin conexión. Intenta de nuevo.')});
  });
})();

/* Meta Pixel: inicio de pago y descarga del kit */
(function(){
  var V={pack:14.99,curso:24.99,visor:24.99,combo:34.99,upgrade:19.99};
  document.addEventListener('click',function(e){
    if(!window.fbq)return;
    var b=e.target.closest('[data-pp]');
    if(b){var k=b.dataset.pp;fbq('track','InitiateCheckout',{content_ids:[k],content_type:'product',value:V[k]||0,currency:'USD'});return}
    var a=e.target.closest('a[href*="KIT_PRUEBA"]');
    if(a)fbq('track','Lead',{content_name:'Kit de prueba gratis'});
  },true);
})();
