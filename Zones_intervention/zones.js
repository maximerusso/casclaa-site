/* CASCLAA – zones.js v1.2.1 – 19/12/2026 – Carte des rues de l'arrêté municipal AR-2026-5 (Angers).
   Fond de carte OpenStreetMap ; tracés des rues lus dans rues.json (extrait OpenStreetMap), sans appel à un serveur extérieur.
   Noms des rues corrigés d'après le fichier de correspondance (Base Adresse Nationale + vérifications).
   Pour une nouvelle année : mettre à jour la liste Q, régénérer rues.json et changer la date dans fetch('rues.json?v=…'). */
(function(){
  var Q=[{"n": "Doutre – Saint Jacques Nazareth", "c": "#D64550", "r": ["Boulevard Daviers", "Boulevard Albert Camus", "Rue de la Meignanne", "Rue de Nazareth", "Promenade Yolande d'Aragon", "Boulevard Henri Arnauld", "Boulevard Gaston Dumesnil", "Boulevard du Bon Pasteur", "Rue de la Bruyère", "Rue Roger Chauviré", "Rue Saint Jacques", "Avenue René Gasnier"]}, {"n": "Centre-ville", "c": "#2F6DB5", "r": ["Place Louis Imbach", "Place Molière", "Montée Saint Maurice", "Rue Louis Gain", "Boulevard Carnot", "Rue Savary", "Place Olivier Giran", "Boulevard Saint Michel"]}, {"n": "Hauts de Saint Aubin", "c": "#2E9E5B", "r": ["Avenue des Hauts de Saint-Aubin", "Place de la Fraternité", "Route d'Épinard", "Rue des Petites Pannes", "Rue des Grandes Pannes", "Rue Roger Amsler", "Rue Haute de Reculée", "Promenade de Reculée", "Boulevard Jean Moulin", "Rue de la Charnasserie", "Rue des Capucins", "Boulevard Jean Sauvage", "Rue du Margat", "Rue Raoul Ponchon", "Boulevard Elisabeth Boselli", "Rue des frères Wright", "Rue du Général Lizé"]}, {"n": "Deux Croix Banchais", "c": "#8E5BB5", "r": ["Boulevard des Deux Croix", "Rue Haute des Banchais", "Avenue Pasteur", "Rue des Gats", "Rue des Banchais", "Rue Larévellière", "Boulevard Gaston Birgé"]}, {"n": "Monplaisir", "c": "#E08A1E", "r": ["Boulevard de Monplaisir", "Boulevard du Doyenné", "Allée du Vercors", "Rue de Nozay", "Rue Trémolières", "Boulevard Henri Dunant", "Avenue Victor Châtenay", "Rue du Petit Chaumineau", "Boulevard du Maréchal Gallieni", "Boulevard du Maréchal Lyautey", "Boulevard Auguste Allonneau", "Square de Champagne", "Rue de Champagne", "Square de Bourgogne", "Rue de Bourgogne", "Rue de Savoie", "Rue Horace Vernet", "Rue d'Osnabruck", "Rue Gabriel Baron", "Rue de l'Hôtellerie", "Rue Levavasseur", "Rue du Petit Verger", "Rue d'Artois", "Rue de Flandre", "Rue d'Auvergne"]}, {"n": "Roseraie", "c": "#C2569B", "r": ["Boulevard Joseph Bédier", "Square des Anciennes Provinces", "Rue François Mauriac", "Rue Léon Blum", "Avenue Jean XXIII", "Square Winston Churchill", "Avenue Winston Churchill", "Rue du Maréchal Juin", "Square Georges Guynemer", "Rue Georges Guynemer", "Boulevard Robert d'Arbrissel", "Avenue Maurice Tardat", "Rue Adrien Recouvreur", "Rue Gagarine", "Rue du Docteur Guichard", "Rue Martin Luther King"]}, {"n": "Lac de Maine", "c": "#1B9AAA", "r": ["Rue du Petit Launay", "Rue du Grand Launay", "Chemin de Mollières", "Avenue du Lac de Maine", "Rue de la Chambre aux Deniers", "Rue du Vallon", "Rue de Wigan", "Rue Colette", "Rue Henri Enguehard", "Square Guillaume Cerisay", "Allée Guillaume Cerisay", "Allée du Grand Servial", "Rue Michel Seurat"]}, {"n": "Justices – Madeleine – Saint Léonard", "c": "#8A6D3B", "r": ["Rue de la Madeleine", "Rue Saint Léonard", "Route de la Pyramide", "Place des Justices", "Rue des Ponts de Cé", "Rue Volney", "Rue Saumuroise", "Rue des Longs Boyaux", "Rue de la Maître École", "Rue de Villesicard", "Boulevard Albert Blanchoin", "Boulevard de la Liberté", "Rue Gabriel Lecombre", "Rue des Roseraies", "Square des Mortiers", "Rue Edith Piaf", "Avenue Montaigne", "Chemin du Cormier", "Rue Gaby Morlay", "Rue du Grand Montrejeau"]}, {"n": "Lafayette", "c": "#5D6D7E", "r": ["Rue Éblé", "Boulevard de Strasbourg", "Rue Dupetit Thouars", "Rue de Létanduère", "Rue de Frémur", "Avenue de Chanzy", "Place Lafayette", "Rue du Pin", "Rue du Docteur Guichard"]}, {"n": "Saint Serge – Ney – Chalouère", "c": "#A39500", "r": ["Square Georges Pompidou", "Allées Georges Pompidou", "Rue du Pré Pigeon", "Rue du Lutin", "Rue Florent Cornilleau", "Rue de la Chalouère", "Avenue Jean Joxé", "Avenue du Lac de Maine"]}];
  var norm=function(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-'’]/g,' ').replace(/\s+/g,' ').trim();};
  var decode=function(str){var i=0,lat=0,lng=0,pts=[];while(i<str.length){var b,sh=0,r=0;do{b=str.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5;}while(b>=32);lat+=(r&1)?~(r>>1):(r>>1);sh=0;r=0;do{b=str.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5;}while(b>=32);lng+=(r&1)?~(r>>1):(r>>1);pts.push([lat/1e5,lng/1e5]);}return pts;};
  var $=function(i){return document.getElementById(i);};
  var st=$('zstatus'),leg=$('zlegend'),search=$('zq');
  if(typeof L==='undefined'){st.textContent='La carte n’a pas pu se charger. Consultez la liste des rues ci-dessous.';return;}
  var map=L.map('carte').setView([47.4712,-0.5518],13);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© les contributeurs d’<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
  var index={},names=[];
  Q.forEach(function(q,i){q.r.forEach(function(s){var k=norm(s);(index[k]=index[k]||[]).push(i);names.push(s);});});
  var groups=Q.map(function(){return L.featureGroup().addTo(map);});
  /* Panneau des secteurs : case à cocher intégrée au carré de couleur. */
  var boxes=[],items=[];
  $('zcount').textContent=Q.length+' secteurs · Sélection des tracés';
  Q.forEach(function(q,i){
    var l=document.createElement('label');l.className='zitem';
    var cb=document.createElement('input');cb.type='checkbox';cb.checked=true;
    cb.addEventListener('change',function(){cb.checked?map.addLayer(groups[i]):map.removeLayer(groups[i]);});
    var sw=document.createElement('span');sw.className='zbox';sw.style.setProperty('--c',q.c);sw.setAttribute('aria-hidden','true');
    sw.innerHTML='<svg viewBox="0 0 16 16"><path d="M3.5 8.4l2.9 2.9 6-6.4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var tx=document.createElement('span');tx.className='zname';tx.textContent=q.n;
    var nb=document.createElement('small');nb.textContent=q.r.length+' rues';
    tx.appendChild(nb);l.appendChild(cb);l.appendChild(sw);l.appendChild(tx);leg.appendChild(l);
    boxes.push(cb);items.push(l);
  });
  var setAll=function(on){boxes.forEach(function(cb,i){if(cb.checked!==on){cb.checked=on;on?map.addLayer(groups[i]):map.removeLayer(groups[i]);}});};
  $('zall').addEventListener('click',function(){setAll(true);});
  $('znone').addEventListener('click',function(){setAll(false);});
  /* Recherche : par nom de quartier ou par nom de rue. */
  search.addEventListener('input',function(){
    var v=norm(search.value),shown=0;
    items.forEach(function(l,i){var ok=!v||norm(Q[i].n).indexOf(v)>-1||Q[i].r.some(function(r){return norm(r).indexOf(v)>-1;});l.hidden=!ok;if(ok)shown++;});
    $('znores').hidden=shown>0;
  });
  fetch('rues.json?v=2026-12-19').then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){
    var found={},all=L.featureGroup();
    Object.keys(d.rues).forEach(function(nom){var k=norm(nom),idx=index[k];if(!idx)return;found[k]=1;
      d.rues[nom].forEach(function(enc){
        var line=L.polyline(decode(enc),{color:Q[idx[0]].c,weight:6,opacity:.9}).bindTooltip(nom+' – '+Q[idx[0]].n,{sticky:true});
        groups[idx[0]].addLayer(line);all.addLayer(line);});});
    var uniq=names.filter(function(s,i){return names.indexOf(s)===i;});
    var miss=uniq.filter(function(s){return !found[norm(s)];});
    st.textContent=(uniq.length-miss.length)+' rues sur '+uniq.length+' affichées sur la carte.';
    if(miss.length)$('zmissing').textContent='Rues non retrouvées sur la carte : '+miss.join(', ')+'.';
    if(all.getLayers().length)map.fitBounds(all.getBounds(),{padding:[20,20]});
  }).catch(function(){st.textContent='Les rues n’ont pas pu être chargées. Consultez la liste des rues ci-dessous.';});
})();
