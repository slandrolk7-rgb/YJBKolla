const backToTop=document.getElementById("backToTop");
window.onscroll=function(){if(document.body.scrollTop>300||document.documentElement.scrollTop>300){backToTop.style.display="block"}else{backToTop.style.display="none"}};
backToTop.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};
function showDownload(){alert("Download started!\nNote: This is a demo button. Replace with real download link.")};
const sections=document.querySelectorAll("section");const navLinks=document.querySelectorAll(".nav a");
window.addEventListener("scroll",()=>{let current="";sections.forEach(section=>{const sectionTop=section.offsetTop;if(pageYOffset>=sectionTop-100){current=section.getAttribute("id")}});navLinks.forEach(link=>{link.style.color="#00bfff";if(link.getAttribute("href").includes(current)){link.style.color="#fff"}})});