/* CASCLAA – zones.js v1.0.1 – 18/12/2026 – Carte des rues de l'arrêté municipal AR-2026-5 (Angers). Fond OpenStreetMap, rues chargées via Overpass. */
(function(){
  var Q=[{"n": "Doutre – Saint Jacques Nazareth", "c": "#D64550", "r": ["boulevard Daviers", "boulevard Albert Camus", "rue de la Meignanne", "rue de Nazareth", "boulevard Yolande d'Aragon", "boulevard Henri Arnauld", "boulevard Gaston Dumesnil", "boulevard du Bon Pasteur", "rue de la Bruyère", "rue de Chauviré", "rue Saint Jacques", "avenue René Gasnier"]}, {"n": "Centre-ville", "c": "#2F6DB5", "r": ["place Imbach", "place Molière", "montée Saint Maurice", "rue Louis Gain", "boulevard Carnot", "rue Savary", "place Olivier Giran", "boulevard Saint Michel"]}, {"n": "Hauts de Saint Aubin", "c": "#2E9E5B", "r": ["rue des Hauts de Saint Aubin", "place de la Fraternité", "route d'Epinard", "rue des Petites et Grandes Pannes", "rue Amsler", "rue Haute de Reculée", "promenade Haute de Reculée", "boulevard Jean Moulin", "rue de la Charnasserie", "rue des Capucins", "boulevard Jean Sauvage", "rue du Margat", "rue Raoul Ponchon", "boulevard Elizabeth Boselli", "rue des frères Wright", "rue du Général Lizé"]}, {"n": "Deux Croix Banchais", "c": "#8E5BB5", "r": ["boulevard des Deux Croix", "rue Haute des Banchais", "avenue Pasteur", "rue des Gats", "rue des Banchais", "rue Larevellière", "rue Gaston Birgé"]}, {"n": "Monplaisir", "c": "#E08A1E", "r": ["boulevard de Monplaisir", "boulevard du Doyenné", "allée du Vercors", "rue de Nozay", "rue Tremolières", "boulevard Henri Dunant", "avenue Victor Châtenay", "rue du Petit Chaumineau", "boulevard Galliéni", "boulevard Lyautey", "boulevard Allonneau", "square de Champagne", "rue de Champagne", "square de Bourgogne", "rue de Bourgogne", "rue de Savoie", "rue Horace Vernet", "rue Osnabruck", "rue Gabriel Baron", "rue de l'Hôtellerie", "rue Levavasseur", "rue du Petit Verger", "rue d'Artois", "rue de Flandres", "rue d'Auvergne"]}, {"n": "Roseraie", "c": "#C2569B", "r": ["boulevard Bédier", "square des Anciennes Provinces", "rue François Mauriac", "rue Léon Blum", "avenue Jean XXIII", "square Winston Churchill", "avenue Winston Churchill", "rue du Maréchal Juin", "square Georges Guynemer", "rue Georges Guynemer", "boulevard d'Arbrissel", "avenue Maurice Tardat", "rue Adrien Recouvreur", "rue Gagarine", "rue du Docteur Guichard", "rue Martin Luther King"]}, {"n": "Lac de Maine", "c": "#1B9AAA", "r": ["rue du Petit et Grand Launay", "chemin de Mollières", "avenue du Lac de Maine", "rue de la Chambre aux Deniers", "rue du Vallon", "rue de Wigan", "rue Colette", "rue Henri Enguehard", "square Guillaume Cerizay", "allée Guillaume Cerizay", "allée du Grand Servial", "rue Michel Seurat"]}, {"n": "Justices – Madeleine – Saint Léonard", "c": "#8A6D3B", "r": ["rue de la Madeleine", "rue Saint Léonard", "route de la Pyramide", "place des Justices", "rue des Ponts de Cé", "rue Volney", "rue Saumuroise", "rue des Longs Boyaux", "rue Maître Ecole", "rue Villesicard", "boulevard Albert Blanchoin", "boulevard de la Liberté", "rue Gabriel Lecombre", "rue des Roseraies", "square des Mortiers", "rue Edith Piaf", "avenue Montaigne", "chemin du Cormier", "rue Gaby Morlay", "rue du Grand Montrejeau"]}, {"n": "Lafayette", "c": "#5D6D7E", "r": ["rue Eblé", "boulevard de Strasbourg", "rue Dupetit Thouars", "rue de Létanduère", "rue de Frémur", "avenue de Chanzy", "place Lafayette", "rue du Pin", "rue du Docteur Guichard"]}, {"n": "Saint Serge – Ney – Chalouère", "c": "#A39500", "r": ["square Pompidou", "allée Pompidou", "rue du Pré Pigeon", "rue du Lutin", "rue Florent Cornilleau", "rue de la Chalouère", "avenue Jean Joxé", "avenue du Maine"]}];
  var norm=function(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-'’]/g,' ').replace(/\s+/g,' ').trim();};
  var rx=function(s){return s.replace(/[^A-Za-z ]/g,'.').replace(/ /g,'[ -]');};
  var st=document.getElementById('zstatus'),leg=document.getElementById('zlegend');
  if(typeof L==='undefined'){st.textContent='La carte n’a pas pu se charger. Consultez la liste des rues ci-dessous.';return;}
  var map=L.map('carte').setView([47.4712,-0.5518],13);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© les contributeurs d’<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
  var index={},names=[];
  Q.forEach(function(q,i){q.r.forEach(function(s){var k=norm(s);(index[k]=index[k]||[]).push(i);names.push(s);});});
  var query='[out:json][timeout:90];area["ref:INSEE"="49007"]["boundary"="administrative"]->.a;way(area.a)["highway"]["name"~"^('+names.map(rx).join('|')+')$",i];out geom;';
  var EP=['https://overpass-api.de/api/interpreter','https://maps.mail.ru/osm/tools/overpass/api/interpreter','https://overpass.private.coffee/api/interpreter','https://overpass.kumi.systems/api/interpreter'],KEY='casclaa-zones-2026-v1';
  /* Essaie chaque serveur Overpass l'un après l'autre (25 s max chacun) ; une réponse qui n'est pas du JSON avec des rues compte comme un échec. */
  function load(n){var ac=window.AbortController?new AbortController():null,tm=ac?setTimeout(function(){ac.abort();},25000):0;
    return fetch(EP[n],{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent(query),signal:ac?ac.signal:undefined})
    .then(function(r){if(!r.ok)throw 0;return r.text();})
    .then(function(t){clearTimeout(tm);var j=JSON.parse(t);if(!j.elements||!j.elements.length)throw 0;return j;})
    .catch(function(){clearTimeout(tm);if(n+1<EP.length)return load(n+1);throw 0;});}
  function get(){
    try{var c=JSON.parse(localStorage.getItem(KEY)||'null');if(c&&Date.now()-c.t<6048e5)return Promise.resolve(c.w);}catch(e){}
    return load(0).then(function(j){
      var w=j.elements.filter(function(e){return e.type==='way'&&e.geometry&&e.tags&&e.tags.name;}).map(function(e){return{n:e.tags.name,g:e.geometry.map(function(p){return[+p.lat.toFixed(5),+p.lon.toFixed(5)];})};});
      try{localStorage.setItem(KEY,JSON.stringify({t:Date.now(),w:w}));}catch(e){}return w;});
  }
  var groups=Q.map(function(q){return L.featureGroup().addTo(map);});
  Q.forEach(function(q,i){
    var l=document.createElement('label'),cb=document.createElement('input');
    cb.type='checkbox';cb.checked=true;cb.addEventListener('change',function(){cb.checked?map.addLayer(groups[i]):map.removeLayer(groups[i]);});
    var sw=document.createElement('span');sw.className='sw';sw.style.background=q.c;
    l.appendChild(cb);l.appendChild(sw);l.appendChild(document.createTextNode(q.n));leg.appendChild(l);
  });
  get().then(function(ways){
    var found={},all=L.featureGroup();
    ways.forEach(function(w){var k=norm(w.n),idx=index[k];if(!idx)return;found[k]=1;
      var line=L.polyline(w.g,{color:Q[idx[0]].c,weight:6,opacity:.9}).bindTooltip(w.n+' – '+Q[idx[0]].n,{sticky:true});groups[idx[0]].addLayer(line);all.addLayer(line);});
    var uniq=names.filter(function(s,i){return names.indexOf(s)===i;});
    var miss=uniq.filter(function(s){return !found[norm(s)];});
    st.textContent=(uniq.length-miss.length)+' rues sur '+uniq.length+' affichées sur la carte.';
    if(miss.length)document.getElementById('zmissing').textContent='Rues non retrouvées sur la carte : '+miss.join(', ')+'.';
    if(all.getLayers().length)map.fitBounds(all.getBounds(),{padding:[20,20]});
  }).catch(function(){st.textContent='Les rues n’ont pas pu être chargées (service OpenStreetMap indisponible). Consultez la liste des rues ci-dessous.';});
})();
