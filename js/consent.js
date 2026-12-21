/* Permandeck: aviso de cookies + Google Analytics (G-EE9SFDTX22) solo con consentimiento */
(function(){
  var ID='G-EE9SFDTX22', KEY='pd_consent';
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  window.gtag=gtag;
  gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  var loaded=false;
  function load(){
    if(loaded)return; loaded=true;
    gtag('consent','update',{analytics_storage:'granted'});
    var s=document.createElement('script'); s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+ID; document.head.appendChild(s);
    gtag('js',new Date()); gtag('config',ID,{anonymize_ip:true});
  }
  function get(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function set(v){try{localStorage.setItem(KEY,v);}catch(e){}}
  function banner(){
    if(document.getElementById('pd-ck'))return;
    var st=document.createElement('style');
    st.textContent='#pd-ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#161514;color:#ece8e1;border:1px solid rgba(236,232,225,.18);border-radius:14px;padding:18px 20px;font:16px/1.45 "Schibsted Grotesk",system-ui,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.35)}#pd-ck p{margin:0 0 14px}#pd-ck a{color:#ece8e1;text-decoration:underline}#pd-ck .b{display:flex;gap:10px;flex-wrap:wrap}#pd-ck button{flex:1 1 140px;min-height:44px;border-radius:10px;font:600 16px "Schibsted Grotesk",system-ui,sans-serif;cursor:pointer;border:1px solid #ece8e1}#pd-ck .ok{background:#ece8e1;color:#161514}#pd-ck .no{background:transparent;color:#ece8e1}';
    document.head.appendChild(st);
    var d=document.createElement('div'); d.id='pd-ck'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Aviso de cookies');
    d.innerHTML='<p>Usamos cookies de Google Analytics para saber cuánta gente visita el sitio y mejorarlo. Solo si aceptás. <a href="/cookies.html">Más info</a></p><div class="b"><button class="no" type="button">Rechazar</button><button class="ok" type="button">Aceptar</button></div>';
    d.querySelector('.ok').onclick=function(){set('yes');d.remove();load();};
    d.querySelector('.no').onclick=function(){set('no');d.remove();};
    document.body.appendChild(d);
  }
  window.pdCookies=function(){try{localStorage.removeItem(KEY);}catch(e){} banner();};
  var c=get();
  if(c==='yes')load();
  else if(c!=='no'){ if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',banner); else banner(); }
})();
