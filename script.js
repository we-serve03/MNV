const navToggle=document.querySelector(".nav-toggle");
const navMenu=document.querySelector(".nav-menu");
const navLinks=document.querySelectorAll(".nav-menu a[href^='#']");
const revealItems=document.querySelectorAll(".reveal");
const serviceButtons=document.querySelectorAll(".service-book");
const rippleTargets=document.querySelectorAll(".ripple-target");
const year=document.getElementById("year");

if(year){year.textContent=new Date().getFullYear();}

if(navToggle&&navMenu){
  navToggle.addEventListener("click",()=>{
    const expanded=navToggle.getAttribute("aria-expanded")==="true";
    navToggle.setAttribute("aria-expanded",String(!expanded));
    navMenu.classList.toggle("is-open",!expanded);
  });
}

navLinks.forEach((link)=>{
  link.addEventListener("click",()=>{
    if(navToggle&&navMenu){
      navToggle.setAttribute("aria-expanded","false");
      navMenu.classList.remove("is-open");
    }
  });
});

document.addEventListener("click",(event)=>{
  if(!navMenu||!navToggle){return;}
  if(window.innerWidth>=980){return;}
  const target=event.target;
  if(target instanceof Node&&!navMenu.contains(target)&&!navToggle.contains(target)){
    navToggle.setAttribute("aria-expanded","false");
    navMenu.classList.remove("is-open");
  }
});

if("IntersectionObserver"in window){
  const revealObserver=new IntersectionObserver((entries,observer)=>{
    entries.forEach((entry)=>{
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.18,rootMargin:"0px 0px -40px"});
  revealItems.forEach((item)=>revealObserver.observe(item));
}else{
  revealItems.forEach((item)=>item.classList.add("is-visible"));
}

serviceButtons.forEach((button)=>{
  button.addEventListener("click",(event)=>{
    const service=button.getAttribute("data-service")||"massage session";
    const message=`Hello,\nI would like to book a\n${service}\n\nPlease let me know the available slots.`;
    button.href=`https://wa.me/919380943401?text=${encodeURIComponent(message)}`;
  });
});

rippleTargets.forEach((target)=>{
  target.addEventListener("click",(event)=>{
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){return;}
    const rect=target.getBoundingClientRect();
    const ripple=document.createElement("span");
    const size=Math.max(rect.width,rect.height);
    ripple.className="ripple";
    ripple.style.width=`${size}px`;
    ripple.style.height=`${size}px`;
    ripple.style.left=`${event.clientX-rect.left-size/2}px`;
    ripple.style.top=`${event.clientY-rect.top-size/2}px`;
    target.appendChild(ripple);
    ripple.addEventListener("animationend",()=>ripple.remove(),{once:true});
  });
});
