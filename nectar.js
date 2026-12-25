// Botanical plate. Each vein follows the same curve as its petal.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function bloom(){
const leaf='<path d="M0 0Q-26 -34 -3 -59Q-4 -46 2 -41Q18 -23 0 0ZM0 0Q-9 -28 -3 -52"/>'+repeat(8,i=>'<path stroke-width=".58" d="M-5 '+(-6-i*4)+'q-4 -3 -6 -10"/>');
const branch='<path d="M0 0C-51 8 -67 -49 -121 -36S-176 2 -209 -26M-80 -33C-120 -58 -160 -8 -174 -6S-202 -4 -204 -17M-46 -11C-95 -22 -117 6 -145 3Q-164 1 -154 -10Q-148 -14 -148 -8"/><circle cx="-209" cy="-26" r="2"/><circle cx="-148" cy="-8" r="2"/>'+[[-58,-19,-41,.93],[-92,-39,-53,.67],[-120,-35,-82,.82],[-83,-12,-113,.72],[-151,-24,-70,.58]].map(([x,y,a,s])=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+leaf+'</g>').join('');
const petals=repeat(9,i=>{
let a=(i-4)*19,scale=1-Math.abs(i-4)*.079;
return '<g transform="rotate('+a+') scale('+scale+')"><g class="petal"><path fill="var(--paper)" d="M0 0C-9 -15 -33 -42 -20 -66Q-18 -73 -12 -71Q-7 -86 1 -77Q10 -84 13 -71Q25 -69 21 -54Q23 -34 0 0Z"/>'+repeat(13,j=>{let k=j-6;return '<path stroke-width=".68" d="M0 0 Q'+k*4.8+' -48 '+k*3+' '+(-72+Math.abs(k)*2+Math.sin(j)*4)+'"/>'})+'</g></g>'
});
return '<svg viewBox="-220 -92 440 118" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><g class="stems">'+branch+'<g transform="scale(-1 1)">'+branch+'</g></g>'+petals+'<path d="M-24 -9Q0 21 24 -9M0 -3V16"/><path fill="currentColor" d="M0 8Q-9 19 0 23Q9 19 0 8"/></svg>'
}
$('.engraving').innerHTML=bloom();
const petals=all('.petal');
function openPetals(amount){
petals.forEach((p,i)=>p.style.transform='rotate('+((i-4)*amount*3)+'deg) scaleY('+(1+.08*amount)+')')
}

function move(e){
if(dialog.open)return;
const x=e.clientX,y=e.clientY;
if(reduced)return;
if(scrollY<innerHeight){
let r=$('.engraving').getBoundingClientRect();openPetals(Math.max(0,1-Math.hypot(x-r.x-r.width/2,y-r.y-r.height/2)/r.width))
}
}
document.addEventListener('pointermove',move,{passive:true});

document.addEventListener('pointerdown',e=>{
if(dialog.open||reduced)return;
move(e);const ripple=document.createElement('i');ripple.className='press';
ripple.style.left=e.clientX-4+'px';ripple.style.top=e.clientY-4+'px';
document.body.append(ripple);setTimeout(()=>{ripple.remove();openPetals(0)},440)
});


const motifs=[
 repeat(7,i=>'<path transform="rotate('+i*360/7+')" d="M0 0 Q-31 -26 -7 -47 Q-2 -51 0 -45 Q14 -52 16 -34 Q16 -15 0 0 M0 0 Q-7 -26 0 -42 M0 0 Q10 -29 6 -40"/>'),
 repeat(6,i=>'<ellipse rx="'+(45-i*4)+'" ry="'+(21+i*3)+'" transform="rotate('+i*24+')"/>')+'<circle r="9" fill="currentColor"/>',
 repeat(6,i=>'<path transform="rotate('+i*60+')" d="M0 0 C-38 -18 3 -60 8 -36 S-18 2 0 0 M0 0 Q-14 -14 2 -35"/><circle r="6"/>'),
 repeat(32,i=>'<path transform="rotate('+i*11.25+')" d="M0 -9 Q-5 -22 0 -'+(i%2?34:48)+' Q5 -22 0 -9"/>')
];
chapters.forEach((c,i)=>{
const tag=c.querySelector('.tag');
tag.insertAdjacentHTML('beforebegin','<svg class="seal" aria-hidden="true" viewBox="-54 -54 108 108" fill="none" stroke="currentColor" stroke-width="1.25">'+motifs[i]+'</svg>');
c.querySelectorAll('.seal path,.seal ellipse').forEach(el=>el.setAttribute('pathLength','1'));
const story=tag.parentElement;
function tilt(e){if(reduced)return;const box=story.getBoundingClientRect();story.style.setProperty('--tilt',((e.clientX-box.x)/box.width-.5)*85+'deg')}
story.onpointermove=story.onpointerdown=tilt;
story.onpointerleave=story.onpointerup=()=>story.style.setProperty('--tilt','0deg');
});


