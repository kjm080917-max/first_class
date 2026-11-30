// HANS 브랜드 스토리 페이지 인터랙션
const header=document.querySelector('.site-header');
const toggle=document.querySelector('.site-header__toggle');
if(header&&toggle){
  const setMenu=open=>{
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');
    header.classList.toggle('is-open',open);
  };
  toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
  document.querySelectorAll('.site-nav a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',event=>{if(event.key==='Escape')setMenu(false)});
}

// 스크롤 위치에 도달한 연혁과 섹션을 DOM 순서대로 표시
const revealItems=[...document.querySelectorAll('.brand-page [data-reveal]')];
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  revealItems.forEach((item,index)=>item.style.setProperty('--reveal-delay',`${Math.min(index%5,4)*90}ms`));
  const revealObserver=new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.12,rootMargin:'0px 0px -8% 0px'});
  revealItems.forEach(item=>revealObserver.observe(item));
}else{
  revealItems.forEach(item=>item.classList.add('is-visible'));
}

const topButton=document.querySelector('.to-top');
if(topButton){
  const updateTop=()=>topButton.classList.toggle('is-show',window.scrollY>600);
  window.addEventListener('scroll',updateTop,{passive:true});
  updateTop();
  topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
}
