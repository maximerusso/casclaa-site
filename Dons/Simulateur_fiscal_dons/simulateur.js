/* CASCLAA – simulateur.js v1.0 – 19/12/2026 – Simulateur de réduction d'impôt – dons à CASCLAA (66 %, article 200 du CGI). Estimation indicative. */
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
    $('a').style.width=pe+'%';$('a').textContent=pe?pe+' %':'';$('b').style.width=pd+'%';$('b').textContent=pd+' %';
    var pg=plaf>0?Math.min(100,retenu/plaf*100):(m>0?100:0);
    $('g').style.width=pg+'%';$('gtxt').textContent=fmt(retenu,0)+' / '+fmt(plaf,0);
    $('gsub').textContent=surplus>0?'Plafond annuel atteint : '+fmt(surplus,0)+' seront reportés sur vos 5 prochaines déclarations.':'Votre don respecte le plafond annuel de 20 % de votre revenu.';
    var perdu=Math.max(0,theo-eff);
    $('perdu').textContent=tog.checked&&perdu>0?'Avec cet impôt, '+fmt(perdu,2)+' de réduction ne seront pas remboursés : la réduction ne dépasse jamais l’impôt dû.':'';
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
  document.querySelectorAll('.spin button').forEach(function(b){b.addEventListener('click',function(){setAmount(Math.max(1,num(don)+(+b.dataset.step)),false);});});
  rev.addEventListener('input',calc);imp.addEventListener('input',calc);
  tog.addEventListener('change',function(){$('box').classList.toggle('show',tog.checked);calc();});
  $('reset').addEventListener('click',function(){rev.value=25200;imp.value=500;tog.checked=false;$('box').classList.remove('show');setAmount(100,false);});
  $('copy').addEventListener('click',function(){
    var t='Case 7UF : '+fmt(num(don),0);var done=function(){$('copy').textContent='Copié';setTimeout(function(){$('copy').textContent='Copier le mémo';},1800);};
    if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,done);else done();
  });
  var q=new URLSearchParams(location.search).get('montant');if(/^\d{1,6}$/.test(q||'')&&+q>=1)don.value=q;
  setAmount(num(don),false);
})();
