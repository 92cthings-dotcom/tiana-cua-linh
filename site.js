const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const nav=one('#nav'),toggle=one('#toggle'),dialog=one('dialog');
function menu(open){nav.hidden=!open;toggle.setAttribute('aria-expanded',String(open))}
toggle.onclick=()=>menu(nav.hidden);
document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden){menu(false);toggle.focus()}});
const links=all('nav a'),sections=all('.chapter');
function update(){
 const max=document.documentElement.scrollHeight-innerHeight;
 one('#progress').style.width=Math.min(100,100*scrollY/Math.max(1,max))+'%';
 let idx=sections.reduce((prev,x,i)=>x.getBoundingClientRect().top<innerHeight*.35?i:prev,-1);
 if(scrollY>=max-3)idx=sections.length-1;
 links.forEach((a,i)=>{if(i===idx)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);addEventListener('load',update);update();
all('.filters').forEach(f=>{
 const items=Array.from(f.nextElementSibling.children),buttons=Array.from(f.children);
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  items.forEach((row,j)=>{row.hidden=i!==0&&i!==j+1;if(i===j+1)row.open=true});
  update()
 });
});
const exp=one('#expand'),rows=all('details');
function state(){exp.textContent=rows.every(d=>d.open)?'Thu gọn diễn giải':'Mở toàn bộ diễn giải';update()}
rows.forEach(d=>d.addEventListener('toggle',state));
exp.onclick=()=>{const open=!rows.every(d=>d.open);all('.filters button:first-child').forEach(b=>b.click());rows.forEach(d=>d.open=open);state();sections[0].scrollIntoView()};
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}));
 all('.intro,.gallery,.wide').forEach(el=>io.observe(el))
}
const groups=all('.switch button');
groups.forEach(b=>b.onclick=()=>{
 groups.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 all('.album article').forEach(a=>a.hidden=b.dataset.group!=='all'&&a.id!=='gallery-'+b.dataset.group);
 update();
});
let photos=[],pos=0;
function displayPhoto(index){
 pos=(index+photos.length)%photos.length;
 const source=photos[pos].querySelector('img'),img=one('dialog img');
 img.style.filter=getComputedStyle(source).filter;img.src=source.src;img.alt=source.alt;one('#caption').textContent=source.alt;
}
all('.photo').forEach(b=>b.onclick=()=>{
 photos=Array.from(b.closest('section').querySelectorAll('.photo')).filter(x=>!x.closest('[hidden]'));
 displayPhoto(photos.indexOf(b));dialog.showModal()
});
one('#close').onclick=()=>dialog.close();
one('#next').onclick=()=>displayPhoto(pos+1);
one('#back').onclick=()=>displayPhoto(pos-1);
dialog.onkeydown=e=>{if(e.key==='ArrowRight')displayPhoto(pos+1);if(e.key==='ArrowLeft')displayPhoto(pos-1)};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('enter');reveal.unobserve(e.target)}
 }),{threshold:.06});
 all('.label,.collection .photo,.royal').forEach(x=>reveal.observe(x))
}
