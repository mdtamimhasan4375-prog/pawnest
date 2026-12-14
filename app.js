(function(){"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function store(k,v){if(v===undefined){try{return JSON.parse(localStorage.getItem("pn_"+k))}catch(e){return null}}localStorage.setItem("pn_"+k,JSON.stringify(v))}
var PN=window.PN||{};
window.App={store:store,$:$,$$:$$};
App.money=function(n){return "৳"+Math.round(n).toLocaleString("en-IN")};
App.hash=function(str){var h1=0xdeadbeef,h2=0x41c6ce57;for(var i=0;i<str.length;i++){var ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (h2>>>0).toString(16).padStart(8,"0")+(h1>>>0).toString(16).padStart(8,"0")};
App.user=function(){return store("session")};
App.service=function(id){return (PN.services||[]).filter(function(x){return x.id===id})[0]||null};
App.vet=function(id){return (PN.vets||[]).filter(function(x){return x.id===id})[0]||null};
App.product=function(id){return (PN.products||[]).filter(function(x){return x.id===id})[0]||null};
App.favs=function(){return store("favs")||[]};
App.toggleFav=function(id,btn){var f=App.favs();var i=f.indexOf(id);
 if(i>=0){f.splice(i,1);App.toast("Removed from your favourites")}else{f.push(id);App.toast("Saved to favourites 🐾 Find it in your account")}
 store("favs",f);if(btn)btn.classList.toggle("on",i<0);return i<0};
App.cart=function(){return store("cart")||[]};
App.cartCount=function(){return App.cart().reduce(function(a,c){return a+c.qty},0)};
App.addCart=function(id){var c=App.cart();var it=c.filter(function(x){return x.id===id})[0];
 if(it)it.qty++;else c.push({id:id,qty:1});store("cart",c);App.paintCart();
 App.toast("🛒 "+App.product(id).name+" added to your cart")};
App.paintCart=function(){var el=$("#cartCount");if(el){var n=App.cartCount();el.textContent=n;el.style.display=n?"":"none"}};
App.toast=function(msg,type){var w=$(".toastwrap");if(!w){w=document.createElement("div");w.className="toastwrap";document.body.appendChild(w)}
 var t=document.createElement("div");t.className="toast"+(type==="error"?" error":"");t.textContent=msg;w.appendChild(t);
 setTimeout(function(){t.style.opacity="0";t.style.transition=".4s";setTimeout(function(){t.remove()},420)},4200)};
App.stars=function(r){var f=Math.round(r);return "★★★★★".slice(0,f)+"☆☆☆☆☆".slice(0,5-f)};
App.dur=function(m){if(m>=1440)return (m/1440)+" night";if(m>=480)return (m/60)+" hrs";if(m>=60)return (m/60).toFixed(m%60?1:0)+" hr";return m+" min"};
App.serviceCard=function(s){var fav=App.favs().indexOf(s.id)>=0;
 return '<article class="card"><div class="thumb"><a href="service.html?id='+s.id+'"><img src="'+s.img+'" alt="'+s.name+'" loading="lazy"></a><span class="catbadge">'+s.cat+'</span>'+
 '<button class="wish'+(fav?" on":"")+'" data-fav="'+s.id+'" aria-label="Save to favourites">♥</button></div>'+
 '<div class="body"><h3><a href="service.html?id='+s.id+'">'+s.name+'</a></h3><p class="desc">'+s.desc+'</p>'+
 '<div class="meta"><span class="rating">'+App.stars(s.rating)+' '+s.rating.toFixed(1)+'</span><span>⏱ '+App.dur(s.dur)+'</span><span>'+s.bookings.toLocaleString()+' visits</span></div>'+
 '<div class="cardfoot"><span class="price">'+App.money(s.price)+'<small>all-inclusive</small></span><a class="btn small" href="booking.html?service='+s.id+'">Book</a></div></div></article>'};
App.vetCard=function(t){
 return '<article class="card"><div class="thumb"><a href="vet.html?id='+t.id+'"><img src="'+t.img+'" alt="'+t.name+'" loading="lazy" style="height:280px"></a></div>'+
 '<div class="body"><h3><a href="vet.html?id='+t.id+'">'+t.name+'</a></h3><p class="desc"><b>'+t.role+'</b><br>'+t.spec+'<br>📍 '+t.branch+'</p>'+
 '<div class="meta"><span class="rating">'+App.stars(t.rating)+' '+t.rating.toFixed(1)+'</span><span>'+t.years+' yrs experience</span></div>'+
 '<div class="cardfoot"><span class="price" style="font-size:1rem">'+t.patients.toLocaleString()+'<small>happy patients</small></span><a class="btn small" href="booking.html?vet='+t.id+'">Book visit</a></div></div></article>'};
App.planCard=function(p){var off=Math.round((1-p.price/p.was)*100);
 return '<article class="card"><div class="thumb"><img src="'+p.img+'" alt="'+p.name+'" loading="lazy"><span class="catbadge">Save '+off+'%</span></div>'+
 '<div class="body"><h3>'+p.name+'</h3><p class="desc">'+p.desc+'</p>'+
 '<ul class="ticks" style="margin:12px 0">'+p.includes.split("|").map(function(x){return "<li>"+x+"</li>"}).join("")+'</ul>'+
 '<div class="cardfoot"><span class="price">'+App.money(p.price)+' <span class="was">'+App.money(p.was)+'</span><small>per year</small></span><button class="btn small" data-plan="'+p.id+'">Enrol</button></div></div></article>'};
App.productCard=function(p){var fav=App.favs().indexOf(p.id)>=0;
 return '<article class="card"><div class="thumb"><img src="'+p.img+'" alt="'+p.name+'" loading="lazy"><span class="catbadge">'+p.cat+'</span>'+
 '<button class="wish'+(fav?" on":"")+'" data-fav="'+p.id+'" aria-label="Save to favourites">♥</button></div>'+
 '<div class="body"><h3>'+p.name+'</h3><p class="desc">'+p.desc+'</p>'+
 '<div class="meta"><span class="rating">'+App.stars(p.rating)+' '+p.rating.toFixed(1)+'</span><span>'+p.sold.toLocaleString()+' sold</span></div>'+
 '<div class="cardfoot"><span class="price">'+App.money(p.price)+(p.was?' <span class="was">'+App.money(p.was)+'</span>':"")+'</span><button class="btn small teal" data-cart="'+p.id+'">Add to cart</button></div></div></article>'};
document.addEventListener("click",function(e){
 var fav=e.target.closest("[data-fav]");if(fav){App.toggleFav(fav.getAttribute("data-fav"),fav);return}
 var ct=e.target.closest("[data-cart]");if(ct){App.addCart(ct.getAttribute("data-cart"));return}
 var pk=e.target.closest("[data-plan]");if(pk){var p=(PN.plans||[]).filter(function(x){return x.id===pk.getAttribute("data-plan")})[0];
  if(!App.requireUser("plans.html"))return;
  var b=store("bookings")||[];var ref="PN-"+Math.random().toString(36).slice(2,8).toUpperCase();
  b.unshift({ref:ref,kind:"plan",name:p.name,pet:"Family plan",price:p.price,date:new Date().toISOString().slice(0,10),time:"Active 12 months",branch:"All branches",vet:"Care team",status:"Active",created:new Date().toISOString()});
  store("bookings",b);App.toast("🎉 "+p.name+" activated! Reference "+ref+" — details are in your account.");return}
});
document.addEventListener("DOMContentLoaded",function(){
 var theme=store("theme");if(theme)document.documentElement.setAttribute("data-theme",theme);
 var tb=$("#themeBtn");if(tb)tb.addEventListener("click",function(){var cur=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";
  document.documentElement.setAttribute("data-theme",cur);store("theme",cur);tb.textContent=cur==="dark"?"☀️":"🌙"});
 if(tb&&theme==="dark")tb.textContent="☀️";
 var burger=$("#burger");if(burger)burger.addEventListener("click",function(){$("#mainnav").classList.toggle("open")});
 var u=App.user();var acc=$("#accountLink");if(acc&&u){acc.textContent="Hi, "+u.name.split(" ")[0];acc.href="dashboard.html"}
 App.paintCart();
 $$("form[data-newsletter]").forEach(function(f){f.addEventListener("submit",function(e){e.preventDefault();
  var em=f.querySelector("input").value.trim();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){App.toast("Please enter a valid email address","error");return}
  var list=store("newsletter")||[];if(list.indexOf(em)<0)list.push(em);store("newsletter",list);
  App.toast("🐾 You're in! Pet-care tips and member offers are on their way to "+em);f.reset()})});
});
App.requireUser=function(next){if(!App.user()){App.toast("Please sign in to continue — it takes a minute");setTimeout(function(){location.href="login.html?next="+encodeURIComponent(next||location.pathname.split("/").pop())},700);return false}return true};
App.fmtDate=function(iso){return new Date(iso+"T12:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"})};
})();
