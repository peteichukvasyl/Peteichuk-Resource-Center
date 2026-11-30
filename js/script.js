/* Плавний паралакс верхньої частини, форми та FAQ */
document.addEventListener("DOMContentLoaded",function(){
const parallaxElements=document.querySelectorAll(".parallax-bg,.form-parallax-bg,.faq-parallax-bg");
if(!parallaxElements.length||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
let ticking=false;
parallaxElements.forEach(function(parallax){
parallax.style.transition="transform 0.35s ease-out";
});
function updateParallax(){
const scrollTop=window.pageYOffset||document.documentElement.scrollTop;
const viewportHeight=window.innerHeight;
parallaxElements.forEach(function(parallax){
const section=parallax.closest(".top_content_paralax_img,.form-out,.accordion-faq")||parallax.parentElement;
if(!section)return;
const rect=section.getBoundingClientRect();
if(rect.bottom<-150||rect.top>viewportHeight+150)return;
const sectionTop=rect.top+scrollTop;
const offset=(scrollTop-sectionTop)*0.10;
const limitedOffset=Math.max(-45,Math.min(45,offset));
if(section.classList.contains("top_content_paralax_img")){
section.style.setProperty("--parallax-y",limitedOffset+"px");
}else{
parallax.style.transform="translate3d(0,"+limitedOffset+"px,0)";
}
});
ticking=false;
}
function requestParallax(){
if(!ticking){
window.requestAnimationFrame(updateParallax);
ticking=true;
}
}
window.addEventListener("scroll",requestParallax,{passive:true});
window.addEventListener("resize",requestParallax,{passive:true});
updateParallax();
});
// Печиво і Конфіденційність
const TERMS_KEY="peteichuk_terms_accepted";
const COOKIES_KEY="peteichuk_cookie_consent";
let activeModal=null;
let lastModalTrigger=null;
let siteAccessAllowed=false;
let accessBlockListenersInitialized=false;
function getTermsAccepted(){
try{
const terms=JSON.parse(localStorage.getItem(TERMS_KEY)||"null");
return Boolean(terms&&terms.accepted===true);
}catch(error){
return false;
}
}
function getCookieConsent(){
try{
return JSON.parse(localStorage.getItem(COOKIES_KEY)||"null");
}catch(error){
return null;
}
}
function isConsentModalTarget(target){
if(!target)return false;
const termsModal=document.getElementById("customModalWrapper");
const privacyModal=document.getElementById("privacyModal");
const filesModal=document.getElementById("filesModal");
return Boolean(
(termsModal&&termsModal.contains(target))||
(privacyModal&&privacyModal.contains(target))||
(filesModal&&filesModal.contains(target))
);
}
function blockPageInteraction(event){
if(siteAccessAllowed||isConsentModalTarget(event.target))return;
event.preventDefault();
event.stopPropagation();
if(event.stopImmediatePropagation)event.stopImmediatePropagation();
}
function blockPageKeyboard(event){
if(siteAccessAllowed||isConsentModalTarget(event.target))return;
event.preventDefault();
event.stopPropagation();
if(event.stopImmediatePropagation)event.stopImmediatePropagation();
}


//Історія
document.addEventListener("DOMContentLoaded",()=>{
const historySection=document.querySelector(".platform-history");
if(!historySection)return;
const chapters=historySection.querySelectorAll(".platform-history__chapter");
chapters.forEach((chapter,index)=>{
chapter.style.opacity="0";
chapter.style.transform="translateY(12px)";
chapter.style.transition="opacity .5s ease,transform .5s ease";
chapter.style.transitionDelay=`${index*100}ms`;
});
if("IntersectionObserver" in window){
const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
chapters.forEach(chapter=>{
chapter.style.opacity="1";
chapter.style.transform="translateY(0)";
});
observer.unobserve(entry.target);
}
});
},{threshold:.15});
observer.observe(historySection);
}else{
chapters.forEach(chapter=>{
chapter.style.opacity="1";
chapter.style.transform="translateY(0)";
});
}
});

//00
document.addEventListener("DOMContentLoaded",()=>{const cards=document.querySelectorAll(".story-card");
    if(!cards.length)return;cards.forEach((card,index)=>{card.style.opacity="0";card.style.transform="translateY(25px)";card.style.transition=`opacity .7s ease ${index*.15}s,transform .7s ease ${index*.15}s`});const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.style.opacity="1";entry.target.style.transform="translateY(0)";observer.unobserve(entry.target)}})},{threshold:.15});cards.forEach(card=>observer.observe(card));
        const links=document.querySelectorAll(".story-read-link");links.forEach(link=>{link.addEventListener("mouseenter",()=>{link.style.color="#0b2b55"});link.addEventListener("mouseleave",()=>{link.style.color="#123b70"})});});


function setupAccessBlockListeners(){
if(accessBlockListenersInitialized)return;
accessBlockListenersInitialized=true;
document.addEventListener("click",blockPageInteraction,true);
document.addEventListener("mousedown",blockPageInteraction,true);
document.addEventListener("mouseup",blockPageInteraction,true);
document.addEventListener("pointerdown",blockPageInteraction,true);
document.addEventListener("pointerup",blockPageInteraction,true);
document.addEventListener("dblclick",blockPageInteraction,true);
document.addEventListener("touchstart",blockPageInteraction,{capture:true,passive:false});
document.addEventListener("touchmove",blockPageInteraction,{capture:true,passive:false});
document.addEventListener("touchend",blockPageInteraction,{capture:true,passive:false});
document.addEventListener("contextmenu",blockPageInteraction,true);
document.addEventListener("selectstart",blockPageInteraction,true);
document.addEventListener("dragstart",blockPageInteraction,true);
document.addEventListener("keydown",blockPageKeyboard,true);
document.addEventListener("keyup",blockPageKeyboard,true);
window.addEventListener("wheel",blockPageInteraction,{capture:true,passive:false});
}
function removeAccessBlockListeners(){
if(!accessBlockListenersInitialized)return;
document.removeEventListener("click",blockPageInteraction,true);
document.removeEventListener("mousedown",blockPageInteraction,true);
document.removeEventListener("mouseup",blockPageInteraction,true);
document.removeEventListener("pointerdown",blockPageInteraction,true);
document.removeEventListener("pointerup",blockPageInteraction,true);
document.removeEventListener("dblclick",blockPageInteraction,true);
document.removeEventListener("touchstart",blockPageInteraction,true);
document.removeEventListener("touchmove",blockPageInteraction,true);
document.removeEventListener("touchend",blockPageInteraction,true);
document.removeEventListener("contextmenu",blockPageInteraction,true);
document.removeEventListener("selectstart",blockPageInteraction,true);
document.removeEventListener("dragstart",blockPageInteraction,true);
document.removeEventListener("keydown",blockPageKeyboard,true);
document.removeEventListener("keyup",blockPageKeyboard,true);
window.removeEventListener("wheel",blockPageInteraction,true);
accessBlockListenersInitialized=false;
}
function closeAllConsentModals(){
document.querySelectorAll("#customModalWrapper,#privacyModal,#filesModal").forEach(function(modal){
modal.classList.remove("active");
modal.setAttribute("aria-hidden","true");
});
activeModal=null;
}
function focusModalControl(modal){
if(!modal)return;
const control=modal.querySelector('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled])');
if(control)setTimeout(function(){control.focus();},0);
}
function showTermsModal(){
const terms=document.getElementById("customModalWrapper");
if(!terms)return;
closeAllConsentModals();
terms.classList.add("active");
terms.setAttribute("aria-hidden","false");
activeModal=terms;
document.body.classList.add("modal-open");
const closeButton=terms.querySelector("[data-modal-close]");
if(closeButton)closeButton.style.display="none";
focusModalControl(terms);
}
function blockSiteAccess(){
siteAccessAllowed=false;
document.documentElement.classList.add("site-access-blocked");
document.body.classList.add("site-access-blocked");
document.body.style.overflow="hidden";
setupAccessBlockListeners();
const blocker=document.getElementById("siteAccessBlocker");
if(blocker)blocker.classList.add("active");
showTermsModal();
}
function allowSiteAccess(){
siteAccessAllowed=true;
document.documentElement.classList.remove("site-access-blocked");
document.body.classList.remove("site-access-blocked");
document.body.style.overflow="";
removeAccessBlockListeners();
const blocker=document.getElementById("siteAccessBlocker");
if(blocker)blocker.classList.remove("active");
document.querySelectorAll("#customModalWrapper,#privacyModal,#filesModal").forEach(function(modal){
const closeButton=modal.querySelector("[data-modal-close]");
if(closeButton)closeButton.style.display="";
modal.classList.remove("active");
modal.setAttribute("aria-hidden","true");
});
activeModal=null;
document.body.classList.remove("modal-open");
}
function customAcceptTerms(){
localStorage.setItem(TERMS_KEY,JSON.stringify({
accepted:true,
createdAt:new Date().toISOString()
}));
allowSiteAccess();
}
function customDenyAccess(){
localStorage.setItem(TERMS_KEY,JSON.stringify({
accepted:false,
createdAt:new Date().toISOString()
}));
blockSiteAccess();
}
function openModal(modalId){
const allowedBeforeConsent=["customModalWrapper","privacyModal","filesModal"];
if(!siteAccessAllowed&&!allowedBeforeConsent.includes(modalId))return;
const modal=document.getElementById(modalId);
if(!modal)return;
if(activeModal&&activeModal!==modal){
activeModal.classList.remove("active");
activeModal.setAttribute("aria-hidden","true");
}
lastModalTrigger=document.activeElement;
modal.classList.add("active");
modal.setAttribute("aria-hidden","false");
document.body.classList.add("modal-open");
activeModal=modal;
const closeButton=modal.querySelector("[data-modal-close]");
if(closeButton){
if(!siteAccessAllowed){
closeButton.style.display="none";
}else{
closeButton.style.display="";
}
}
focusModalControl(modal);
}
function closeModal(modal){
if(!modal)return;
if(!siteAccessAllowed){
if(["customModalWrapper","privacyModal","filesModal"].includes(modal.id)){
showTermsModal();
}
return;
}
modal.classList.remove("active");
modal.setAttribute("aria-hidden","true");
if(activeModal===modal){
activeModal=null;
if(!document.querySelector("[data-modal].active")){
document.body.classList.remove("modal-open");
}
if(lastModalTrigger&&typeof lastModalTrigger.focus==="function"){
lastModalTrigger.focus();
}
}
}
document.querySelectorAll("[data-modal-open]").forEach(function(trigger){
trigger.addEventListener("click",function(event){
const modalId=trigger.dataset.modalOpen;
if(!siteAccessAllowed&&!["customModalWrapper","privacyModal","filesModal"].includes(modalId)){
event.preventDefault();
event.stopPropagation();
return;
}
event.preventDefault();
event.stopPropagation();
openModal(modalId);
});
});
document.querySelectorAll("[data-modal-close]").forEach(function(button){
button.addEventListener("click",function(event){
event.preventDefault();
event.stopPropagation();
const modal=button.closest("[data-modal]");
if(!modal)return;
closeModal(modal);
});
});
document.querySelectorAll("[data-modal]").forEach(function(modal){
modal.addEventListener("click",function(event){
if(event.target!==modal)return;
if(!siteAccessAllowed){
if(["customModalWrapper","privacyModal","filesModal"].includes(modal.id)){
showTermsModal();
}
return;
}
closeModal(modal);
});
});
document.addEventListener("keydown",function(event){
if(!siteAccessAllowed){
if(isConsentModalTarget(event.target))return;
event.preventDefault();
event.stopPropagation();
if(event.stopImmediatePropagation)event.stopImmediatePropagation();
return;
}
if(event.key==="Escape"&&activeModal)closeModal(activeModal);
});
//Це до кнопки скролу
document.addEventListener("DOMContentLoaded",function(){
const scrollBtn=document.getElementById("scrollTopBtn");
if(!scrollBtn)return;
const icon=scrollBtn.querySelector("i");
const label=scrollBtn.querySelector(".scroll-btn-label");
let ticking=false;
function updateScrollButton(){
const scrollTop=window.pageYOffset||document.documentElement.scrollTop;
const documentHeight=document.documentElement.scrollHeight;
const windowHeight=window.innerHeight;
const maxScroll=documentHeight-windowHeight;
if(maxScroll<=100){
scrollBtn.classList.remove("show");
ticking=false;
return;
}
scrollBtn.classList.add("show");
if(scrollTop<maxScroll/2){
icon.className="fa fa-angle-down";
label.textContent="ВНИЗ";
scrollBtn.classList.remove("change");
scrollBtn.title="Вниз";
scrollBtn.setAttribute("aria-label","Перейти вниз");
}else{
icon.className="fa fa-angle-up";
label.textContent="ВГОРУ";
scrollBtn.classList.add("change");
scrollBtn.title="Вгору";
scrollBtn.setAttribute("aria-label","Повернутися вгору");
}
ticking=false;
}
window.addEventListener("scroll",function(){
if(!ticking){
window.requestAnimationFrame(updateScrollButton);
ticking=true;
}
},{passive:true});
scrollBtn.addEventListener("click",function(){
if(!siteAccessAllowed)return;
const scrollTop=window.pageYOffset||document.documentElement.scrollTop;
const documentHeight=document.documentElement.scrollHeight;
const windowHeight=window.innerHeight;
const maxScroll=documentHeight-windowHeight;
if(scrollTop<maxScroll/2){
window.scrollTo({top:maxScroll,behavior:"smooth"});
}else{
window.scrollTo({top:0,behavior:"smooth"});
}
});
window.addEventListener("resize",updateScrollButton,{passive:true});
updateScrollButton();
});
//Це до верхньої адресної форми
document.addEventListener("DOMContentLoaded",function(){
const header=document.getElementById("siteHeader");
if(!header)return;
let lastScrollTop=window.pageYOffset||document.documentElement.scrollTop;
let ticking=false;
function updateHeader(){
const currentScroll=window.pageYOffset||document.documentElement.scrollTop;
if(currentScroll<=10){
header.classList.remove("header-hidden");
}else if(currentScroll>lastScrollTop+3){
header.classList.add("header-hidden");
}else if(currentScroll<lastScrollTop-3){
header.classList.remove("header-hidden");
}
lastScrollTop=Math.max(currentScroll,0);
ticking=false;
}
window.addEventListener("scroll",function(){
if(!ticking){
window.requestAnimationFrame(updateHeader);
ticking=true;
}
},{passive:true});
});
//Це до навігаційної панельки
document.addEventListener("DOMContentLoaded",function(){
const burger=document.getElementById("burger");
const menu=document.getElementById("menu");
if(!burger||!menu)return;
const links=menu.querySelectorAll("a");
const media=window.matchMedia("(max-width:900px)");
function toggleMenu(){
if(!siteAccessAllowed)return;
const active=burger.classList.toggle("active");
menu.classList.toggle("active");
burger.setAttribute("aria-expanded",active);
}
function resetMenu(){
if(!media.matches){
burger.classList.remove("active");
menu.classList.remove("active");
burger.setAttribute("aria-expanded","false");
}
}
burger.addEventListener("click",toggleMenu);
links.forEach(function(link){
link.addEventListener("click",function(){
if(!siteAccessAllowed)return;
burger.classList.remove("active");
menu.classList.remove("active");
burger.setAttribute("aria-expanded","false");
});
});
media.addEventListener("change",resetMenu);
});
//Це залишок адресної форми
document.querySelectorAll(".copy-btn").forEach(function(button){
button.addEventListener("click",function(){
if(!siteAccessAllowed)return;
const text=this.dataset.copy;
navigator.clipboard.writeText(text).then(function(){
button.classList.add("copied");
button.innerHTML='<i class="fa fa-check"></i>';
setTimeout(function(){
button.classList.remove("copied");
button.innerHTML='<i class="fa fa-copy"></i>';
},1500);
}).catch(function(){
const area=document.createElement("textarea");
area.value=text;
document.body.appendChild(area);
area.select();
document.execCommand("copy");
area.remove();
button.classList.add("copied");
button.innerHTML='<i class="fa fa-check"></i>';
setTimeout(function(){
button.classList.remove("copied");
button.innerHTML='<i class="fa fa-copy"></i>';
},1500);
});
});
});
//Це до каруселі послуг
document.addEventListener("DOMContentLoaded",function(){
const carousel=document.getElementById("carousel");
const prev=document.querySelector(".carousel-btn.prev");
const next=document.querySelector(".carousel-btn.next");
if(!carousel||!prev||!next)return;
function getScrollAmount(){
const item=carousel.querySelector(".item");
if(!item)return 0;
const gap=parseFloat(getComputedStyle(carousel).gap)||0;
return item.getBoundingClientRect().width+gap;
}
function updateButtons(){
const maxScroll=carousel.scrollWidth-carousel.clientWidth;
prev.disabled=carousel.scrollLeft<=2;
next.disabled=carousel.scrollLeft>=maxScroll-2;
}
function moveNext(){
if(!siteAccessAllowed)return;
const amount=getScrollAmount();
const maxScroll=carousel.scrollWidth-carousel.clientWidth;
if(maxScroll<=0)return;
if(carousel.scrollLeft>=maxScroll-2){
carousel.scrollTo({left:0,behavior:"smooth"});
}else{
carousel.scrollBy({left:amount,behavior:"smooth"});
}
}
function movePrev(){
if(!siteAccessAllowed)return;
const amount=getScrollAmount();
const maxScroll=carousel.scrollWidth-carousel.clientWidth;
if(maxScroll<=0)return;
if(carousel.scrollLeft<=2){
carousel.scrollTo({left:maxScroll,behavior:"smooth"});
}else{
carousel.scrollBy({left:-amount,behavior:"smooth"});
}
}
let autoPlay;
function startAutoPlay(){
clearInterval(autoPlay);
if(!siteAccessAllowed)return;
autoPlay=setInterval(function(){moveNext();},4000);
}
function pauseAutoPlay(){
clearInterval(autoPlay);
}
prev.addEventListener("click",function(){
if(!siteAccessAllowed)return;
movePrev();
pauseAutoPlay();
startAutoPlay();
});
next.addEventListener("click",function(){
if(!siteAccessAllowed)return;
moveNext();
pauseAutoPlay();
startAutoPlay();
});
carousel.addEventListener("scroll",updateButtons,{passive:true});
window.addEventListener("resize",updateButtons);
carousel.addEventListener("mouseenter",pauseAutoPlay);
carousel.addEventListener("mouseleave",startAutoPlay);
carousel.addEventListener("touchstart",pauseAutoPlay,{passive:true});
carousel.addEventListener("touchend",startAutoPlay,{passive:true});
carousel.addEventListener("touchcancel",startAutoPlay,{passive:true});
document.addEventListener("visibilitychange",function(){
if(document.hidden)pauseAutoPlay();
else startAutoPlay();
});
updateButtons();
startAutoPlay();
});
//Це до перегляду послуг
document.addEventListener("DOMContentLoaded",function(){
const modal=document.getElementById("serviceModal");
const modalContent=modal?modal.querySelector(".service-modal-content"):null;
const modalImage=document.getElementById("serviceModalImage");
const modalTitle=document.getElementById("serviceModalTitle");
const modalDescription=document.getElementById("serviceModalDescription");
const modalClose=document.getElementById("serviceModalClose");
const modalLink=document.getElementById("serviceModalLink");
const items=document.querySelectorAll(".carousel .item");
const zoomIn=document.getElementById("zoomIn");
const zoomOut=document.getElementById("zoomOut");
const zoomReset=document.getElementById("zoomReset");
const zoomValue=document.getElementById("zoomValue");
if(!modal||!modalContent||!modalImage||!modalClose)return;
let scale=1;
let translateX=0;
let translateY=0;
let startX=0;
let startY=0;
let startTranslateX=0;
let startTranslateY=0;
let dragging=false;
function updateZoom(){
modalImage.style.transform="translate3d("+translateX+"px,"+translateY+"px,0) scale("+scale+")";
if(zoomValue)zoomValue.textContent=Math.round(scale*100)+"%";
if(zoomOut)zoomOut.disabled=scale<=1;
if(zoomIn)zoomIn.disabled=scale>=3;
if(zoomReset)zoomReset.disabled=scale===1&&translateX===0&&translateY===0;
modalImage.style.cursor=scale>1?"grab":"zoom-in";
}
function resetZoom(){
scale=1;
translateX=0;
translateY=0;
updateZoom();
}
function setZoom(value){
scale=Math.min(3,Math.max(1,value));
if(scale===1){
translateX=0;
translateY=0;
}
updateZoom();
}
function openServiceModal(item){
if(!siteAccessAllowed)return;
const image=item.querySelector("img");
if(!image)return;
modalImage.src=image.src;
modalImage.alt=image.alt||"";
if(modalTitle)modalTitle.textContent=item.dataset.title||image.alt||"";
if(modalDescription)modalDescription.textContent=item.dataset.description||"";
resetZoom();
modal.classList.add("active");
modal.setAttribute("aria-hidden","false");
document.body.style.overflow="hidden";
}
function closeServiceModal(){
if(!siteAccessAllowed)return;
modal.classList.remove("active");
modal.setAttribute("aria-hidden","true");
document.body.style.overflow="";
resetZoom();
}
items.forEach(function(item){
item.addEventListener("click",function(event){
if(!siteAccessAllowed)return;
if(event.target.closest(".carousel-btn"))return;
openServiceModal(item);
});
});
modalClose.addEventListener("click",function(event){
if(!siteAccessAllowed)return;
event.stopPropagation();
closeServiceModal();
});
if(zoomIn){
zoomIn.addEventListener("click",function(event){
if(!siteAccessAllowed)return;
event.preventDefault();
event.stopPropagation();
setZoom(scale+.25);
});
}
if(zoomOut){
zoomOut.addEventListener("click",function(event){
if(!siteAccessAllowed)return;
event.preventDefault();
event.stopPropagation();
setZoom(scale-.25);
});
}
if(zoomReset){
zoomReset.addEventListener("click",function(event){
if(!siteAccessAllowed)return;
event.preventDefault();
event.stopPropagation();
resetZoom();
});
}
modalImage.addEventListener("dblclick",function(event){
if(!siteAccessAllowed)return;
event.preventDefault();
if(scale===1)setZoom(2);
else resetZoom();
});
modalImage.addEventListener("wheel",function(event){
if(!siteAccessAllowed)return;
event.preventDefault();
if(event.deltaY<0)setZoom(scale+.1);
else setZoom(scale-.1);
},{passive:false});
modalImage.addEventListener("pointerdown",function(event){
if(!siteAccessAllowed||scale<=1)return;
dragging=true;
startX=event.clientX;
startY=event.clientY;
startTranslateX=translateX;
startTranslateY=translateY;
modalImage.setPointerCapture(event.pointerId);
modalImage.classList.add("dragging");
});
modalImage.addEventListener("pointermove",function(event){
if(!siteAccessAllowed||!dragging)return;
translateX=startTranslateX+(event.clientX-startX);
translateY=startTranslateY+(event.clientY-startY);
updateZoom();
});
modalImage.addEventListener("pointerup",function(event){
dragging=false;
modalImage.classList.remove("dragging");
if(modalImage.hasPointerCapture(event.pointerId))modalImage.releasePointerCapture(event.pointerId);
});
modalImage.addEventListener("pointercancel",function(){
dragging=false;
modalImage.classList.remove("dragging");
});
modal.addEventListener("click",function(event){
if(!siteAccessAllowed)return;
if(event.target===modal)closeServiceModal();
});
if(modalLink){
modalLink.addEventListener("click",function(){
if(!siteAccessAllowed)return;
closeServiceModal();
});
}
document.addEventListener("keydown",function(event){
if(!siteAccessAllowed||!modal.classList.contains("active"))return;
if(event.key==="Escape"){
closeServiceModal();
return;
}
if(event.key==="+"||event.key==="="){
event.preventDefault();
setZoom(scale+.25);
}
if(event.key==="-"){
event.preventDefault();
setZoom(scale-.25);
}
if(event.key==="0"){
event.preventDefault();
setZoom(1);
}
});
updateZoom();
});
//Це до секції історії
document.addEventListener("DOMContentLoaded",function(){
const elements=document.querySelectorAll(".history_text.scroll-reveal");
if(!elements.length)return;
const observer=new IntersectionObserver(function(entries){
entries.forEach(function(entry){
if(entry.isIntersecting){
entry.target.classList.add("visible");
observer.unobserve(entry.target);
}
});
},{threshold:.15,rootMargin:"0px 0px -50px 0px"});
elements.forEach(function(element){observer.observe(element);});
});
//Це до портфоліо
document.addEventListener("DOMContentLoaded",function(){
const viewer=document.getElementById("galleryViewer");
const image=document.querySelector(".gallery-image");
const closeBtn=document.querySelector(".gallery-close");
const prevBtn=document.querySelector(".gallery-prev");
const nextBtn=document.querySelector(".gallery-next");
const scrollBar=document.querySelector(".gallery-scroll");
const counter=document.querySelector(".gallery-counter");
const title=document.querySelector(".gallery-title");
const buttons=document.querySelectorAll(".custom-btn-view");
if(!viewer||!image||!closeBtn||!prevBtn||!nextBtn)return;
const galleries={
interior:[
{src:"image/interior1.webp",title:"Інтер’єрні роботи"},
{src:"image/interior2.webp",title:"Інтер’єрні роботи"},
{src:"image/interior3.webp",title:"Інтер’єрні роботи"},
{src:"image/interior4.webp",title:"Інтер’єрні роботи"},
{src:"image/interior5.webp",title:"Інтер’єрні роботи"},
{src:"image/interior6.webp",title:"Інтер’єрні роботи"}
],
tiles:[
{src:"image/tile1.webp",title:"Облицювання"}
],
wood:[
{src:"image/carpentry1.webp",title:"Столярство"},
{src:"image/carpentry2.webp",title:"Столярство"}
],
electric:[
{src:"image/electricity1.webp",title:"Мережі"},
{src:"image/electricity2.webp",title:"Мережі"},
{src:"image/electricity3.webp",title:"Мережі"},
{src:"image/electricity4.webp",title:"Мережі"},
{src:"image/electricity5.webp",title:"Мережі"},
{src:"image/electricity10.webp",title:"Мережі"},
{src:"image/electricity11.webp",title:"Мережі"},
{src:"image/electricity12.webp",title:"Мережі"},
],
brukiwka:[
{src:"image/electricity6.webp",title:"Різне"},
{src:"image/electricity7.webp",title:"Різне"},
{src:"image/electricity13.webp",title:"Різне"},
{src:"image/electricity14.webp",title:"Різне"},
{src:"image/electricity15.webp",title:"Різне"},
{src:"image/electricity16.webp",title:"Різне"}
],
paint:[
{src:"image/caulking1.webp",title:"Оздоблення"},
{src:"image/caulking2.webp",title:"Оздоблення"},
{src:"image/caulking3.webp",title:"Оздоблення"},
{src:"image/caulking4.webp",title:"Оздоблення"}
]
};
let currentGallery=[];
let currentIndex=0;
let scale=1;
let translateX=0;
let translateY=0;
let startX=0;
let startY=0;
let startTranslateX=0;
let startTranslateY=0;
let dragging=false;
function updateImage(){
const item=currentGallery[currentIndex];
if(!item)return;
image.src=item.src;
image.alt=item.title;
if(title)title.textContent=item.title;
if(counter)counter.textContent=(currentIndex+1)+" / "+currentGallery.length;
if(scrollBar)scrollBar.style.setProperty("--gallery-progress",((currentIndex+1)/currentGallery.length*100)+"%");
resetZoom();
prevBtn.disabled=currentGallery.length<=1;
nextBtn.disabled=currentGallery.length<=1;
}
function updateZoom(){
image.style.transform="translate3d("+translateX+"px,"+translateY+"px,0) scale("+scale+")";
viewer.classList.toggle("zoomed",scale>1);
}
function resetZoom(){
scale=1;
translateX=0;
translateY=0;
updateZoom();
}
function openGallery(name){
if(!siteAccessAllowed)return;
if(!galleries[name]||!galleries[name].length)return;
currentGallery=galleries[name];
currentIndex=0;
updateImage();
viewer.classList.add("active");
viewer.setAttribute("aria-hidden","false");
document.body.style.overflow="hidden";
}
function closeGallery(){
if(!siteAccessAllowed)return;
viewer.classList.remove("active");
viewer.setAttribute("aria-hidden","true");
document.body.style.overflow="";
resetZoom();
}
function nextImage(){
if(!siteAccessAllowed||currentGallery.length<2)return;
currentIndex=(currentIndex+1)%currentGallery.length;
updateImage();
}
function prevImage(){
if(!siteAccessAllowed||currentGallery.length<2)return;
currentIndex=(currentIndex-1+currentGallery.length)%currentGallery.length;
updateImage();
}
buttons.forEach(function(button){
button.addEventListener("click",function(event){
if(!siteAccessAllowed)return;
event.preventDefault();
openGallery(button.dataset.gallery);
});
});
closeBtn.addEventListener("click",closeGallery);
nextBtn.addEventListener("click",nextImage);
prevBtn.addEventListener("click",prevImage);
viewer.addEventListener("click",function(event){
if(!siteAccessAllowed)return;
if(event.target===viewer)closeGallery();
});
image.addEventListener("dblclick",function(event){
if(!siteAccessAllowed)return;
event.preventDefault();
if(scale===1)scale=2;
else resetZoom();
updateZoom();
});
image.addEventListener("wheel",function(event){
if(!siteAccessAllowed)return;
event.preventDefault();
if(event.deltaY<0)scale=Math.min(3,scale+.15);
else scale=Math.max(1,scale-.15);
if(scale===1){
translateX=0;
translateY=0;
}
updateZoom();
},{passive:false});
image.addEventListener("pointerdown",function(event){
if(!siteAccessAllowed||scale<=1)return;
dragging=true;
startX=event.clientX;
startY=event.clientY;
startTranslateX=translateX;
startTranslateY=translateY;
image.setPointerCapture(event.pointerId);
});
image.addEventListener("pointermove",function(event){
if(!siteAccessAllowed||!dragging)return;
translateX=startTranslateX+(event.clientX-startX);
translateY=startTranslateY+(event.clientY-startY);
updateZoom();
});
image.addEventListener("pointerup",function(event){
dragging=false;
if(image.hasPointerCapture(event.pointerId))image.releasePointerCapture(event.pointerId);
});
image.addEventListener("pointercancel",function(){
dragging=false;
});
let touchStartX=0;
let touchStartY=0;
image.addEventListener("touchstart",function(event){
if(!siteAccessAllowed||event.touches.length!==1)return;
touchStartX=event.touches[0].clientX;
touchStartY=event.touches[0].clientY;
},{passive:true});
image.addEventListener("touchend",function(event){
if(!siteAccessAllowed||scale>1||event.changedTouches.length!==1)return;
const touch=event.changedTouches[0];
const diffX=touch.clientX-touchStartX;
const diffY=touch.clientY-touchStartY;
if(Math.abs(diffX)>60&&Math.abs(diffX)>Math.abs(diffY)){
if(diffX<0)nextImage();
else prevImage();
}
},{passive:true});
document.addEventListener("keydown",function(event){
if(!siteAccessAllowed||!viewer.classList.contains("active"))return;
if(event.key==="Escape"){
closeGallery();
}else if(event.key==="ArrowRight"){
nextImage();
}else if(event.key==="ArrowLeft"){
prevImage();
}else if(event.key==="+"||event.key==="="){
scale=Math.min(3,scale+.25);
updateZoom();
}else if(event.key==="-"){
scale=Math.max(1,scale-.25);
if(scale===1){
translateX=0;
translateY=0;
}
updateZoom();
}else if(event.key==="0"){
resetZoom();
}
});
});
//Це до секції підтримки
document.addEventListener("DOMContentLoaded",function(){
const items=document.querySelectorAll(".accordion-item");
if(!items.length)return;
function closeItem(item){
const link=item.querySelector(".accordion-link");
item.classList.remove("active");
if(link){
link.classList.remove("active");
link.setAttribute("aria-expanded","false");
}
}
function openItem(item){
const link=item.querySelector(".accordion-link");
items.forEach(function(other){
if(other!==item)closeItem(other);
});
item.classList.add("active");
if(link){
link.classList.add("active");
link.setAttribute("aria-expanded","true");
}
}
items.forEach(function(item){
const link=item.querySelector(".accordion-link");
if(!link)return;
link.addEventListener("click",function(event){
if(!siteAccessAllowed)return;
event.preventDefault();
const isActive=item.classList.contains("active");
if(isActive)closeItem(item);
else openItem(item);
});
});
});
//Це до команди
document.addEventListener("DOMContentLoaded",function(){
const cards=document.querySelectorAll(".cards_wrapper .card");
if(!cards.length)return;
cards.forEach(function(card,index){
card.classList.add("team-reveal");
card.style.setProperty("--team-delay",index*.12+"s");
});
const observer=new IntersectionObserver(function(entries){
entries.forEach(function(entry){
if(entry.isIntersecting){
entry.target.classList.add("visible");
observer.unobserve(entry.target);
}
});
},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
cards.forEach(function(card){observer.observe(card);});
});
//Це до нижнього колонтитула
document.addEventListener("DOMContentLoaded",function(){
const year=document.getElementById("footerYear");
if(year)year.textContent=new Date().getFullYear();
const track=document.getElementById("track");
if(track){
const partners=Array.from(track.children);
if(partners.length>=2){
partners.forEach(function(partner){
track.appendChild(partner.cloneNode(true));
});
}
}
});
// Підключення згоди та локального зберігання
document.addEventListener("DOMContentLoaded",function(){
if(getTermsAccepted()){
allowSiteAccess();
}else{
blockSiteAccess();
}
});
// Керування cookie
function openCookies(){
const analytics=document.getElementById("cookie-analytics");
const marketing=document.getElementById("cookie-marketing");
const consent=getCookieConsent();
if(analytics)analytics.checked=Boolean(consent&&consent.analytics===true);
if(marketing)marketing.checked=Boolean(consent&&consent.marketing===true);
openModal("filesModal");
}
function saveCookies(){
if(!siteAccessAllowed)return;
const analytics=document.getElementById("cookie-analytics");
const marketing=document.getElementById("cookie-marketing");
const consent={
necessary:true,
analytics:Boolean(analytics&&analytics.checked),
marketing:Boolean(marketing&&marketing.checked),
savedAt:new Date().toISOString()
};
localStorage.setItem(COOKIES_KEY,JSON.stringify(consent));
closeModal(document.getElementById("filesModal"));
}
function declineCookies(){
if(!siteAccessAllowed)return;
const consent={
necessary:true,
analytics:false,
marketing:false,
savedAt:new Date().toISOString()
};
localStorage.setItem(COOKIES_KEY,JSON.stringify(consent));
const analytics=document.getElementById("cookie-analytics");
const marketing=document.getElementById("cookie-marketing");
if(analytics)analytics.checked=false;
if(marketing)marketing.checked=false;
closeModal(document.getElementById("filesModal"));
}
// Панель авторизованого користувача
document.addEventListener("DOMContentLoaded",function(){
const account=document.getElementById("navbarAccount");
const toggle=document.getElementById("navbarAccountToggle");
const menu=document.getElementById("navbarAccountMenu");
const logout=document.getElementById("navbarAccountLogout");
const avatar=document.getElementById("navbarAccountAvatar");
const avatarPlaceholder=document.getElementById("navbarAccountAvatarPlaceholder");
const menuAvatar=document.getElementById("navbarAccountMenuAvatar");
const name=document.getElementById("navbarAccountName");
const menuName=document.getElementById("navbarAccountMenuName");
const menuEmail=document.getElementById("navbarAccountMenuEmail");
if(!account||!toggle||!menu)return;
const SESSION_KEY="peteichuk_session";
const USERS_KEY="peteichuk_users";
function getSession(){
try{
return JSON.parse(localStorage.getItem(SESSION_KEY)||"null");
}catch(error){
return null;
}
}
function getUsers(){
try{
const users=JSON.parse(localStorage.getItem(USERS_KEY)||"[]");
return Array.isArray(users)?users:[];
}catch(error){
return [];
}
}
function getCurrentUser(){
const session=getSession();
if(!session||!session.userId)return null;
const users=getUsers();
return users.find(function(user){
return String(user.id)===String(session.userId);
})||null;
}
function getUserName(user){
if(!user)return"Користувач";
return user.name||
user.fullName||
[user.firstName,user.lastName].filter(Boolean).join(" ")||
[user.first_name,user.last_name].filter(Boolean).join(" ")||
user.email||
"Користувач";
}
function getUserEmail(user){
if(!user)return"—";
return user.email||user.emailAddress||"—";
}
function getUserAvatar(user){
if(!user)return"";
return user.avatar||
user.avatarUrl||
user.photo||
user.photoUrl||
user.profileImage||
user.profileImageUrl||
"";
}
function setAvatar(imageElement,placeholder,src,nameText){
if(!imageElement||!placeholder)return;
if(src){
imageElement.src=src;
imageElement.alt="Фото профілю — "+nameText;
imageElement.classList.add("active");
placeholder.classList.add("hidden");
imageElement.onerror=function(){
imageElement.classList.remove("active");
placeholder.classList.remove("hidden");
};
}else{
imageElement.removeAttribute("src");
imageElement.classList.remove("active");
placeholder.classList.remove("hidden");
}
}
function renderAccount(){
const user=getCurrentUser();
if(!user){
account.classList.remove("active","open");
account.setAttribute("aria-hidden","true");
toggle.setAttribute("aria-expanded","false");
return;
}
const userName=getUserName(user);
const userEmail=getUserEmail(user);
const userAvatar=getUserAvatar(user);
name.textContent=userName;
menuName.textContent=userName;
menuEmail.textContent=userEmail;
setAvatar(avatar,avatarPlaceholder,userAvatar,userName);
if(menuAvatar){
if(userAvatar){
menuAvatar.src=userAvatar;
menuAvatar.alt="Фото профілю — "+userName;
menuAvatar.style.display="block";
menuAvatar.onerror=function(){
menuAvatar.style.display="none";
};
}else{
menuAvatar.removeAttribute("src");
menuAvatar.style.display="none";
}
}
account.classList.add("active");
account.setAttribute("aria-hidden","false");
}
function closeAccountMenu(){
account.classList.remove("open");
toggle.setAttribute("aria-expanded","false");
}
toggle.addEventListener("click",function(event){
if(!siteAccessAllowed)return;
event.preventDefault();
event.stopPropagation();
const isOpen=account.classList.toggle("open");
toggle.setAttribute("aria-expanded",isOpen?"true":"false");
});
menu.addEventListener("click",function(event){
event.stopPropagation();
});
document.addEventListener("click",function(event){
if(!account.contains(event.target))closeAccountMenu();
});
document.addEventListener("keydown",function(event){
if(event.key==="Escape")closeAccountMenu();
});
if(logout){
logout.addEventListener("click",function(){
if(!siteAccessAllowed)return;
localStorage.removeItem(SESSION_KEY);
closeAccountMenu();
renderAccount();
window.location.reload();
});
}
window.addEventListener("storage",function(event){
if(event.key===SESSION_KEY||event.key===USERS_KEY)renderAccount();
});
renderAccount();
});
function updateNavbarAccountLayout(){
const navbar=document.getElementById("navbar");
const account=document.getElementById("navbarAccount");
if(!navbar||!account)return;
navbar.classList.toggle("has-account",account.classList.contains("active"));
}







document.addEventListener("DOMContentLoaded",function(){
const hub=document.getElementById("resourceHub");
if(!hub)return;
const searchInput=hub.querySelector("#hubSearchInput");
const categoryButtons=hub.querySelectorAll(".hub-category");
const cards=Array.from(hub.querySelectorAll(".hub-card"));
const sections=Array.from(hub.querySelectorAll(".hub-resource-section"));
const emptyMessage=hub.querySelector("#hubEmpty");
const STORAGE_KEY="peteichukHubFavorites";
let activeCategory="all";
let favorites=new Set();
try{
const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]");
if(Array.isArray(saved))favorites=new Set(saved.filter(id=>typeof id==="string"));
}catch(error){
favorites=new Set();
}
cards.forEach(function(card,index){
card.dataset.hubId=card.dataset.hubId||"resource-"+index;
card.dataset.hubOriginalIndex=String(index);
card.dataset.hubOriginalCategory=card.dataset.category||"";
card._hubOriginalParent=card.parentElement;
});
const container=hub.querySelector(".hub-container");
const favoritesSection=document.createElement("div");
favoritesSection.className="hub-favorites-section";
favoritesSection.style.display="none";
favoritesSection.innerHTML='<div class="hub-section-header"><div><h3><i class="fa fa-star"></i> Мої рекомендації</h3><p>Ваші збережені цифрові ресурси</p></div><span class="hub-section-label">SAVED RESOURCES</span></div><div class="hub-resource-grid hub-favorites-grid"></div>';
const favoritesGrid=favoritesSection.querySelector(".hub-favorites-grid");
if(sections[0])container.insertBefore(favoritesSection,sections[0]);
function saveFavorites(){
try{
localStorage.setItem(STORAGE_KEY,JSON.stringify(Array.from(favorites)));
}catch(error){
console.warn("Не вдалося зберегти рекомендації:",error);
}
}
function addFavoriteButtons(){
cards.forEach(function(card){
const top=card.querySelector(".hub-card-top");
if(!top||top.querySelector(".hub-favorite-btn"))return;
const button=document.createElement("button");
button.type="button";
button.className="hub-favorite-btn";
button.setAttribute("aria-label","Додати до моїх рекомендацій");
button.setAttribute("title","Додати до моїх рекомендацій");
button.setAttribute("aria-pressed","false");
button.innerHTML='<i class="fa fa-star" aria-hidden="true"></i>';
top.appendChild(button);
});
}
function updateFavoriteButtons(){
cards.forEach(function(card){
const button=card.querySelector(".hub-favorite-btn");
if(!button)return;
const isFavorite=favorites.has(card.dataset.hubId);
button.classList.toggle("is-favorite",isFavorite);
button.setAttribute("aria-pressed",String(isFavorite));
button.setAttribute("aria-label",isFavorite?"Видалити з моїх рекомендацій":"Додати до моїх рекомендацій");
button.setAttribute("title",isFavorite?"Видалити з рекомендацій":"Зберегти в рекомендаціях");
});
}
function matchesSearch(card){
const query=searchInput.value.toLowerCase().trim();
if(!query)return true;
const searchData=(card.dataset.search||"").toLowerCase();
const title=(card.querySelector("h4")?.textContent||"").toLowerCase();
const description=(card.querySelector("p")?.textContent||"").toLowerCase();
return searchData.includes(query)||title.includes(query)||description.includes(query);
}
function matchesCategory(card){
const categories=(card.dataset.hubOriginalCategory||"").split(/\s+/);
return activeCategory==="all"||activeCategory==="favorites"||categories.includes(activeCategory);
}
function sortOriginalCards(){
sections.forEach(function(section){
const grid=section.querySelector(".hub-resource-grid");
if(!grid)return;
const sectionCards=Array.from(grid.querySelectorAll(".hub-card"));
sectionCards.sort(function(a,b){
const aFavorite=favorites.has(a.dataset.hubId)?0:1;
const bFavorite=favorites.has(b.dataset.hubId)?0:1;
return aFavorite-bFavorite||Number(a.dataset.hubOriginalIndex)-Number(b.dataset.hubOriginalIndex);
});
sectionCards.forEach(function(card){
grid.appendChild(card);
});
});
}
function render(){
updateFavoriteButtons();
let visibleCount=0;
if(activeCategory==="favorites"){
sections.forEach(function(section){
section.style.display="none";
});
favoritesSection.style.display="block";
cards.forEach(function(card){
if(favorites.has(card.dataset.hubId)&&matchesSearch(card)){
favoritesGrid.appendChild(card);
card.style.display="flex";
visibleCount++;
}else{
card.style.display="none";
}
});
}else{
favoritesSection.style.display="none";
cards.forEach(function(card){
const originalParent=card._hubOriginalParent;
if(originalParent&&card.parentElement!==originalParent){
originalParent.appendChild(card);
}
});
sortOriginalCards();
sections.forEach(function(section){
let sectionVisible=false;
section.querySelectorAll(".hub-card").forEach(function(card){
const visible=matchesCategory(card)&&matchesSearch(card);
card.style.display=visible?"flex":"none";
if(visible){
visibleCount++;
sectionVisible=true;
}
});
section.style.display=sectionVisible?"block":"none";
});
}
if(emptyMessage)emptyMessage.hidden=visibleCount>0;
}
addFavoriteButtons();
updateFavoriteButtons();
categoryButtons.forEach(function(button){
button.addEventListener("click",function(){
activeCategory=button.dataset.category||"all";
categoryButtons.forEach(function(item){
item.classList.toggle("active",item===button);
});
render();
});
});
hub.addEventListener("click",function(event){
const button=event.target.closest(".hub-favorite-btn");
if(!button||!hub.contains(button))return;
const card=button.closest(".hub-card");
if(!card)return;
const id=card.dataset.hubId;
if(favorites.has(id)){
favorites.delete(id);
}else{
favorites.add(id);
}
saveFavorites();
render();
});
searchInput.addEventListener("input",render);
document.addEventListener("keydown",function(event){
if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"&&!event.altKey){
event.preventDefault();
hub.scrollIntoView({behavior:"smooth",block:"center"});
searchInput.focus({preventScroll:true});
searchInput.select();
}
if(event.key==="Escape"&&document.activeElement===searchInput){
searchInput.blur();
}
});
render();
});

(()=>{const $=id=>document.getElementById(id);const drawer=$('qsDrawer'),backdrop=$('qsBackdrop'),launcher=$('qsLauncher');if(!drawer||!backdrop||!launcher)return;const nav=[...drawer.querySelectorAll('[data-qs-view]')],views=[...drawer.querySelectorAll('[data-qs-panel]')];let currentView='overview',weatherCoords=null,timerSeconds=1500,timerInterval=null,timerRunning=false;
const openDrawer=()=>{drawer.classList.add('open');backdrop.classList.add('open');document.body.classList.add('qs-open');drawer.setAttribute('aria-hidden','false');backdrop.setAttribute('aria-hidden','false');launcher.setAttribute('aria-expanded','true');};
const closeDrawer=()=>{drawer.classList.remove('open');backdrop.classList.remove('open');document.body.classList.remove('qs-open');drawer.setAttribute('aria-hidden','true');backdrop.setAttribute('aria-hidden','true');launcher.setAttribute('aria-expanded','false');};
launcher.addEventListener('click',openDrawer);
$('qsClose').addEventListener('click',closeDrawer);
backdrop.addEventListener('click',closeDrawer);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.classList.contains('open'))closeDrawer();});
const setView=view=>{currentView=view;nav.forEach(b=>b.classList.toggle('active',b.dataset.qsView===view));views.forEach(p=>p.classList.toggle('active',p.dataset.qsPanel===view));if(view==='clock')renderClock();if(view==='weather'&&!weatherCoords&&!$('qsWeatherTemp').dataset.loaded)weatherByLocation();};
nav.forEach(b=>b.addEventListener('click',()=>setView(b.dataset.qsView)));
drawer.querySelectorAll('[data-qs-go]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.qsGo)));
const pad=n=>String(n).padStart(2,'0');
const renderClock=()=>{const now=new Date(),zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'Local';$('qsClockTime').textContent=new Intl.DateTimeFormat('uk-UA',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(now);$('qsClockDate').textContent=new Intl.DateTimeFormat('uk-UA',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);$('qsClockZone').textContent=zone;$('qsClockDay').textContent=new Intl.DateTimeFormat('uk-UA',{weekday:'short'}).format(now);$('qsOverviewClock').textContent=new Intl.DateTimeFormat('uk-UA',{hour:'2-digit',minute:'2-digit',hour12:false}).format(now);$('qsOverviewDate').textContent=new Intl.DateTimeFormat('uk-UA',{weekday:'short',day:'numeric',month:'short'}).format(now);};
renderClock();
setInterval(renderClock,1000);
const weatherDesc=code=>({0:'Ясно',1:'Переважно ясно',2:'Мінлива хмарність',3:'Хмарно',45:'Туман',48:'Іній та туман',51:'Легка мряка',53:'Мряка',55:'Сильна мряка',56:'Крижана мряка',57:'Сильна крижана мряка',61:'Невеликий дощ',63:'Дощ',65:'Сильний дощ',66:'Крижаний дощ',67:'Сильний крижаний дощ',71:'Невеликий сніг',73:'Сніг',75:'Сильний сніг',77:'Снігові зерна',80:'Дощові зливи',81:'Зливи',82:'Сильні зливи',85:'Снігові зливи',86:'Сильні снігові зливи',95:'Гроза',96:'Гроза з градом',99:'Сильна гроза з градом'})[code]||'Погодні умови';
const weatherIcon=code=>code===0?'fa-sun':code<=3?'fa-cloud':code<=48?'fa-align-justify':code<=67||code<=82?'fa-tint':code<=86?'fa-snowflake':'fa-bolt';
async function reversePlace(lat,lon){try{const r=await fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude='+encodeURIComponent(lat)+'&longitude='+encodeURIComponent(lon)+'&localityLanguage=uk');if(!r.ok)throw Error('reverse geocode');const d=await r.json();return [d.city||d.locality||d.principalSubdivision,d.countryName].filter(Boolean).join(', ')||'Твоє місцезнаходження';}catch(e){return 'Твоє місцезнаходження';}}
async function loadWeather(lat,lon,place){$('qsWeatherStatus').textContent='Завантажую актуальну погоду…';try{const url='https://api.open-meteo.com/v1/forecast?latitude='+encodeURIComponent(lat)+'&longitude='+encodeURIComponent(lon)+'&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto';const r=await fetch(url);if(!r.ok)throw Error('weather api');const d=await r.json(),c=d.current;if(!c)throw Error('no weather');weatherCoords={lat,lon,place,timezone:d.timezone};$('qsWeatherPlace').textContent=place;$('qsWeatherTemp').textContent=Math.round(c.temperature_2m)+'°C';$('qsWeatherDescription').textContent=weatherDesc(c.weather_code);$('qsWeatherIcon').className='fa '+weatherIcon(c.weather_code)+' qs-weather-big-icon';$('qsWeatherFeels').textContent=Math.round(c.apparent_temperature)+'°';$('qsWeatherHumidity').textContent=Math.round(c.relative_humidity_2m)+'%';$('qsWeatherWind').textContent=Math.round(c.wind_speed_10m)+' км/год';$('qsOverviewTemp').textContent=Math.round(c.temperature_2m)+'°';$('qsOverviewPlace').textContent=place;$('qsWeatherTemp').dataset.loaded='1';$('qsWeatherStatus').textContent='Оновлено: '+new Intl.DateTimeFormat('uk-UA',{hour:'2-digit',minute:'2-digit'}).format(new Date())+'. Дані Open-Meteo.';localStorage.setItem('peteichuk_qs_weather_place',JSON.stringify({lat,lon,place,timezone:d.timezone}));}catch(e){$('qsWeatherStatus').textContent='Не вдалося отримати погоду. Перевір інтернет-з’єднання та спробуй ще раз.';}}
function weatherByLocation(){if(!navigator.geolocation){$('qsWeatherStatus').textContent='Геолокація недоступна. Введи місто вручну.';return;}$('qsWeatherStatus').textContent='Очікую дозвіл браузера на геолокацію…';navigator.geolocation.getCurrentPosition(async pos=>{const lat=pos.coords.latitude,lon=pos.coords.longitude;const place=await reversePlace(lat,lon);await loadWeather(lat,lon,place);},err=>{$('qsWeatherStatus').textContent=err.code===1?'Доступ до геолокації відхилено. Введи місто вручну або дозволь доступ у браузері.':'Не вдалося визначити місце. Спробуй пошук міста вручну.';},{enableHighAccuracy:false,timeout:12000,maximumAge:600000});}
$('qsGeoBtn').addEventListener('click',weatherByLocation);
$('qsWeatherRefresh').addEventListener('click',()=>weatherCoords?loadWeather(weatherCoords.lat,weatherCoords.lon,weatherCoords.place):weatherByLocation());
async function searchCity(){const q=$('qsCityInput').value.trim();if(!q){$('qsWeatherStatus').textContent='Введи назву міста для пошуку.';return;}$('qsWeatherStatus').textContent='Шукаю місто…';try{const r=await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(q)+'&count=1&language=uk&format=json');if(!r.ok)throw Error();const d=await r.json(),p=d.results&&d.results[0];if(!p){$('qsWeatherStatus').textContent='Місто не знайдено. Перевір написання.';return;}const place=[p.name,p.country].filter(Boolean).join(', ');await loadWeather(p.latitude,p.longitude,place);}catch(e){$('qsWeatherStatus').textContent='Помилка пошуку міста. Спробуй ще раз.';}}
$('qsCitySearch').addEventListener('click',searchCity);
$('qsCityInput').addEventListener('keydown',e=>{if(e.key==='Enter')searchCity();});
try{const saved=JSON.parse(localStorage.getItem('peteichuk_qs_weather_place')||'null');if(saved&&Number.isFinite(saved.lat)&&Number.isFinite(saved.lon)){weatherCoords=saved;loadWeather(saved.lat,saved.lon,saved.place||'Збережене місто');}}catch(e){}
const noteTitle=$('qsNoteTitle'),noteText=$('qsNoteText'),savedLabel=$('qsNotesSaved'),noteCount=$('qsNoteCount');
try{const saved=JSON.parse(localStorage.getItem('peteichuk_qs_notes')||'{}');noteTitle.value=saved.title||'';noteText.value=saved.text||'';}catch(e){}
function saveNotes(){const value={title:noteTitle.value,text:noteText.value,updatedAt:new Date().toISOString()};try{localStorage.setItem('peteichuk_qs_notes',JSON.stringify(value));savedLabel.innerHTML='<i class="fa fa-check-circle"></i> Збережено';savedLabel.style.color='#6ca182';}catch(e){savedLabel.textContent='Не вдалося зберегти';savedLabel.style.color='#c45b5b';}noteCount.textContent=noteText.value.length+' символів';}
let noteSaveDelay;
[noteTitle,noteText].forEach(el=>el.addEventListener('input',()=>{savedLabel.innerHTML='<i class="fa fa-circle-o-notch fa-spin"></i> Збереження…';clearTimeout(noteSaveDelay);noteSaveDelay=setTimeout(saveNotes,250);}));
noteCount.textContent=noteText.value.length+' символів';
$('qsNoteClear').addEventListener('click',()=>{if(noteTitle.value||noteText.value){noteTitle.value='';noteText.value='';saveNotes();noteText.focus();}});
const timerDisplay=$('qsTimerDisplay'),timerLabel=$('qsTimerLabel'),timerStart=$('qsTimerStart'),timerMessage=$('qsTimerMessage');
function renderTimer(){timerDisplay.textContent=pad(Math.floor(timerSeconds/60))+':'+pad(timerSeconds%60);}
function stopTimer(){clearInterval(timerInterval);timerInterval=null;timerRunning=false;timerStart.innerHTML='<i class="fa fa-play"></i> Почати';}
function setDuration(minutes){stopTimer();timerSeconds=minutes*60;renderTimer();timerLabel.textContent=minutes===25?'Час фокусування':minutes===5?'Коротка перерва':'Довга перерва';timerMessage.textContent='Готовий до продуктивної роботи?';drawer.querySelectorAll('[data-qs-duration]').forEach(b=>b.classList.toggle('active',Number(b.dataset.qsDuration)===minutes));}
drawer.querySelectorAll('[data-qs-duration]').forEach(b=>b.addEventListener('click',()=>setDuration(Number(b.dataset.qsDuration))));
timerStart.addEventListener('click',()=>{if(timerRunning){stopTimer();timerMessage.textContent='Таймер на паузі.';return;}if(timerSeconds<=0){timerMessage.textContent='Обери тривалість та почни заново.';return;}timerRunning=true;timerStart.innerHTML='<i class="fa fa-pause"></i> Пауза';timerMessage.textContent='Ти в режимі фокусу. Гарної роботи!';timerInterval=setInterval(()=>{timerSeconds--;renderTimer();if(timerSeconds<=0){stopTimer();timerMessage.textContent='Час завершено! Зроби коротку перерву.';timerLabel.textContent='Сесію завершено';}},1000);});
$('qsTimerReset').addEventListener('click',()=>{const selected=drawer.querySelector('[data-qs-duration].active');setDuration(Number(selected&&selected.dataset.qsDuration||25));});
renderTimer();
})();





/* PETEICHUK SPACE — SMART CALCULATOR */

(function () {
  "use strict";

  const $ = id => document.getElementById(id);

  const expressionEl = $("qsCalcExpression");
  const resultEl = $("qsCalcResult");
  const grid = $("qsCalcGrid");

  if (!expressionEl || !resultEl || !grid) return;

  let expression = "";
  let justCalculated = false;

  function formatNumber(value) {
    if (!Number.isFinite(value)) return "Помилка";

    return Number(value.toPrecision(12)).toLocaleString("uk-UA", {
      maximumFractionDigits: 10
    });
  }

  function safeCalculate(input) {
    let exp = input
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/,/g, ".");

    if (!exp || !/^[0-9+\-*/().%\s]+$/.test(exp)) {
      throw new Error("Некоректний вираз");
    }

    // Convert percentage to a decimal multiplier.
    exp = exp.replace(
      /(\d+(?:\.\d+)?|\))%/g,
      "($1/100)"
    );

    // Prevent unsafe expressions.
    if (exp.length > 250) throw new Error("Занадто довгий вираз");

    const tokens = exp.match(
      /\d+(?:\.\d+)?|[()+\-*/]/g
    );

    if (!tokens || tokens.join("") !== exp.replace(/\s/g, "")) {
      throw new Error("Некоректний вираз");
    }

    let pos = 0;

    function parseExpression() {
      let value = parseTerm();

      while (tokens[pos] === "+" || tokens[pos] === "-") {
        const op = tokens[pos++];
        const right = parseTerm();

        value = op === "+" ? value + right : value - right;
      }

      return value;
    }

    function parseTerm() {
      let value = parseFactor();

      while (tokens[pos] === "*" || tokens[pos] === "/") {
        const op = tokens[pos++];
        const right = parseFactor();

        if (op === "/" && right === 0) {
          throw new Error("Ділення на нуль");
        }

        value = op === "*" ? value * right : value / right;
      }

      return value;
    }

    function parseFactor() {
      const token = tokens[pos++];

      if (token === "+") return parseFactor();
      if (token === "-") return -parseFactor();

      if (token === "(") {
        const value = parseExpression();

        if (tokens[pos++] !== ")") {
          throw new Error("Не закриті дужки");
        }

        return value;
      }

      const number = Number(token);

      if (!Number.isFinite(number)) {
        throw new Error("Некоректне число");
      }

      return number;
    }

    const result = parseExpression();

    if (pos !== tokens.length || !Number.isFinite(result)) {
      throw new Error("Некоректний вираз");
    }

    return result;
  }

  function render() {
    expressionEl.textContent = expression;

    if (!expression) {
      resultEl.textContent = "0";
      return;
    }

    try {
      resultEl.textContent = formatNumber(safeCalculate(expression));
    } catch {
      resultEl.textContent = "…";
    }
  }

  function calculateFinal() {
    try {
      const value = safeCalculate(expression);

      expression = String(Number(value.toPrecision(12)));
      expressionEl.textContent = "=";
      resultEl.textContent = formatNumber(value);

      justCalculated = true;
    } catch (error) {
      resultEl.textContent = error.message || "Помилка";
    }
  }

  function handleAction(action) {
    if (action === "clear") {
      expression = "";
      justCalculated = false;
      render();
      return;
    }

    if (action === "backspace") {
      expression = expression.slice(0, -1);
      justCalculated = false;
      render();
      return;
    }

    if (action === "=") {
      calculateFinal();
      return;
    }

    if (action === "copy") {
      navigator.clipboard?.writeText(resultEl.textContent);
      return;
    }

    if (action === "sqrt" || action === "square" || action === "sign") {
      try {
        const value = safeCalculate(expression || "0");

        if (action === "sqrt") {
          if (value < 0) throw new Error("Немає кореня");
          expression = String(Math.sqrt(value));
        }

        if (action === "square") {
          expression = String(value * value);
        }

        if (action === "sign") {
          expression = String(-value);
        }

        justCalculated = false;
        render();
      } catch (error) {
        resultEl.textContent = error.message;
      }

      return;
    }

    if (justCalculated && /^[0-9.]$/.test(action)) {
      expression = "";
    }

    justCalculated = false;

    if (action === "." && /(?:^|[+\-*/(])\d*\.$/.test(expression)) {
      return;
    }

    expression += action;
    render();
  }

  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-calc]");
    if (!button) return;

    handleAction(button.dataset.calc);
  });

  document.addEventListener("keydown", event => {
    const drawer = $("qsDrawer");

    if (!drawer || !drawer.classList.contains("open")) return;

    if (event.target.matches("input,textarea,select")) return;

    const activePanel = drawer.querySelector(
      '[data-qs-panel="calculator"].active'
    );

    if (!activePanel) return;

    if (/^[0-9.]$/.test(event.key)) {
      handleAction(event.key);
    } else if (["+", "-", "*", "/", "(", ")", "%"].includes(event.key)) {
      handleAction(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
      event.preventDefault();
      handleAction("=");
    } else if (event.key === "Backspace") {
      handleAction("backspace");
    } else if (event.key === "Escape") {
      handleAction("clear");
    }
  });

  render();
})();


/* PETEICHUK SPACE — ONLINE CURRENCY CONVERTER */

(function () {
  "use strict";

  const $ = id => document.getElementById(id);

  const amountEl = $("qsCurrencyAmount");
  const fromEl = $("qsCurrencyFrom");
  const toEl = $("qsCurrencyTo");
  const resultEl = $("qsCurrencyResult");
  const rateEl = $("qsCurrencyRate");
  const updatedEl = $("qsCurrencyUpdated");
  const statusEl = $("qsCurrencyStatus");

  if (!amountEl || !fromEl || !toEl) return;

  const API = "https://api.frankfurter.dev/v2";

  const currencies = [
    ["EUR", "Euro (€)"],
    ["USD", "US Dollar ($)"],
    ["UAH", "Ukrainian Hryvnia (₴)"],
    ["GBP", "British Pound (£)"],
    ["PLN", "Polish Zloty (zł)"],
    ["CHF", "Swiss Franc (CHF)"],
    ["CZK", "Czech Koruna (Kč)"],
    ["CAD", "Canadian Dollar (C$)"],
    ["AUD", "Australian Dollar (A$)"],
    ["JPY", "Japanese Yen (¥)"],
    ["CNY", "Chinese Yuan (¥)"],
    ["TRY", "Turkish Lira (₺)"],
    ["SEK", "Swedish Krona (kr)"],
    ["NOK", "Norwegian Krone (kr)"],
    ["DKK", "Danish Krone (kr)"],
    ["HUF", "Hungarian Forint (Ft)"],
    ["RON", "Romanian Leu (lei)"],
    ["BGN", "Bulgarian Lev"],
    ["INR", "Indian Rupee (₹)"],
    ["BRL", "Brazilian Real (R$)"],
    ["MXN", "Mexican Peso ($)"],
    ["NZD", "New Zealand Dollar (NZ$)"],
    ["SGD", "Singapore Dollar (S$)"],
    ["HKD", "Hong Kong Dollar (HK$)"],
    ["KRW", "South Korean Won (₩)"],
    ["AED", "UAE Dirham"],
    ["ILS", "Israeli Shekel (₪)"],
    ["ZAR", "South African Rand (R)"],
    ["ISK", "Icelandic Krona (kr)"],
    ["THB", "Thai Baht (฿)"],
    ["IDR", "Indonesian Rupiah (Rp)"],
    ["PHP", "Philippine Peso (₱)"],
    ["MYR", "Malaysian Ringgit (RM)"],
    ["GEL", "Georgian Lari (₾)"],
    ["RSD", "Serbian Dinar"],
    ["MAD", "Moroccan Dirham"],
    ["EGP", "Egyptian Pound"],
    ["KWD", "Kuwaiti Dinar"],
    ["SAR", "Saudi Riyal"],
    ["BTC", "Bitcoin (₿)"]
  ];

  const saved = (() => {
    try {
      return JSON.parse(localStorage.getItem("qsCurrencyPrefs") || "{}");
    } catch {
      return {};
    }
  })();

  function populate(select, selected) {
    select.innerHTML = "";

    currencies.forEach(([code, name]) => {
      const option = document.createElement("option");

      option.value = code;
      option.textContent = code + " — " + name;
      option.selected = code === selected;

      select.appendChild(option);
    });
  }

  populate(fromEl, saved.from || "EUR");
  populate(toEl, saved.to || "USD");

  let requestId = 0;

  function savePrefs() {
    try {
      localStorage.setItem("qsCurrencyPrefs", JSON.stringify({
        from: fromEl.value,
        to: toEl.value
      }));
    } catch {}
  }

  function formatMoney(value, currency) {
    return new Intl.NumberFormat("uk-UA", {
      style: "currency",
      currency,
      maximumFractionDigits: 4
    }).format(value);
  }

  async function convert() {
    const id = ++requestId;

    const amount = Number(amountEl.value);
    const from = fromEl.value;
    const to = toEl.value;

    savePrefs();

    if (!Number.isFinite(amount) || amount < 0) {
      resultEl.textContent = "Введи коректну суму";
      rateEl.textContent = "";
      return;
    }

    if (from === to) {
      resultEl.textContent = formatMoney(amount, to);
      rateEl.textContent = "1 " + from + " = 1 " + to;
      updatedEl.textContent = "Однакова валюта";
      statusEl.textContent = "Конвертація не потрібна.";
      return;
    }

    resultEl.textContent = "Завантаження...";
    rateEl.textContent = "";
    statusEl.textContent = "Отримуємо актуальний курс...";

    try {
      const response = await fetch(
        `${API}/rate/${from.toLowerCase()}/${to.toLowerCase()}`
      );

      if (!response.ok) {
        throw new Error("Курс недоступний");
      }

      const data = await response.json();

      if (id !== requestId) return;

      const converted = amount * data.rate;

      resultEl.textContent = formatMoney(converted, to);
      rateEl.textContent =
        `1 ${from} = ${data.rate.toLocaleString("uk-UA")} ${to}`;

      updatedEl.textContent = "Курс на " + data.date;

      statusEl.textContent =
        "Дані Frankfurter • Довідковий курс • Оновлюється щодня";

    } catch (error) {
      if (id !== requestId) return;

      resultEl.textContent = "Курс недоступний";
      rateEl.textContent = "Перевір інтернет-з'єднання";
      statusEl.textContent =
        "Не вдалося отримати курс. Спробуй оновити.";
    }
  }

  let debounce;

  function scheduleConvert() {
    clearTimeout(debounce);
    debounce = setTimeout(convert, 250);
  }

  amountEl.addEventListener("input", scheduleConvert);
  fromEl.addEventListener("change", convert);
  toEl.addEventListener("change", convert);

  $("qsCurrencySwap").addEventListener("click", () => {
    const from = fromEl.value;
    const to = toEl.value;

    fromEl.value = to;
    toEl.value = from;

    convert();
  });

  $("qsCurrencyRefresh").addEventListener("click", convert);

  convert();
})();



/* PETEICHUK SPACE MUSIC PLAYER JS */
(function(){
"use strict";
const qsMusicRoot=document.querySelector('[data-qs-panel="music"]');
if(!qsMusicRoot||qsMusicRoot.dataset.musicInit==="1")return;
qsMusicRoot.dataset.musicInit="1";

const radioAudio=qsMusicRoot.querySelector("#qsRadioAudio");
const radioStation=qsMusicRoot.querySelector("#qsRadioStation");
const radioPlay=qsMusicRoot.querySelector("#qsRadioPlay");
const radioStop=qsMusicRoot.querySelector("#qsRadioStop");
const radioVolume=qsMusicRoot.querySelector("#qsRadioVolume");
const radioVolumeValue=qsMusicRoot.querySelector("#qsRadioVolumeValue");
const radioTitle=qsMusicRoot.querySelector("#qsRadioTitle");
const radioSubtitle=qsMusicRoot.querySelector("#qsRadioSubtitle");
const radioMessage=qsMusicRoot.querySelector("#qsRadioMessage");
const musicStatus=qsMusicRoot.querySelector("#qsMusicStatus");
const musicSearch=qsMusicRoot.querySelector("#qsMusicSearch");
const musicSearchBtn=qsMusicRoot.querySelector("#qsMusicSearchBtn");
const musicUrl=qsMusicRoot.querySelector("#qsMusicUrl");
const musicLoad=qsMusicRoot.querySelector("#qsMusicLoad");
const musicVideoWrap=qsMusicRoot.querySelector("#qsMusicVideoWrap");
const musicMessage=qsMusicRoot.querySelector("#qsMusicMessage");

function setStatus(text,playing){
musicStatus.innerHTML="<i></i> "+text;
musicStatus.classList.toggle("playing",!!playing);
}

function setRadioMessage(text){
radioMessage.textContent=text;
}

function stopRadio(){
radioAudio.pause();
radioAudio.removeAttribute("src");
radioAudio.load();
radioPlay.innerHTML='<i class="fa fa-play"></i><span>Слухати</span>';
qsMusicRoot.querySelector('[data-music-panel="radio"]').classList.remove("playing");
setStatus("READY",false);
setRadioMessage("Радіо зупинено.");
}

function playRadio(){
const stream=radioStation.value;
if(!stream)return;
radioAudio.src=stream;
radioAudio.volume=Number(radioVolume.value);
radioAudio.play().then(function(){
radioPlay.innerHTML='<i class="fa fa-pause"></i><span>Пауза</span>';
qsMusicRoot.querySelector('[data-music-panel="radio"]').classList.add("playing");
setStatus("LIVE",true);
setRadioMessage("Зараз грає: "+radioStation.options[radioStation.selectedIndex].text);
}).catch(function(){
setStatus("ERROR",false);
setRadioMessage("Не вдалося запустити потік. Спробуй іншу станцію.");
});
}

radioPlay.addEventListener("click",function(){
if(!radioAudio.paused){
radioAudio.pause();
radioPlay.innerHTML='<i class="fa fa-play"></i><span>Продовжити</span>';
qsMusicRoot.querySelector('[data-music-panel="radio"]').classList.remove("playing");
setStatus("PAUSED",false);
setRadioMessage("Відтворення призупинено.");
}else{
if(!radioAudio.src||radioAudio.src!==radioStation.value){
playRadio();
}else{
radioAudio.play().then(function(){
radioPlay.innerHTML='<i class="fa fa-pause"></i><span>Пауза</span>';
qsMusicRoot.querySelector('[data-music-panel="radio"]').classList.add("playing");
setStatus("LIVE",true);
}).catch(function(){
setRadioMessage("Не вдалося продовжити відтворення.");
});
}
}
});

radioStop.addEventListener("click",stopRadio);

radioStation.addEventListener("change",function(){
stopRadio();
const stationName=radioStation.options[radioStation.selectedIndex].text;
radioTitle.textContent=stationName.split(" — ")[0];
radioSubtitle.textContent=stationName.split(" — ")[1]||"Online Radio";
setRadioMessage("Станцію обрано. Натисни «Слухати».");
});

radioVolume.addEventListener("input",function(){
radioAudio.volume=Number(radioVolume.value);
radioVolumeValue.textContent=Math.round(Number(radioVolume.value)*100)+"%";
});

radioAudio.addEventListener("error",function(){
if(radioAudio.src){
setStatus("ERROR",false);
setRadioMessage("Потік недоступний або станція змінила адресу.");
}
});

qsMusicRoot.querySelectorAll("[data-music-mode]").forEach(function(btn){
btn.addEventListener("click",function(){
const mode=btn.dataset.musicMode;
qsMusicRoot.querySelectorAll("[data-music-mode]").forEach(function(tab){
tab.classList.toggle("active",tab===btn);
});
qsMusicRoot.querySelectorAll("[data-music-panel]").forEach(function(panel){
panel.classList.toggle("active",panel.dataset.musicPanel===mode);
});
});
});

musicSearchBtn.addEventListener("click",function(){
const query=musicSearch.value.trim();
if(!query){
musicMessage.textContent="Введи назву пісні або виконавця.";
return;
}
const searchUrl="https://www.youtube.com/results?search_query="+encodeURIComponent(query);
window.open(searchUrl,"_blank","noopener,noreferrer");
musicMessage.textContent="Знайди відео на YouTube, скопіюй посилання та встав його нижче.";
});

musicSearch.addEventListener("keydown",function(e){
if(e.key==="Enter")musicSearchBtn.click();
});

function getYoutubeId(value){
try{
const url=new URL(value);
let id="";
if(url.hostname==="youtu.be"){
id=url.pathname.slice(1);
}else if(url.hostname.includes("youtube.com")){
if(url.pathname==="/watch"){
id=url.searchParams.get("v")||"";
}else if(url.pathname.startsWith("/embed/")||url.pathname.startsWith("/shorts/")){
id=url.pathname.split("/")[2]||"";
}
}
if(/^[a-zA-Z0-9_-]{11}$/.test(id))return id;
}catch(e){}
return null;
}

function loadYoutube(){
const value=musicUrl.value.trim();
const id=getYoutubeId(value);
if(!id){
musicMessage.textContent="Встав коректне посилання на YouTube-відео.";
return;
}
musicVideoWrap.innerHTML="";
const iframe=document.createElement("iframe");
iframe.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(id)+"?autoplay=1&rel=0";
iframe.title="YouTube Music Player";
iframe.allow="autoplay; encrypted-media; picture-in-picture";
iframe.allowFullscreen=true;
iframe.loading="lazy";
musicVideoWrap.appendChild(iframe);
musicMessage.textContent="Плеєр готовий. Якщо відео не запускається, можливо, автор заборонив вбудовування.";
setStatus("YOUTUBE",false);
}

musicLoad.addEventListener("click",loadYoutube);
musicUrl.addEventListener("keydown",function(e){
if(e.key==="Enter")loadYoutube();
});

})();
