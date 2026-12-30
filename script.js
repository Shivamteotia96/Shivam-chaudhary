const toggle=document.querySelector(".nav-toggle"),menu=document.querySelector(".menu");
if(toggle && menu){
  const close=()=>{menu.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open menu")};
  toggle.addEventListener("click",()=>{const open=menu.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close menu":"Open menu")});
  menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
  const links=[...menu.querySelectorAll('a[href^="#"]')],sections=[...document.querySelectorAll("main section[id]")];
  if(sections.length){
    function update(){let current=sections[0].id;for(const s of sections){if(s.getBoundingClientRect().top<=140)current=s.id}if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)current=sections.at(-1).id;links.forEach(a=>{const active=a.hash==="#"+current;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")})}
    addEventListener("scroll",update,{passive:true});addEventListener("resize",update);update();
  }
}
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
