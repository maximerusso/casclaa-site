/* CASCLAA – zones.js v1.1 – 18/12/2026 – Carte des rues de l'arrêté municipal AR-2026-5 (Angers).
   Fond de carte OpenStreetMap ; tracés des rues lus dans rues.json (extrait OpenStreetMap du 18/12/2026),
   sans appel à un serveur extérieur. Pour une nouvelle année : mettre à jour la liste Q et régénérer rues.json. */
(function(){
  var Q=[{"n": "Doutre – Saint Jacques Nazareth", "c": "#D64550", "r": ["boulevard Daviers", "boulevard Albert Camus", "rue de la Meignanne", "rue de Nazareth", "boulevard Yolande d'Aragon", "boulevard Henri Arnauld", "boulevard Gaston Dumesnil", "boulevard du Bon Pasteur", "rue de la Bruyère", "rue de Chauviré", "rue Saint Jacques", "avenue René Gasnier"]}, {"n": "Centre-ville", "c": "#2F6DB5", "r": ["place Imbach", "place Molière", "montée Saint Maurice", "rue Louis Gain", "boulevard Carnot", "rue Savary", "place Olivier Giran", "boulevard Saint Michel"]}, {"n": "Hauts de Saint Aubin", "c": "#2E9E5B", "r": ["rue des Hauts de Saint Aubin", "place de la Fraternité", "route d'Epinard", "rue des Petites et Grandes Pannes", "rue Amsler", "rue Haute de Reculée", "promenade Haute de Reculée", "boulevard Jean Moulin", "rue de la Charnasserie", "rue des Capucins", "boulevard Jean Sauvage", "rue du Margat", "rue Raoul Ponchon", "boulevard Elizabeth Boselli", "rue des frères Wright", "rue du Général Lizé"]}, {"n": "Deux Croix Banchais", "c": "#8E5BB5", "r": ["boulevard des Deux Croix", "rue Haute des Banchais", "avenue Pasteur", "rue des Gats", "rue des Banchais", "rue Larevellière", "rue Gaston Birgé"]}, {"n": "Monplaisir", "c": "#E08A1E", "r": ["boulevard de Monplaisir", "boulevard du Doyenné", "allée du Vercors", "rue de Nozay", "rue Tremolières", "boulevard Henri Dunant", "avenue Victor Châtenay", "rue du Petit Chaumineau", "boulevard Galliéni", "boulevard Lyautey", "boulevard Allonneau", "square de Champagne", "rue de Champagne", "square de Bourgogne", "rue de Bourgogne", "rue de Savoie", "rue Horace Vernet", "rue Osnabruck", "rue Gabriel Baron", "rue de l'Hôtellerie", "rue Levavasseur", "rue du Petit Verger", "rue d'Artois", "rue de Flandres", "rue d'Auvergne"]}, {"n": "Roseraie", "c": "#C2569B", "r": ["boulevard Bédier", "square des Anciennes Provinces", "rue François Mauriac", "rue Léon Blum", "avenue Jean XXIII", "square Winston Churchill", "avenue Winston Churchill", "rue du Maréchal Juin", "square Georges Guynemer", "rue Georges Guynemer", "boulevard d'Arbrissel", "avenue Maurice Tardat", "rue Adrien Recouvreur", "rue Gagarine", "rue du Docteur Guichard", "rue Martin Luther King"]}, {"n": "Lac de Maine", "c": "#1B9AAA", "r": ["rue du Petit et Grand Launay", "chemin de Mollières", "avenue du Lac de Maine", "rue de la Chambre aux Deniers", "rue du Vallon", "rue de Wigan", "rue Colette", "rue Henri Enguehard", "square Guillaume Cerizay", "allée Guillaume Cerizay", "allée du Grand Servial", "rue Michel Seurat"]}, {"n": "Justices – Madeleine – Saint Léonard", "c": "#8A6D3B", "r": ["rue de la Madeleine", "rue Saint Léonard", "route de la Pyramide", "place des Justices", "rue des Ponts de Cé", "rue Volney", "rue Saumuroise", "rue des Longs Boyaux", "rue Maître Ecole", "rue Villesicard", "boulevard Albert Blanchoin", "boulevard de la Liberté", "rue Gabriel Lecombre", "rue des Roseraies", "square des Mortiers", "rue Edith Piaf", "avenue Montaigne", "chemin du Cormier", "rue Gaby Morlay", "rue du Grand Montrejeau"]}, {"n": "Lafayette", "c": "#5D6D7E", "r": ["rue Eblé", "boulevard de Strasbourg", "rue Dupetit Thouars", "rue de Létanduère", "rue de Frémur", "avenue de Chanzy", "place Lafayette", "rue du Pin", "rue du Docteur Guichard"]}, {"n": "Saint Serge – Ney – Chalouère", "c": "#A39500", "r": ["square Pompidou", "allée Pompidou", "rue du Pré Pigeon", "rue du Lutin", "rue Florent Cornilleau", "rue de la Chalouère", "avenue Jean Joxé", "avenue du Maine"]}];
  var norm=function(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-'’]/g,' ').replace(/\s+/g,' ').trim();};
  /* Décode une polyligne encodée (format Google, précision 1e-5) en liste de points [lat, lon]. */
  var decode=function(str){var i=0,lat=0,lng=0,pts=[];while(i<str.length){var b,sh=0,r=0;do{b=str.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5;}while(b>=32);lat+=(r&1)?~(r>>1):(r>>1);sh=0;r=0;do{b=str.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5;}while(b>=32);lng+=(r&1)?~(r>>1):(r>>1);pts.push([lat/1e5,lng/1e5]);}return pts;};
  var st=document.getElementById('zstatus'),leg=document.getElementById('zlegend');
  if(typeof L==='undefined'){st.textContent='La carte n’a pas pu se charger. Consultez la liste des rues ci-dessous.';return;}
  var map=L.map('carte').setView([47.4712,-0.5518],13);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© les contributeurs d’<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
  var index={},names=[];
  Q.forEach(function(q,i){q.r.forEach(function(s){var k=norm(s);(index[k]=index[k]||[]).push(i);names.push(s);});});
  var groups=Q.map(function(){return L.featureGroup().addTo(map);});
  Q.forEach(function(q,i){
    var l=document.createElement('label'),cb=document.createElement('input');
    cb.type='checkbox';cb.checked=true;cb.addEventListener('change',function(){cb.checked?map.addLayer(groups[i]):map.removeLayer(groups[i]);});
    var sw=document.createElement('span');sw.className='sw';sw.style.background=q.c;
    l.appendChild(cb);l.appendChild(sw);l.appendChild(document.createTextNode(q.n));leg.appendChild(l);
  });
  fetch('rues.json').then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){
    var found={},all=L.featureGroup();
    Object.keys(d.rues).forEach(function(nom){var k=norm(nom),idx=index[k];if(!idx)return;found[k]=1;
      d.rues[nom].forEach(function(enc){
        var line=L.polyline(decode(enc),{color:Q[idx[0]].c,weight:6,opacity:.9}).bindTooltip(nom+' – '+Q[idx[0]].n,{sticky:true});
        groups[idx[0]].addLayer(line);all.addLayer(line);});});
    var uniq=names.filter(function(s,i){return names.indexOf(s)===i;});
    var miss=uniq.filter(function(s){return !found[norm(s)];});
    st.textContent=(uniq.length-miss.length)+' rues sur '+uniq.length+' affichées sur la carte.';
    if(miss.length)document.getElementById('zmissing').textContent='Rues non retrouvées sur la carte : '+miss.join(', ')+'.';
    if(all.getLayers().length)map.fitBounds(all.getBounds(),{padding:[20,20]});
  }).catch(function(){st.textContent='Les rues n’ont pas pu être chargées. Consultez la liste des rues ci-dessous.';});
})();
