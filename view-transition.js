const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const duration=reduceMotion?0:420;
function enterView(){
 if(!duration)return;
 document.documentElement.animate([{opacity:.72,transform:"translateY(12px) scale(.992)",filter:"blur(3px)"},{opacity:1,transform:"translateY(0) scale(1)",filter:"blur(0)"}],{duration:480,easing:"cubic-bezier(.2,.75,.2,1)"});
}
function isLocalPageLink(anchor){
 const url=new URL(anchor.href,location.href);
 return url.origin===location.origin&&url.pathname!==location.pathname&&/\.html$/.test(url.pathname)&&!anchor.target&&!anchor.hasAttribute("download");
}
document.addEventListener("click",event=>{
 const anchor=event.target.closest("a[data-view-link]");
 if(!anchor||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||!isLocalPageLink(anchor))return;
 event.preventDefault();
 const destination=anchor.href;
 if(!duration){location.assign(destination);return;}
 const root=document.documentElement;
 root.animate([{opacity:1,transform:"translateY(0) scale(1)",filter:"blur(0)"},{opacity:0,transform:"translateY(-10px) scale(.985)",filter:"blur(4px)"}],{duration,easing:"cubic-bezier(.6,0,.8,.25)",fill:"forwards"}).finished.then(()=>location.assign(destination));
});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",enterView,{once:true});else enterView();
