/* CASCLAA – formulaires.js v1.2.1 – 23/12/2026 – formulaires, envoyés par mail via Web3Forms (web3forms.com).
   Clé d'accès Web3Forms : à modifier ICI seulement (tous les formulaires). Les mails arrivent à l'adresse liée à cette clé.
   Cette clé peut être publique : elle permet seulement d'envoyer des messages vers cette adresse. */
var WEB3FORMS_KEY='3409d301-7c8f-4242-afe3-9ae525fb5a35';
(function(){
  if(location.hash==='#mentions'){var m=document.getElementById('mentions');if(m)m.open=true;}
  var REQ='* Ce champ doit être complété', RE_MAIL=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form.js-form').forEach(function(form){
    var attempted=false, touched=new Set();
    var boxes=[].slice.call(form.querySelectorAll('.field[data-req]'));
    var st=form.querySelector('.status');
    function kind(b){return b.dataset.kind||'text';}
    function val(b){
      var k=kind(b);
      if(k==='radio'||k==='checks'||k==='consent'||k==='adult'){var c=b.querySelector('input:checked');return c?c.value:'';}
      var el=b.querySelector('input,textarea,select');return el?el.value.trim():'';
    }
    function msg(b){
      var v=val(b),k=kind(b);
      if(!v) return REQ;
      if(k==='email'&&!RE_MAIL.test(v)) return '* Adresse mail non valide (exemple : nom@domaine.fr)';
      if(k==='amount'&&!(/^\d+$/.test(v)&&parseInt(v,10)>=1)) return REQ;
      if(k==='adult'&&v==='Non') return '* Les mineurs ne peuvent pas candidater seuls : un parent ou représentant légal doit nous contacter.';
      return '';
    }
    function check(b){var m=msg(b),e=b.querySelector('.err');b.classList.toggle('invalid',!!m);e.textContent=m;e.hidden=!m;return !m;}
    function clear(){attempted=false;touched.clear();boxes.forEach(function(b){b.classList.remove('invalid');b.querySelector('.err').hidden=true;});}
    boxes.forEach(function(b){
      var k=kind(b), grouped=/^(radio|checks|consent|adult)$/.test(k);
      if(!grouped) b.addEventListener('focusout',function(){touched.add(b);check(b);});
      var live=function(){if(attempted||touched.has(b))check(b);};
      b.addEventListener('input',live);
      b.addEventListener('change',function(){if(grouped)touched.add(b);live();});
    });
    form.querySelectorAll('.amount').forEach(function(a){
      var i=a.querySelector('input');
      var fire=function(){i.dispatchEvent(new Event('input',{bubbles:true}));};
      i.addEventListener('input',function(){var c=i.value.replace(/\D/g,'');if(c!==i.value)i.value=c;});
      function step(d){i.value=Math.max(1,(parseInt(i.value||'0',10)||0)+d);fire();}
      /* Flèches ▲ ▼ : un appui = 1 €, appui maintenu = le montant continue de changer, de plus en plus vite. */
      var rt=null,stopRep=function(){clearTimeout(rt);rt=null;};
      a.querySelectorAll('.spin button').forEach(function(bt){
        var d=parseInt(bt.dataset.step,10);
        bt.addEventListener('pointerdown',function(e){if(e.button!==0)return;e.preventDefault();stopRep();step(d);var n=0;
          rt=setTimeout(function rep(){step(d);n++;rt=setTimeout(rep,n>25?30:n>10?60:110);},400);});
        ['pointerup','pointerleave','pointercancel','blur'].forEach(function(ev){bt.addEventListener(ev,stopRep);});
        bt.addEventListener('contextmenu',function(e){e.preventDefault();});
        bt.addEventListener('click',function(e){if(e.detail===0)step(d);});
      });
      window.addEventListener('pointerup',stopRep);
      i.addEventListener('keydown',function(e){if(e.key==='ArrowUp'){e.preventDefault();step(1);}if(e.key==='ArrowDown'){e.preventDefault();step(-1);}});
      if(i.dataset.prefill){var q=new URLSearchParams(location.search).get(i.dataset.prefill);if(/^\d{1,6}$/.test(q||'')&&+q>=1)i.value=q;}
    });
    form.addEventListener('reset',function(){clear();if(st){st.textContent='';st.className='status';}});
    form.addEventListener('submit',function(e){
      e.preventDefault();attempted=true;st.className='status';st.textContent='';
      var first=null;boxes.forEach(function(b){if(!check(b)&&!first)first=b;});
      if(first){var f=first.querySelector('input,textarea,select');if(f)f.focus();return;}
      var btn=form.querySelector('button[type=submit]'),old=btn.innerHTML,lab=btn.querySelector('.lab')||btn;btn.disabled=true;lab.textContent='Envoi en cours…';
      var data={access_key:WEB3FORMS_KEY,subject:form.dataset.subject,from_name:'Site casclaa.fr',botcheck:!!((form.elements._honey||{}).value)};
      [].forEach.call(form.elements,function(el){
        if(!el.name||el.name.charAt(0)==='_'||el.type==='submit'||el.type==='button'||el.type==='reset')return;
        if((el.type==='radio'||el.type==='checkbox')&&!el.checked)return;
        var v=(el.value||'').trim();if(!v)return;
        data[el.name]=data[el.name]?data[el.name]+', '+v:v;
      });
      if(data.email)data.replyto=data.email;
      /* Si l'envoi dure, on rassure le visiteur ; au-delà de 60 s, on propose le mail direct. */
      var slow1=setTimeout(function(){st.className='status';st.textContent='L’envoi prend plus de temps que prévu, merci de ne pas fermer la page…';},10000);
      var slow2=setTimeout(function(){st.innerHTML='L’envoi est toujours en cours. Si rien ne se passe, écrivez-nous directement à <a href="mailto:casclaa49@gmail.com">casclaa49@gmail.com</a>.';},60000);
      var stopSlow=function(){clearTimeout(slow1);clearTimeout(slow2);};
      fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
        .then(function(r){return r.text().then(function(t){var j=null;try{j=JSON.parse(t);}catch(x){}
          if(!r.ok||!j||j.success!==true)throw new Error('HTTP '+r.status+' – '+((j&&j.message)||t.slice(0,200)||'réponse vide'));return j;});})
        .then(function(){stopSlow();var ev={'colonie-form':'signalement_envoye','don-form':'demande_don_envoyee','benevole-form':'candidature_benevole_envoyee'}[form.id];if(ev&&window.casclaaTrack)window.casclaaTrack(ev);st.className='status ok';st.textContent=form.dataset.success;form.reset();st.textContent=form.dataset.success;st.className='status ok';st.scrollIntoView({block:'center'});})
        .catch(function(er){stopSlow();console.error(er);st.className='status ko';st.innerHTML='L’envoi a échoué. Écrivez-nous directement à <a href="mailto:casclaa49@gmail.com">casclaa49@gmail.com</a>.';
          var d=document.createElement('small');d.style.display='block';d.style.fontWeight='400';d.textContent='Détail technique : '+(er&&er.message?er.message:er);st.appendChild(d);})
        .finally(function(){btn.disabled=false;btn.innerHTML=old;});
    });
  });
})();
