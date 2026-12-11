/* Kindercarnaval Ninove: gedeelde scripts voor alle pagina's */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

// Erelijst
const honor=[[1964,"Filip Leroy","Anne-Marie Cooyman"],[1965,"Daniel Roelant","Anne-Marie Cooyman"],[1966,"Guido Hertveldt","Anne-Marie Cooyman"],[1967,"Luc Mercaert","Danny De Clercq"],[1968,"Patrick De Clercq","Annick De Ruyver"],[1969,"Axel Van Den Spiegel","Kristine Mercaert"],[1970,"Marc De Pril","Brigitte Sonck"],[1971,"Marc De Pril","Kristine Mercaert"],[1972,"Marc De Geest","Marleen De Duffeleer"],[1973,"Geert Verhavert","Micheline Roelant"],[1974,"Luc Van Muylem","Lieve Van der Roost"],[1975,"Hans Van Laethem","Sara Van Peteghem"],[1976,"Alain Sonck","Anja Adriaens"],[1977,"Kurt Goossens","Anja Muylaert"],[1978,"Peter Simon","Anne Thesin"],[1979,"Nick Van Petegem","Liesbeth Evens"],[1980,"Mia Pynte","Fanny De Troyer"],[1981,"Frank Waegeman","Caroline De Becker"],[1982,"Kris Jacobs","Kathleen Dufour"],[1983,"Karl Debbaut","Katrien Dierickx"],[1984,"Kris Dierickx","Hilde Mertens"],[1985,"Filip Van Kerkhoven","Karine Devidts"],[1986,"Steven De Brackenier","Sara Lamens"],[1987,"Bart Devidts","Vanessa Debbaut"],[1988,"Davy Basselier","Jessica Van Den Borre"],[1989,"Bjorn Vonck","Ellen Groeninckx"],[1990,"Nico Haelterman","Sabine De Bock"],[1991,"Kim Coppens","Penny Van Laethem"],[1992,"Gerrit Van Laethem","Willeke Sergeant"],[1993,"Dimitri De Vlaeminck","Anouchka Geeroms"],[1994,"Bart De Dobbeleer","Leen Vinck"],[1995,"Christophe Standaert","Davina Ghijs"],[1996,"Bart Lievens","Sophie Van Kerkhoven"],[1997,"Timmy Van Laethem","Iris Schoonjans"],[1998,"Perry Van Den Brande","Joyce Grijseels"],[1999,"Lukas De Clercq","Sanne Plancke"],[2000,"Florijn Henau","Dorien Buyl"],[2001,"Tim Van Brantegem","An Katrien Waegeman"],[2002,"Willem De Clercq","Maura Lemaire"],[2003,"Joachim Ulin","Lien Buyl"],[2004,"Jens Dufour","Tessa Dufour"],[2005,"Sven De Beck","Carolien Lemaire"],[2006,"Laurens De Clercq","Jolien Dierickx"],[2007,"Jelle De Troy","Phinine Collyns"],[2008,"Jano Vanderpoorten","Paulien Timmermans"],[2009,"Amile Collyns","Tine De Quick"],[2010,"Lode Mehouden","Amber Van Eeckhout"],[2011,"Svarre Anthoons","Chelsea Sonck"],[2012,"Luca Zecchinato","Silke Geeroms"],[2013,"Kjell Van Lierde","Elise Boeykens"],[2014,"Attardo Livio","Laura Beeckmans"],[2015,"Guillaume Evenepoel","Laerke Anthoons"],[2016,"Gilles Meersman","Bo Jacobs"],[2017,"Victor Wyns","Melle De Vlaeminck"],[2018,"Warre De Moor","Kjenta Van Lierde"],[2019,"Rune Mertens","Margot Van Eeckhout"],[2020,"Finn Herremans","Emma Keymeulen"],[2023,"Jibbe Chavatte","Juliette Mattens"],[2024,"Eliah De Troyer","Ella Sonck"],[2025,"Wolf Samson-Vanderpoorten","Dieuwke Van Varenbergh"],[2026,"Seth Van Impe","Yeni Gersouille"]].reverse();
const tb=$('#honorBody');
if(tb){
  const render=(q='')=>{q=q.toLowerCase().trim();tb.innerHTML=honor.filter(r=>!q||r.join(' ').toLowerCase().includes(q)).map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')||'<tr><td colspan="3" style="color:var(--muted);font-weight:400">Geen resultaten</td></tr>'};
  render();$('#honorSearch').addEventListener('input',e=>render(e.target.value));
}

// Pins
const base='assets/pins/';
const pins=['pin2000.jpg','pin2001.jpg','pin2002.jpg','pin2003.gif','pin2004.jpg','pin2005.jpg','pin2006.jpg','pin2007.jpg','pin2008.jpg','pin2009.jpg','pin2010.jpg','pin2011.jpg','pin2012.png','pin2013.png','pin2014.png','pin2015.png','pin2016.png','pin2017.png','pin2018.png','pin2019.png','pin2020.png','pin2021.png','pin2022.jpg','pin2023.jpg','pin2024.png','pin2025.jpg','pin2026.jpeg'].reverse();
const pg=$('#pinGrid');
if(pg)pg.innerHTML=pins.map(p=>{const y=p.match(/\d{4}/)[0];return `<div class="pin"><img loading="lazy" src="${base+p}" alt="Deelnamepin ${y}" data-lb><span>${y}</span></div>`}).join('');

// Aftelklok
const cd=$('#countdown');
if(cd){
  const target=new Date('2027-02-13T12:00:00+01:00');
  const tick=()=>{const d=target-new Date();
    if(d<=0){cd.innerHTML='<div style="min-width:auto"><strong>Vandaag!</strong><span>tot straks in de Plomblom</span></div>';return}
    cd.innerHTML=[[Math.floor(d/864e5),'dagen'],[Math.floor(d/36e5)%24,'uren'],[Math.floor(d/6e4)%60,'min']].map(([n,l])=>`<div><strong>${n}</strong><span>${l}</span></div>`).join('')};
  tick();setInterval(tick,30000);
}

// Veiling: aftelklok tot het einde van de veiling; daarna gaan de biedknoppen dicht
const vc=$('#veilingCountdown');
if(vc){
  const end=new Date(vc.dataset.end),start=vc.dataset.start?new Date(vc.dataset.start):null,lab=$('#veilingLabel');
  const tick=()=>{const now=new Date(),pre=start&&now<start,d=(pre?start:end)-now;
    if(lab)lab.innerHTML=pre?'De veiling start op<b>zaterdag 12 december 2026, 11.11 uur</b><small>Bieden kan tot zondag 7 februari 2027, 11.11 uur</small>':'Bieden kan tot<b>zondag 7 februari 2027, 11.11 uur</b><small>Gestart op zaterdag 12 december 2026, 11.11 uur</small>';
    if(d<=0){
      vc.innerHTML='<div style="min-width:auto"><strong>Afgelopen</strong><span>bedankt aan alle bieders</span></div>';
      $$('.lot-foot .btn').forEach(b=>{b.textContent='Afgelopen';b.removeAttribute('href');b.classList.add('is-closed');b.setAttribute('aria-disabled','true')});
      return true}
    vc.innerHTML=[[Math.floor(d/864e5),'dagen'],[Math.floor(d/36e5)%24,'uren'],[Math.floor(d/6e4)%60,'min']].map(([n,l])=>`<div><strong>${n}</strong><span>${l}</span></div>`).join('')};
  if(!tick()){const t=setInterval(()=>{if(tick())clearInterval(t)},30000)}
}

// Slider
const slides=$$('#slider img'),dots=$('#dots');
if(slides.length&&dots){
  let si=0,timer;
  dots.innerHTML=slides.map((_,i)=>`<button aria-label="Dia ${i+1}"${i?'':' class="on"'}></button>`).join('');
  const db=[...dots.children];
  const show=i=>{slides[si].classList.remove('on');db[si].classList.remove('on');si=(i+slides.length)%slides.length;slides[si].classList.add('on');db[si].classList.add('on')};
  const auto=()=>{clearInterval(timer);timer=setInterval(()=>show(si+1),5000)};
  db.forEach((b,i)=>b.addEventListener('click',()=>{show(i);auto()}));auto();
}

// Gallerij: willekeurige archieffoto (zoals op de oude site)
const rf=$('#randomFoto');
if(rf){
  const fotos=['assets/ridders/karnaval-96-3.jpg','assets/ridders/grote-wortel-wissel-76-4.jpg','assets/ridders/statitaire-vergadering-2013-06.jpg',
    'assets/monjdagridders/monjdagridders-pompier.jpg','assets/monjdagridders/karnaval-88-10.jpg','assets/monjdagridders/2007-carnaval-047.jpg',
    'assets/monjdagridders/marjorettes-uitstuif-roland.jpg','assets/slider/slide-2026kp1.jpg','assets/slider/slide-2026kp2.jpg'];
  rf.src=fotos[Math.floor(Math.random()*fotos.length)];
}

// Compacte merknaam in de menubalk zodra het logo uit beeld is
const mh=$('.masthead'),hd=$('header');
if(mh&&hd)new IntersectionObserver(([e])=>hd.classList.toggle('stuck',!e.isIntersecting)).observe(mh);

// Tijdlijn
const tr=$('#htlTrack');
if(tr){
  const tbtn=$$('.htl-nav button'),step=()=>tr.querySelector('li').offsetWidth*2;
  tbtn.forEach(b=>b.addEventListener('click',()=>tr.scrollBy({left:step()*b.dataset.dir})));
  const st=()=>{tbtn[0].disabled=tr.scrollLeft<=2;tbtn[1].disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-2};
  tr.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st();
  tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();tr.scrollBy({left:(e.key==='ArrowRight'?1:-1)*step()})}});
  let drag=null;
  tr.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;drag={x:e.clientX,s:tr.scrollLeft};tr.style.scrollSnapType='none';tr.style.cursor='grabbing'});
  addEventListener('pointermove',e=>{if(drag){tr.style.scrollBehavior='auto';tr.scrollLeft=drag.s-(e.clientX-drag.x)}});
  addEventListener('pointerup',()=>{if(drag){drag=null;tr.style.scrollSnapType='';tr.style.scrollBehavior='';tr.style.cursor=''}});
}

// Mobiel menu
const tg=$('.menu-toggle'),mn=$('.menu');
if(tg&&mn){
  tg.addEventListener('click',()=>{const o=mn.classList.toggle('open');tg.setAttribute('aria-expanded',o)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){mn.classList.remove('open');tg.setAttribute('aria-expanded',false)}});
}

// Foto vergroten
const lb=$('#lb');
if(lb){
  const lbi=lb.querySelector('img');
  document.addEventListener('click',e=>{const t=e.target.closest('[data-lb]');if(t){lbi.src=t.src;lbi.alt=t.alt;lb.classList.add('open')}});
  lb.addEventListener('click',()=>lb.classList.remove('open'));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('open')});
}

// Veiling: Lees meer / Minder tonen
document.addEventListener('click',e=>{const b=e.target.closest('.lot-toggle');if(!b)return;const m=document.getElementById(b.getAttribute('aria-controls'));if(!m)return;const open=m.hidden;m.hidden=!open;b.setAttribute('aria-expanded',String(open));b.textContent=open?'Minder tonen':'Lees meer';});

// Veiling: huidig bod per kavel (biedingen.json wordt elke paar minuten bijgewerkt door GitHub Actions)
(()=>{const lots=[...document.querySelectorAll('.lot')];if(!lots.length)return;
  const SRC=['https://www.riddersindewortelorde.be/api/biedingen.php','https://raw.githubusercontent.com/Wachtelaer/RiddersindeWortelorde/main/assets/veiling/biedingen.json','assets/veiling/biedingen.json'];
  const eur=n=>'€ '+new Intl.NumberFormat('nl-BE',{maximumFractionDigits:2}).format(n);
  const show=data=>{lots.forEach(l=>{const a=l.querySelector('.lot-foot a[href*="/products/"]'),p=l.querySelector('.lot-price');if(!a||!p)return;
      const h=a.getAttribute('href').split('/products/')[1].split(/[?#]/)[0],k=data.kavels&&data.kavels[h];
      if(!p.dataset.start)p.dataset.start=p.innerHTML;
      if(k&&k.bod&&k.aantal>0){p.innerHTML='<small>Huidig bod</small>'+eur(k.bod)+'<span class="lot-bids">'+k.aantal+(k.aantal==1?' bod':' biedingen')+'</span>';p.classList.add('has-bid');}
      else{p.innerHTML=p.dataset.start;p.classList.remove('has-bid');}});};
  const load=async()=>{for(const u of SRC){try{const r=await fetch(u+'?t='+Date.now(),{cache:'no-store'});if(r.ok){show(await r.json());return;}}catch(e){}}};
  load();setInterval(load,60000);
})();

// Rustig invliegen bij scrollen
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));

const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
})();
