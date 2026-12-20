/* CASCLAA – cookies.js v1.1 – 20/12/2026 – Bandeau de consentement et mesure d'audience (Google Analytics 4).
   Cookies nécessaires : aucun cookie, seulement la mémorisation du choix dans le navigateur (exempté de consentement).
   Cookies facultatifs : Google Analytics 4 (_ga, _ga_<ID>), chargés UNIQUEMENT après « Tout accepter » ou activation dans « Je choisis ».
   Choix accepté ou refusé : gardé 6 mois (recommandation CNIL), puis la question est reposée. */
(function(){
  var GA_ID='G-SNLHWVW37N';            /* ← ID de mesure GA4 de www.casclaa.fr */
  var KEY='casclaa_consent', VERSION=1;
  var DAYS_OK=182, DAYS_NO=182;        /* 6 mois / 6 mois */
  var active=/^G-[A-Z0-9]{6,}$/.test(GA_ID)&&GA_ID!=='G-XXXXXXXXXX';
  var root=(function(){var s=document.currentScript&&document.currentScript.getAttribute('src')||'';return s.replace(/cookies\.js.*$/,'');})();
  var policy=root+'Cookies/';

  function read(){try{var c=JSON.parse(localStorage.getItem(KEY)||'null');
    if(!c||c.v!==VERSION)return null;
    var age=(Date.now()-c.t)/864e5;if(age>(c.analytics?DAYS_OK:DAYS_NO))return null;return c;}catch(e){return null;}}
  function save(analytics){try{localStorage.setItem(KEY,JSON.stringify({v:VERSION,analytics:!!analytics,t:Date.now()}));}catch(e){}}

  /* ---------- Google Analytics 4 (facultatif) ---------- */
  var gaLoaded=false,queue=[];
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments);}
  function loadGA(){
    if(!active||gaLoaded)return;gaLoaded=true;window['ga-disable-'+GA_ID]=false;
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',GA_ID,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15724800});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);
    queue.forEach(function(q){gtag('event',q[0],q[1]);});queue=[];
  }
  function stopGA(){
    if(!active)return;window['ga-disable-'+GA_ID]=true;
    var host=location.hostname.replace(/^www\./,'');
    document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();
      if(/^_ga/.test(n))['', '.'+host, location.hostname].forEach(function(d){
        document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(d?'; domain='+d:'');});});
  }
  /* Événements personnalisés : envoyés seulement si le visiteur a accepté. Jamais de donnée personnelle. */
  window.casclaaTrack=function(name,params){
    var c=read();if(!active||!c||!c.analytics)return;
    if(gaLoaded)gtag('event',name,params||{});else queue.push([name,params||{}]);
  };

  /* ---------- Bandeau ---------- */
  var box=null;
  function close(){if(box){box.remove();box=null;}document.removeEventListener('keydown',esc);}
  function esc(e){if(e.key==='Escape')choose(false);}
  function choose(analytics){
    var before=read();save(analytics);close();
    if(analytics)loadGA();else{stopGA();if(before&&before.analytics&&gaLoaded)location.reload();}
  }
  function show(details){
    close();var c=read();
    box=document.createElement('div');box.className='ck';box.setAttribute('role','dialog');box.setAttribute('aria-modal','false');box.setAttribute('aria-labelledby','ck-t');
    box.innerHTML=
      '<div class="ck-in">'+
      '<button type="button" class="ck-x" aria-label="Fermer et continuer sans accepter" title="Continuer sans accepter"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+
      '<p class="ck-t" id="ck-t">Ce site utilise des cookies</p>'+
      '<p class="ck-p">Nous utilisons des cookies de mesure d’audience (Google Analytics) pour savoir combien de personnes consultent le site, quelles pages les intéressent et d’où elles viennent, afin de l’améliorer. Ils ne sont déposés qu’avec votre accord. Refuser n’empêche pas d’utiliser le site.</p>'+
      '<div class="ck-cat" hidden>'+
        '<div class="ck-row"><div><b>Nécessaires</b><span>Mémorisent votre choix sur les cookies. Toujours actifs : sans eux, cette question vous serait reposée à chaque page.</span></div><span class="ck-on">Toujours actifs</span></div>'+
        '<label class="ck-row"><div><b>Mesure d’audience (Google Analytics)</b><span>Pages vues, durée de visite, provenance, ville et type d’appareil, de façon statistique. Cookies <code>_ga</code> et <code>_ga_…</code>, 6 mois maximum.</span></div><input type="checkbox" class="ck-sw" id="ck-ga"'+(c&&c.analytics?' checked':'')+'></label>'+
      '</div>'+
      '<div class="ck-b">'+
        '<button type="button" class="ck-btn ck-yes">Tout accepter</button>'+
        '<button type="button" class="ck-btn ck-no">Tout refuser</button>'+
        '<button type="button" class="ck-btn ck-more">Je choisis</button>'+
        '<button type="button" class="ck-btn ck-save" hidden>Enregistrer mes choix</button>'+
      '</div>'+
      '<p class="ck-l"><a href="'+policy+'#cookies">Politique de cookies</a><a href="'+policy+'#confidentialite">Politique de confidentialité</a></p>'+
      '</div>';
    document.body.appendChild(box);
    var q=function(s){return box.querySelector(s);};
    q('.ck-yes').onclick=function(){choose(true);};
    q('.ck-no').onclick=function(){choose(false);};
    q('.ck-x').onclick=function(){choose(false);};
    q('.ck-save').onclick=function(){choose(q('#ck-ga').checked);};
    var more=function(){q('.ck-cat').hidden=false;q('.ck-more').hidden=true;q('.ck-save').hidden=false;box.classList.add('open');};
    q('.ck-more').onclick=more;if(details)more();
    document.addEventListener('keydown',esc);
    box.tabIndex=-1;box.style.outline='none';box.focus({preventScroll:true});
  }
  /* Lien « Gérer les cookies » (pied de page, page Politique) */
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.js-cookies');if(!a)return;e.preventDefault();show(true);});
  window.casclaaCookies=function(){show(true);};

  function init(){
    document.querySelectorAll('.js-cookies').forEach(function(a){a.hidden=!active;});
    if(!active)return;
    var c=read();
    if(!c)show(false);else if(c.analytics)loadGA();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
