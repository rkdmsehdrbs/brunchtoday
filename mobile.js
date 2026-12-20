var PH={"tray1": "images/tray1.jpg", "dino": "images/dino.jpg", "cake": "images/cake.jpg", "tea": "images/tea.jpg", "cup": "images/cup.jpg", "mochiO": "images/mochiO.jpg", "mochiP": "images/mochiP.jpg", "mochiD": "images/mochiD.jpg", "latte": "images/latte.jpg", "ameri": "images/ameri.jpg", "strawb": "images/strawb.jpg", "ade": "images/ade.jpg", "store": "images/store.jpg"};
var $=function(i){return document.getElementById(i)};
var won=function(n){return n.toLocaleString("ko-KR")+"원"};
var MENUS=[["커피 · 음료",[["아메리카노","벤티 사이즈",1500,"ameri"],["아샷추","",2500],["딸기라떼","딸기 과육이 들어간 라떼",3000,"strawb"],["라떼","",2300,"latte"],["에이드","",2000,"ade"]]],["브런치 식사",[["파스타","주문 시 음료 제공",9500],["불닭오믈렛","화끈한 불닭 소스",6500],["쫄면우동","",5900]]],["디저트",[["과일 모찌 (쫀득)","4개입 12,000원",12000,"mochiP"]]]];
$("menus").innerHTML=MENUS.map(function(m){return '<div class="mtitle serif">'+m[0]+'</div>'+m[1].map(function(r){return '<div class="mi">'+(r[3]?'<img class="th" data-ph="'+r[3]+'" alt="'+r[0]+'">':'')+'<div style="flex:1"><b>'+r[0]+'</b>'+(r[1]?'<span>'+r[1]+'</span>':'')+'</div><div class="pr">'+won(r[2])+'</div></div>'}).join("")}).join("");
var PRODUCTS=[{n:"과일 모찌 4개입",d:"BEST · 과일 구성",p:12000,c:"4",ph:"mochiP"},{n:"과일 모찌 8개입",d:"나눠 먹기 좋은 박스",p:22000,c:"8",ph:"mochiO"},{n:"선물세트 12개입",d:"선물 포장 가능",p:32000,c:"12",ph:"mochiD"}];
var qty=PRODUCTS.map(function(){return 0});
$("prods").innerHTML=PRODUCTS.map(function(p,i){return '<div class="card" style="margin-bottom:10px"><img class="th2" data-ph="'+p.ph+'" alt="'+p.n+'"><div style="flex:1"><h3>'+p.n+'</h3><p>'+p.d+'</p><div class="rowx"><b>'+won(p.p)+'</b><div class="qty"><button type="button" data-i="'+i+'" data-d="-1" aria-label="'+p.n+' 줄이기">−</button><output id="q'+i+'">0</output><button type="button" data-i="'+i+'" data-d="1" aria-label="'+p.n+' 늘리기">+</button></div></div></div></div>'}).join("");
function draw(){var t=0,c=0;PRODUCTS.forEach(function(p,i){t+=p.p*qty[i];c+=qty[i];$("q"+i).textContent=qty[i]});$("sum").textContent=won(t);$("sum2").textContent=won(t);$("cnt").textContent=c?"("+c+"박스)":""}
$("prods").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var i=+b.dataset.i;qty[i]=Math.max(0,Math.min(10,qty[i]+ +b.dataset.d));draw()});
function toast(t){var e=$("toast");e.textContent=t;e.classList.add("on");setTimeout(function(){e.classList.remove("on")},1400)}
$("add1").onclick=function(){qty[0]=Math.min(10,qty[0]+1);draw();toast("모찌 4개입을 담았어요")};
var TABS=["home","menu","order","info"],LABEL={home:"홈",menu:"메뉴",order:"모찌 주문",info:"위치 · 문의"};
var mode="A";
function go(t){
 var sc=$("scroll");
 if(mode==="A"){TABS.forEach(function(x){$("s-"+x).classList.toggle("on",x===t)});sc.scrollTop=0}
 else{$("s-"+t).scrollIntoView({block:"start"})}
 [].forEach.call($("tabbar").children,function(b){b.setAttribute("aria-selected",b.dataset.go===t)});
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-go]");if(b)go(b.dataset.go)});
$("chips").innerHTML=TABS.map(function(t){return '<button class="pill" type="button" data-go="'+t+'">'+LABEL[t]+'</button>'}).join("");
var DESC={A:"시안 A: 하단 탭으로 화면을 오가는 앱 방식이에요. 한 화면에 한 가지 일만 보여줘서 주문이 단순해요.",B:"시안 B: 한 페이지를 쭉 스크롤하는 방식이에요. 상단 칩으로 이동하고 하단에 주문 버튼이 항상 떠 있어요."};
function setMode(m){mode=m;document.body.dataset.mode=m;$("desc").textContent=DESC[m];
 [].forEach.call(document.querySelectorAll(".seg button"),function(b){b.setAttribute("aria-pressed",b.dataset.m===m)});
 TABS.forEach(function(x){$("s-"+x).classList.toggle("on",x==="home")});$("scroll").scrollTop=0;
 [].forEach.call($("tabbar").children,function(b){b.setAttribute("aria-selected",b.dataset.go==="home")})}
document.querySelector(".seg").addEventListener("click",function(e){var b=e.target.closest("button");if(b)setMode(b.dataset.m)});
$("go").onclick=function(){
 var n=$("name").value.trim(),t=$("tel").value.trim(),a=$("addr").value.trim(),tot=0,L=[];
 PRODUCTS.forEach(function(p,i){if(qty[i]){tot+=p.p*qty[i];L.push(p.n+" × "+qty[i]+" = "+won(p.p*qty[i]))}});
 if(!L.length){$("err").textContent="모찌 수량을 먼저 골라 주세요.";return}
 if(!n||!t||!a){$("err").textContent="이름, 연락처, 배송 주소를 모두 적어 주세요.";return}
 $("err").textContent="";
 $("out").value="[브런치 오늘 모찌 주문]\n"+L.join("\n")+"\n합계: "+won(tot)+" (택배비 별도)\n받는 분: "+n+"\n연락처: "+t+"\n주소: "+a+"\n요청사항: "+($("memo").value.trim()||"없음");
 $("result").style.display="block";$("out").select();
};
$("cs").onclick=function(){$("co").value="[브런치 오늘 문의]\n이름: "+$("cn").value.trim()+"\n연락처: "+$("cc").value.trim()+"\n내용: "+$("cm").value.trim();$("cr").style.display="block";$("co").select()};
[].forEach.call(document.querySelectorAll("img[data-ph]"),function(e){e.src=PH[e.dataset.ph]});
setMode("A");draw();
