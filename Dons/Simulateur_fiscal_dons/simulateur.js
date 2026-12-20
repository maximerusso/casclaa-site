/* CASCLAA – simulateur.js v1.2 – 20/12/2026 – Simulateur de réduction d'impôt – dons à CASCLAA (66 %, article 200 du CGI). Estimation indicative. */
(function(){
  var $=function(i){return document.getElementById(i);};
  var fmt=function(v,d){return new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR',minimumFractionDigits:d,maximumFractionDigits:d}).format(v||0);};
  var MIN=10,MAX=1000;
  var don=$('don'),sl=$('slider'),rev=$('revenu'),tog=$('toggle'),imp=$('impot'),lien=$('lien-demande');
  var num=function(e){return Math.max(0,parseFloat(e.value)||0);};
  function presets(a){document.querySelectorAll('.presets button').forEach(function(b){b.classList.toggle('on',+b.dataset.v===a);});}
  function calc(){
    var m=num(don),plaf=Math.round(num(rev)*0.2*100)/100;
    var retenu=Math.min(m,plaf),surplus=Math.max(0,m-retenu),theo=Math.round(retenu*0.66*100)/100;
    var eff=tog.checked?Math.min(theo,num(imp)):theo,cout=Math.max(0,m-eff);
    $('hint-plaf').textContent=fmt(plaf,0);
    $('cout').textContent=fmt(cout,2);$('don-aff').textContent=fmt(m,2);$('red').textContent=fmt(eff,2);$('case').textContent=fmt(m,0);
    var pe=m>0?Math.round(eff/m*100):0,pd=m>0?100-pe:100;
    $('a').style.width=pe+'%';$('b').style.width=pd+'%';$('pa').textContent=pe+' %';$('pb').textContent=pd+' %';
    var pg=plaf>0?Math.min(100,retenu/plaf*100):(m>0?100:0);
    $('g').style.width=pg+'%';$('gtxt').textContent=fmt(retenu,0)+' / '+fmt(plaf,0);
    $('gsub').textContent=surplus>0?'Plafond annuel atteint : '+fmt(surplus,0)+' seront reportés sur vos 5 prochaines déclarations.':'Votre don respecte le plafond annuel de 20 % de votre revenu.';
    var perdu=Math.max(0,theo-eff),al='';
    if(surplus>0)al+='<div class="alert info"><strong>Rien n’est perdu :</strong> votre don dépasse 20 % de votre revenu imposable. Vous bénéficiez de <strong>'+fmt(eff,2)+'</strong> de réduction dès cette année, et le surplus de <strong>'+fmt(surplus,2)+'</strong> est reporté sur les <strong>5 années suivantes</strong>, au même taux de 66 %.</div>';
    if(tog.checked&&perdu>0)al+='<div class="alert warn"><strong>Plafonné par votre impôt :</strong> la réduction calculée est de <strong>'+fmt(theo,2)+'</strong>, mais votre impôt avant réduction est de <strong>'+fmt(num(imp),2)+'</strong>. Votre impôt tombe à 0 € et la différence (<strong>'+fmt(perdu,2)+'</strong>) n’est pas remboursée.</div>';
    $('alerts').innerHTML=al;
    lien.href='../Demande_de_dons/?montant='+Math.max(1,Math.round(m));
    $('lien-txt').textContent=m>0?fmt(Math.round(m),0):'';
  }
  function setAmount(a,fromSlider){
    a=Math.max(0,a);if(!fromSlider)don.value=a;
    sl.value=Math.min(MAX,Math.max(MIN,a));presets(a);calc();
  }
  don.addEventListener('input',function(){var c=don.value.replace(/\D/g,'');if(c!==don.value)don.value=c;setAmount(num(don),false);});
  sl.addEventListener('input',function(){don.value=sl.value;setAmount(+sl.value,true);});
  document.querySelectorAll('.presets button').forEach(function(b){b.addEventListener('click',function(){setAmount(+b.dataset.v,false);});});
  /* Flèches ▲ ▼ : un appui = 1 €, appui maintenu = le montant continue de changer, de plus en plus vite. */
  var rt=null;
  function stopRep(){clearTimeout(rt);rt=null;}
  document.querySelectorAll('.spin button').forEach(function(b){
    var st=+b.dataset.step,step=function(){setAmount(Math.max(1,num(don)+st),false);};
    b.addEventListener('pointerdown',function(e){if(e.button!==0)return;e.preventDefault();stopRep();step();var n=0;
      rt=setTimeout(function rep(){step();n++;rt=setTimeout(rep,n>25?30:n>10?60:110);},400);});
    ['pointerup','pointerleave','pointercancel','blur'].forEach(function(ev){b.addEventListener(ev,stopRep);});
    b.addEventListener('contextmenu',function(e){e.preventDefault();});
    b.addEventListener('click',function(e){if(e.detail===0)step();});
  });
  window.addEventListener('pointerup',stopRep);
  rev.addEventListener('input',calc);imp.addEventListener('input',calc);
  tog.addEventListener('change',function(){$('box').classList.toggle('show',tog.checked);calc();});
  /* Mesure d'audience (seulement si le visiteur a accepté les cookies) : simulateur utilisé, clic vers la demande. */
  var used=false,track=function(n){if(window.casclaaTrack)window.casclaaTrack(n);};
  var sim=document.querySelector('.sim')||document.body;
  ['input','click'].forEach(function(ev){sim.addEventListener(ev,function(e){if(used||!e.isTrusted||(e.target.closest&&e.target.closest('#lien-demande')))return;used=true;track('simulateur_utilise');},true);});
  if(lien)lien.addEventListener('click',function(){track('simulateur_clic_demande');});
  $('reset').addEventListener('click',function(){rev.value=18000;imp.value=500;tog.checked=false;$('box').classList.remove('show');setAmount(50,false);});
  $('copy').addEventListener('click',function(){
    var t='Mémo don au CASCLAA (réduction d’impôt de 66 %)\n• Montant du don à reporter en case 7UF : '+$('case').textContent+'\n• Réduction d’impôt estimée : '+$('red').textContent+'\n• Coût réel après réduction : '+$('cout').textContent;
    var done=function(ok){$('copy').textContent=ok?'Mémo copié':'Copie impossible';setTimeout(function(){$('copy').textContent='Copier le mémo';},1800);};
    var fallback=function(){var ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}ta.remove();done(ok);};
    if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(function(){done(true);},fallback);else fallback();
  });
  var q=new URLSearchParams(location.search).get('montant');if(/^\d{1,6}$/.test(q||'')&&+q>=1)don.value=q;
  setAmount(num(don),false);
})();
