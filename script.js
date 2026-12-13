
"use strict";
var DATA=[
{name:"Python",year:1991,paradigm:"Multi-paradigm",typing:"Dynamic",pop:96,sal:118,jobs:84},
{name:"JavaScript",year:1995,paradigm:"Multi-paradigm",typing:"Dynamic",pop:94,sal:112,jobs:91},
{name:"Java",year:1995,paradigm:"Object-oriented",typing:"Static",pop:82,sal:116,jobs:76},
{name:"TypeScript",year:2012,paradigm:"Multi-paradigm",typing:"Static",pop:78,sal:121,jobs:63},
{name:"C++",year:1985,paradigm:"Multi-paradigm",typing:"Static",pop:74,sal:124,jobs:48},
{name:"C#",year:2000,paradigm:"Object-oriented",typing:"Static",pop:71,sal:110,jobs:55},
{name:"Go",year:2009,paradigm:"Concurrent",typing:"Static",pop:66,sal:132,jobs:39},
{name:"Rust",year:2010,paradigm:"Systems",typing:"Static",pop:61,sal:138,jobs:27},
{name:"PHP",year:1995,paradigm:"Multi-paradigm",typing:"Dynamic",pop:58,sal:92,jobs:44},
{name:"Kotlin",year:2011,paradigm:"Object-oriented",typing:"Static",pop:54,sal:119,jobs:31},
{name:"Swift",year:2014,paradigm:"Object-oriented",typing:"Static",pop:52,sal:117,jobs:29},
{name:"Ruby",year:1995,paradigm:"Object-oriented",typing:"Dynamic",pop:45,sal:108,jobs:22},
{name:"Haskell",year:1990,paradigm:"Functional",typing:"Static",pop:31,sal:126,jobs:8},
{name:"Elixir",year:2011,paradigm:"Functional",typing:"Dynamic",pop:28,sal:124,jobs:7}
];
var $=function(id){return document.getElementById(id);};
var favs=[];try{favs=JSON.parse(localStorage.getItem("tousi036_favs")||"[]");}catch(e){favs=[];}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function median(a){if(!a.length)return 0;var s=a.slice().sort(function(x,y){return x-y;}),m=Math.floor(s.length/2);return s.length%2?s[m]:(s[m-1]+s[m])/2;}
function mean(a){return a.length?a.reduce(function(x,y){return x+y;},0)/a.length:0;}
function corr(xs,ys){if(xs.length<3)return null;var mx=mean(xs),my=mean(ys),num=0,dx=0,dy=0;
 for(var i=0;i<xs.length;i++){num+=(xs[i]-mx)*(ys[i]-my);dx+=(xs[i]-mx)*(xs[i]-mx);dy+=(ys[i]-my)*(ys[i]-my);}
 return (dx&&dy)?num/Math.sqrt(dx*dy):null;}
function filtered(){
 var q=$("q").value.trim().toLowerCase(),p=$("paradigm").value,t=$("typing").value,ms=parseFloat($("minSal").value);
 $("err").textContent="";
 if($("minSal").value!==""&&(isNaN(ms)||ms<0)){$("err").textContent="Minimum salary must be a number of 0 or more.";ms=0;}
 var rows=DATA.filter(function(d){return(!q||d.name.toLowerCase().indexOf(q)>-1)&&(!p||d.paradigm===p)&&(!t||d.typing===t)&&(isNaN(ms)||d.sal>=ms);});
 var s=$("sort").value;
 rows.sort(function(a,b){return s==="name"?a.name.localeCompare(b.name):s==="year"?a.year-b.year:b[s]-a[s];});
 return rows;
}
function render(){
 var rows=filtered();
 $("count").textContent=rows.length;
 if(!rows.length){
   $("stats").innerHTML="";$("chart").innerHTML='<div class="empty">No languages match — clear a filter to see the chart.</div>';
   $("tableWrap").innerHTML='<div class="empty">No languages match these filters.</div>';
   $("insight").textContent="Nothing to analyse for this filter combination.";return;
 }
 var sals=rows.map(function(d){return d.sal;}),pops=rows.map(function(d){return d.pop;});
 var top=rows.slice().sort(function(a,b){return b.pop-a.pop;})[0];
 var bestPay=rows.slice().sort(function(a,b){return b.sal-a.sal;})[0];
 var c=corr(pops,sals);
 var cards=[[rows.length,"Languages shown"],["$"+Math.round(median(sals))+"k","Median salary (sample)"],["$"+Math.round(mean(sals))+"k","Mean salary (sample)"],[top.name,"Most popular here"],[bestPay.name+" $"+bestPay.sal+"k","Highest salary here"],[c===null?"n/a":c.toFixed(2),"Popularity vs salary correlation"]];
 $("stats").innerHTML=cards.map(function(x){return '<div class="stat"><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div>';}).join("");
 $("tableWrap").innerHTML="<table><thead><tr><th>Language</th><th>Year</th><th>Paradigm</th><th>Typing</th><th>Pop.</th><th>Salary</th><th>Jobs (k)</th><th>Save</th></tr></thead><tbody>"+
  rows.map(function(d){var on=favs.indexOf(d.name)>-1;
   return "<tr><td><strong>"+esc(d.name)+"</strong></td><td>"+d.year+"</td><td>"+esc(d.paradigm)+"</td><td>"+d.typing+"</td><td>"+d.pop+"</td><td>$"+d.sal+"k</td><td>"+d.jobs+"</td>"+
   '<td><button class="fav'+(on?" on":"")+'" data-fav="'+esc(d.name)+'" aria-pressed="'+on+'">'+(on?"Saved":"Save")+"</button></td></tr>";}).join("")+"</tbody></table>";
 var max=Math.max.apply(null,pops);
 $("chart").innerHTML=rows.slice().sort(function(a,b){return b.pop-a.pop;}).map(function(d){
   return '<div class="bar-row"><span>'+esc(d.name)+'</span><div class="bar-track"><div class="bar" style="width:'+Math.round(d.pop/max*100)+'%"></div></div><span>'+d.pop+"</span></div>";}).join("");
 $("insight").textContent=c===null?"Add at least 3 languages to compute a popularity–salary correlation.":
  "Across these "+rows.length+" sample languages the popularity–salary correlation is "+c.toFixed(2)+
  (c<-0.2?": in this sample, rarer specialist languages tend to pay more than the most popular ones.":
   c>0.2?": in this sample, more popular languages also tend to pay more.":
   ": in this sample there is no strong link between popularity and pay.")+
  " Correlation is not causation, and these are sample values.";
 Array.prototype.forEach.call(document.querySelectorAll("[data-fav]"),function(btn){
  btn.addEventListener("click",function(){var n=btn.getAttribute("data-fav"),i=favs.indexOf(n);
   if(i>-1)favs.splice(i,1);else favs.push(n);
   try{localStorage.setItem("tousi036_favs",JSON.stringify(favs));}catch(e){}
   render();});});
}
(function init(){
 var pars=[];DATA.forEach(function(d){if(pars.indexOf(d.paradigm)<0)pars.push(d.paradigm);});
 pars.sort().forEach(function(p){var o=document.createElement("option");o.textContent=p;$("paradigm").appendChild(o);});
 ["q","paradigm","typing","minSal","sort"].forEach(function(id){$(id).addEventListener("input",render);$(id).addEventListener("change",render);});
 render();
})();
window.App036={data:DATA,filtered:filtered,median:median,corr:corr,render:render};
