// HANS 브랜드 스토리 페이지 인터랙션
const header=document.querySelector('.site-header');
const toggle=document.querySelector('.site-header__toggle');
if(header&&toggle){
 const setMenu=open=>{toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');header.classList.toggle('is-open',open)};
 toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
 document.querySelectorAll('.site-nav a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
}
const topButton=document.querySelector('.to-top');
if(topButton){
 const updateTop=()=>topButton.classList.toggle('is-show',window.scrollY>600);
 window.addEventListener('scroll',updateTop,{passive:true});updateTop();
 topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
}