const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, fine=matchMedia('(pointer:fine)').matches;
const flavors=[
['Crimson Bloom','#f7bcac','#712333','Hibiscus · Guava · Blood Orange|Гибискус · Гуава · Красный апельсин','Forbidden sweetness.|Запретная сладость.','editorial','portrait'],
['Verdant Pulse','#e2ed9a','#233e38','Green Apple · Kiwi · Yuzu|Зелёное яблоко · Киви · Юдзу','Taste the wild.|Дикий вкус свободы.','mechanism','editorial'],
['Lunar Dew','#e1d6df','#302e45','Lychee · White Grape · Violet|Личи · Белый виноград · Фиалка','Drink the moonlight.|Глоток лунного света.','editorial','portrait'],
['Solar Honey','#ffdc91','#76351b','Mango · Passionfruit · Honey|Манго · Маракуйя · Мёд','Liquid sunshine.|Солнце в каждом глотке.','blossom','editorial']
];
[flavors[1],flavors[2]]=[flavors[2],flavors[1]];const tales=[
'At dusk a hibiscus opens. A bead of red nectar rests on the lip of a petal.|В сумерках раскрывается гибискус. На краю лепестка дрожит алая капля нектара.',
'The moon slips into the drop. By midnight a pearl has formed in the heart of the flower.|Луна скользит в каплю. К полуночи в сердце цветка созревает жемчужина.',
'Before dawn the pearl splits. A green current runs through the hollow stems of the garden.|Перед рассветом жемчужина лопается. По полым стеблям сада бежит зелёный сок.',
'The first ray of sun meets the rising sap. Honey spills from every blossom.|Первый луч встречает бегущий по стеблям сок. Из каждого цветка льётся мёд.'];
const dots=['#b1343b','#ae8db1','#829337','#dd8522'];
const ids=flavors.map(f=>f[0].toLowerCase().replace(' ','-'));
let ru=false,soundOn=false,selected=0,activeVideo,viewIndex=0;
try{ru=localStorage.floriqLanguage==='ru'}catch{}
const t=s=>s.split('|')[+ru]||s.split('|')[0];
const film=(id,label,hero=false)=>`<div class="film"><video muted playsinline preload="none" data-src="${id}-film.mp4" poster="${id}-poster.webp" data-label="${label}"></video>${hero?'':'<button class="play"></button>'}</div>`;
const photo=(name,alt)=>`<button class="photo"><img loading="lazy" src="${name}.webp" srcset="${name}-compact.webp 800w, ${name}.webp 2048w" sizes="(max-width:760px) 85vw, 52vw" data-alt="${alt}" alt=""></button>`;
$('#universe').insertAdjacentHTML('afterbegin',film('floriq-collection','FLORIQ',true)+'<div class="transport"><button class="play"></button><span data-t="Collection film|Фильм коллекции"></span></div>');
flavors.forEach(([name,color,base,ingredients,line,a,b],i)=>{
const id=ids[i],[one,two]=name.split(' ');
$('.lineup').insertAdjacentHTML('beforeend',`<a href="#${id}" style="--color:${color};--r:${[-9,5,-5,9][i]}deg"><img src="${id}-bottle.webp" alt="${name}"></a>`);
$('.tube').insertAdjacentHTML('beforeend',`<button class="mark" style="--dot:${dots[i]}" aria-label="${name}"><span>${name}</span></button>`);
$('#art').insertAdjacentHTML('beforebegin',`<section class="chapter" id="${id}" style="--base:${base};--color:${color}">
${i===2?'<svg class="pipe" viewBox="0 0 1000 500"><path id="coil" d="M-50 150 C300 -100 950 700 970 240 S180 640 20 330 S760 120 1080 350"/><use href="#coil"/></svg>':''}
<div class="story"><div class="tag"><i>${["I","II","III","IV"][i]}</i> ✦ <span data-t="250 ml|250 мл"></span></div><h2>${one} <em>${two}</em></h2><div class="ingredients" data-t="${ingredients}"></div><p data-t="${line}"></p><div class="tale" data-t="${tales[i]}"></div></div>
${film(id,name)}${photo(id+'-'+a,name)}${photo(id+'-'+b,name)}</section>`);
});

$('#nectars').insertAdjacentHTML('afterbegin',photo('floriq-banquet','FLORIQ'));
$('#nectars').insertAdjacentHTML('afterend','<section class="portal">'+photo('floriq-vortex','The Nectar Universe|Вселенная нектара')+'</section>');
$('#crimson-bloom').insertAdjacentHTML('afterend','<section class="duet dusk">'+photo('crimson-lunar-citrus','Crimson Bloom · Lunar Dew')+'<div class="verse" data-t="A drop of dusk, a drop of moonlight.|Капля сумерек, капля лунного света."></div>'+photo('crimson-lunar-orchids','Crimson Bloom · Lunar Dew')+'</section>');
$('#verdant-pulse').insertAdjacentHTML('afterend','<section class="duet day">'+photo('verdant-solar-glass','Verdant Pulse · Solar Honey')+'<div class="verse" data-t="Where green turns to gold.|Там, где зелень становится золотом."></div>'+photo('verdant-solar-splash','Verdant Pulse · Solar Honey')+'</section>');
$('#art').insertAdjacentHTML('beforeend',photo('floriq-collection','FLORIQ'));

$('#sound i').innerHTML=[5,12,19,10,15,7].map((h,i)=>`<b style="--h:${h}px;--d:-${i*.13}s"></b>`).join('');
all('.portal img,#art img').forEach(img=>img.sizes='100vw');const chapters=all('.chapter'),bottles=all('.lineup a'),marks=all('.mark'),videos=all('video'),photos=all('.photo'),dialog=$('dialog');
function select(i){
selected=(i+4)%4;
const [name,color,base,ingredients]=flavors[selected];
$('#nectars').style.backgroundColor=base;
bottles.forEach((b,j)=>{b.classList.toggle('current',j===selected);b.setAttribute('aria-label',flavors[j][0]+' · '+t(flavors[j][3]))});
$('.choice').innerHTML=`<a href="#${ids[selected]}"><strong style="color:${color}">${name} ↗</strong><span class="ingredients">${t(ingredients)}</span></a>`;
}
bottles.forEach((b,i)=>{b.onfocus=()=>{if(b.matches(':focus-visible'))select(i)};b.onpointerenter=e=>{if(e.pointerType==='mouse')select(i)};b.onclick=e=>{if(!fine&&e.detail!==0&&selected!==i){e.preventDefault();select(i)}}});
function swipe(el,cb){let start;el.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});el.addEventListener('touchend',e=>{let p=e.changedTouches[0],dx=p.clientX-start.clientX;if(Math.abs(dx)>Math.max(35,Math.abs(p.clientY-start.clientY)))cb(dx<0?1:-1)})}
swipe($('.lineup'),d=>select(selected+d));

const cover=$('#universe .film');
cover.insertAdjacentHTML('beforeend','<button class="open-cover" aria-label="FLORIQ"></button>');
const album=[{src:'floriq-garden.webp',alt:'FLORIQ'},...all('main .photo img,.lineup img').map(el=>({src:el.getAttribute('src'),el}))];
const enlarged=$('dialog img');
function show(i){
viewIndex=(i+album.length)%album.length;
const frame=album[viewIndex];
enlarged.src=frame.src;
enlarged.alt=frame.el?.alt||frame.alt;
enlarged.classList.toggle('product',frame.src.endsWith('-bottle.webp'));
$('dialog output').textContent=String(viewIndex+1).padStart(2,'0')+' / '+album.length;
if(!dialog.open){dialog.showModal();media()}
}
$('.open-cover').onclick=()=>show(0);
photos.forEach(btn=>{const i=album.findIndex(f=>f.el===btn.firstChild);btn.onclick=()=>show(i)});
$('.close').onclick=()=>dialog.close();
$('.prev').onclick=()=>show(viewIndex-1);
$('.next').onclick=()=>show(viewIndex+1);
dialog.onkeydown=e=>{
if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
e.preventDefault();show(viewIndex+(e.key==='ArrowRight'?1:-1))
}
};
let gesture,swiped=false;
dialog.addEventListener('touchstart',e=>{
swiped=false;
gesture=e.touches.length===1&&!e.target.closest('button')?e.touches[0]:null
},{passive:true});
dialog.addEventListener('touchend',e=>{
if(!gesture)return;
const p=e.changedTouches[0],dx=p.clientX-gesture.clientX,dy=p.clientY-gesture.clientY;
gesture=null;
if(Math.abs(dx)>Math.max(38,Math.abs(dy)*1.3)){
swiped=true;show(viewIndex+(dx<0?1:-1))
}
},{passive:true});
dialog.onclick=e=>{if(e.target===dialog&&!swiped)dialog.close();swiped=false};
dialog.onclose=()=>media();
function menu(open){$('header').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function go(target){menu(false);target.scrollIntoView({behavior:reduced?'instant':'smooth'})}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&!e.defaultPrevented){e.preventDefault();go($(a.hash))}});
function labels(){
$('#sound span').textContent=soundOn?t('Sound on|Звук вкл.'):t('Sound off|Звук выкл.');
$('#sound').setAttribute('aria-label',$('#sound span').textContent);$('#sound').setAttribute('aria-pressed',soundOn);
videos.forEach(v=>{
v.btn.classList.toggle('running',!v.paused);v.btn.classList.toggle('ended',v.ended);
v.btn.setAttribute('aria-label',(v.ended?t('Replay|Повторить'):v.paused?t('Play|Смотреть'):t('Pause|Пауза'))+' · '+v.getAttribute('aria-label'))});

}
function play(v){if(!v.src)v.src=v.dataset.src;v.muted=!soundOn;v.play().catch(()=>{if(!v.muted&&v===activeVideo&&v.paused&&!v.hold){soundOn=false;v.muted=true;v.play().catch(()=>{});labels()}})}
function media(){
let best=null,ratio=.24;
if(!document.hidden&&!dialog.open)videos.forEach(v=>{let r=v.getBoundingClientRect(),visible=(Math.min(innerHeight,r.bottom)-Math.max(0,r.top))/r.height;if(visible>ratio){ratio=visible;best=v}});
if(activeVideo===best)return;
activeVideo=best;videos.forEach(v=>{if(v!==best){v.pause();v.muted=true}});
if(best&&!best.hold&&!best.ended&&(!reduced||best.requested))play(best);
}
videos.forEach(v=>{
if(v===videos[0]){
v.hold=true;
v.poster="floriq-garden.webp";
v.parentElement.classList.add('cover');
v.addEventListener('play',()=>v.parentElement.classList.remove('cover'));
v.addEventListener('ended',()=>v.parentElement.classList.add('cover'));
$('.transport span').onclick=()=>v.btn.click()
}
v.btn=v.closest('section').querySelector('.play');
v.onplay=v.onpause=v.onended=labels;
v.onclick=v.btn.onclick=()=>{if(v.paused){videos.forEach(other=>{if(v!==other)other.pause()});activeVideo=v;v.requested=true;v.hold=false;play(v)}else{v.hold=true;v.pause()}};
});
document.onvisibilitychange=media;
$('#sound').onclick=()=>{soundOn=!soundOn;if(activeVideo){activeVideo.muted=!soundOn;}labels()};
function translate(){
root.lang=ru?'ru':'en';document.title='FLORIQ — '+t('The Nectar Universe|Вселенная нектара');
all('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
all('[data-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.label)));
all('[data-alt]').forEach(el=>el.alt=t(el.dataset.alt));
select(selected);labels();layout();
}
$('#lang').onclick=()=>{ru=!ru;try{localStorage.floriqLanguage=ru?'ru':'en'}catch{}translate()};
const tube=$('.tube'),rail=$('aside'),drop=$('#drop'),art=$('#art');
let dragging=false,max=1,scene=-1,queued=false;
function seek(e){let r=tube.getBoundingClientRect();scrollTo(0,max*Math.min(1,Math.max(0,(e.clientY-r.top)/r.height)))}
rail.onpointerdown=e=>{if(e.target.closest('.mark'))return;dragging=true;rail.setPointerCapture(e.pointerId);seek(e)};
rail.onpointermove=e=>{if(dragging)seek(e)};
rail.onlostpointercapture=()=>dragging=false;
marks.forEach((m,i)=>m.onclick=()=>go(chapters[i]));
drop.onkeydown=e=>{const delta={ArrowDown:100,ArrowUp:-100,Home:-max,End:max,PageDown:innerHeight,PageUp:-innerHeight}[e.key];if(delta){e.preventDefault();scrollBy(0,delta)}};
const clamp=n=>Math.min(1,Math.max(0,n));
function layout(){
queued=false;max=Math.max(1,root.scrollHeight-innerHeight);
let progress=clamp(scrollY/max),h=innerHeight;
tube.style.setProperty('--progress',progress*100+'%');drop.setAttribute('aria-valuenow',Math.round(progress*100));
$('header').classList.toggle('solid',scrollY>h*.64);
scene=-1;
chapters.forEach((c,i)=>{
let r=c.getBoundingClientRect();marks[i].style.top=100*(r.top+scrollY)/max+'%';
if(r.top<h*.45&&r.bottom>h*.45)scene=i;
if(r.top<h&&r.bottom>0&&!reduced){
c.style.setProperty('--shift',((r.top/h)*2.3)+'vw');
c.style.setProperty('--draw',clamp((h-r.top)/(h+r.height)*1.8));

}
});
root.style.setProperty('--tone',scene<0?'#9b4029':dots[scene]);
let y=art.getBoundingClientRect().top;
if(!reduced)for(const item of all('.portal,.duet,#art,#nectars')){
const r=item.getBoundingClientRect();
if(r.top<h&&r.bottom>0){
const k=clamp((h-r.top)/(h+r.height));item.style.setProperty('--travel',(k-.5)*12+'vw');item.style.setProperty('--open',Math.min(1,k*2.35));}
}
let idx=y<h*.45?2:$('#nectars').getBoundingClientRect().top<h*.45?1:0;
all('nav a').forEach((a,i)=>a.classList.toggle('active',i===idx));media();
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(layout)}}
window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
new ResizeObserver(schedule).observe($('main'));
translate();





