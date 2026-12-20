var PH={"tray1": "images/tray1.jpg", "dino": "images/dino.jpg", "cake": "images/cake.jpg", "tea": "images/tea.jpg", "cup": "images/cup.jpg", "mochiO": "images/mochiO.jpg", "mochiP": "images/mochiP.jpg", "mochiD": "images/mochiD.jpg", "latte": "images/latte.jpg", "ameri": "images/ameri.jpg", "strawb": "images/strawb.jpg", "ade": "images/ade.jpg", "store": "images/store.jpg"};
var $=function(i){return document.getElementById(i)};
var won=function(n){return n.toLocaleString("ko-KR")+"원"};
var MENUS=[
 {t:"커피 · 음료",photo:"latte",lab:"Coffee",rows:[["아메리카노","벤티 사이즈, 깔끔하고 진한 기본 커피",1500,"ameri"],["아샷추","아이스티에 샷을 더한 인기 음료",2500],["딸기라떼","딸기 과육이 들어간 달콤한 라떼",3000,"strawb"],["라떼","부드러운 우유와 에스프레소",2300,"latte"],["에이드","상큼한 과일 에이드",2000,"ade"]]},
 {t:"브런치 식사",lab:"Brunch",rows:[["파스타","주문 시 음료 제공",9500],["불닭오믈렛","화끈한 불닭 소스의 오믈렛",6500],["쫄면우동","쫄깃한 면에 새콤달콤 양념",5900]]},
 {t:"디저트",photo:"mochiP",lab:"Dessert",rows:[["과일 모찌 (쫀득)","이 집 대표 디저트, 과일이 통째로",null,"mochiP"]]}
];
$("menus").innerHTML=MENUS.map(function(m,i){
 var card='<div class="mcard"><h3>'+m.t+'</h3>'+m.rows.map(function(r){return '<div class="mi">'+(r[3]?'<img class="th" data-ph="'+r[3]+'" alt="'+r[0]+'">':'')+'<div style="flex:1"><b>'+r[0]+'</b><span>'+r[1]+'</span></div><div class="pr">'+(r[2]?won(r[2]):"4개입 12,000원")+'</div></div>'}).join("")+'</div>';
 var img='<div class="mimg">'+(m.photo?'<img class="art" data-ph="'+m.photo+'" alt="'+m.lab+'">':'<div class="tp" role="img" aria-label="'+m.lab+'"><small>PASTA · OMELET · UDON</small><em>'+m.lab+'</em></div>')+'<i>'+m.lab+'</i></div>';
 return '<div class="menu-block'+(i%2?' flip':'')+'">'+card+img+'</div>';
}).join("");
var PRODUCTS=[{n:"과일 모찌 4개입",d:"딸기·샤인머스캣 등 과일 구성",p:12000,c:"4",ph:"mochiP",b:"BEST"},{n:"과일 모찌 8개입",d:"나눠 먹기 좋은 박스",p:22000,c:"8",ph:"mochiO"},{n:"선물세트 12개입",d:"선물 포장 가능",p:32000,c:"12",ph:"mochiD",b:"선물"}];
var qty=PRODUCTS.map(function(){return 0});
$("pgrid").innerHTML=PRODUCTS.map(function(p,i){return '<div class="prod">'+(p.b?'<span class="tag">'+p.b+'</span>':'')+'<img class="art" data-ph="'+p.ph+'" alt="'+p.n+'"><h3>'+p.n+'</h3><p class="d">'+p.d+'</p><div class="row"><span class="pr">'+won(p.p)+'</span><div class="qty"><button type="button" data-i="'+i+'" data-d="-1" aria-label="'+p.n+' 줄이기">−</button><output id="q'+i+'">0</output><button type="button" data-i="'+i+'" data-d="1" aria-label="'+p.n+' 늘리기">+</button></div></div></div>'}).join("");
function draw(){var t=0,c=0;PRODUCTS.forEach(function(p,i){t+=p.p*qty[i];c+=qty[i];$("q"+i).textContent=qty[i]});$("sum").textContent=won(t);$("cnt").textContent=c?"("+c+"박스)":""}
$("pgrid").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var i=+b.dataset.i;qty[i]=Math.max(0,Math.min(10,qty[i]+ +b.dataset.d));draw()});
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
draw();
[].forEach.call(document.querySelectorAll("img[data-ph]"),function(e){e.src=PH[e.dataset.ph]});
