"use strict";
/* ---------- Daten ---------- */
const SKINS=[["pur","Pur"],["jawort","Ja-Wort"],["winter","Winter"],["dschungel","Dschungel"],["all","Weltall"],["pixel","Pixel"],["meer","Meer"],["regenbogen","Regenbogen"],["bonbon","Bonbon"]];
const SKIN_IDS=SKINS.map(s=>s[0]);
const NAMES=["Wunschbande","Wünschli","Schenkli","Wunschfunke","Wunschwolke"];
const OCC={geburtstag:["Geburtstag","bonbon"],weihnachten:["Weihnachten","winter"],hochzeit:["Hochzeit","jawort"],baby:["Baby","regenbogen"],einschulung:["Einschulung","dschungel"],anderes:["Anderer Anlass","pur"]};
const P={
 gift:'<path d="M4 11h16v9H4zM3 7.500h18V11H3zM12 7.500V20M12 7.500C8 7.500 6 6 7 4.300S11 4 12 7.500zM12 7.500c4 0 6-1.500 5-3.200S13 4 12 7.500z"/>',
 skate:'<path d="M7 3h6v7.500l5.500 1.500a2 2 0 0 1 1.500 2V16H5V5a2 2 0 0 1 2-2zM13 6h-3M13 9h-3"/><circle cx="8" cy="19" r="2"/><circle cx="17" cy="19" r="2"/>',
 book:'<path d="M12 6C9.500 4 6 4 3.500 5v14C6 18 9.500 18 12 20c2.500-2 6-2 8.500-1V5C18 4 14.500 4 12 6zM12 6v14"/>',
 ticket:'<path d="M3 7h18v3.500a1.700 1.700 0 0 0 0 3.500V17H3v-3a1.700 1.700 0 0 0 0-3.500zM14.500 7v2M14.500 11v2M14.500 15v2"/>',
 shirt:'<path d="M8.500 4 3 7l2 4.500 2-1V20h10v-9.500l2 1L21 7l-5.500-3a3.500 3.500 0 0 1-7 0z"/>',
 game:'<path d="M7 7.500h10a4.500 4.500 0 0 1 4.300 5.500l-.8 3.500a2.500 2.500 0 0 1-4.500.8L15 15.500H9l-1 1.800a2.500 2.500 0 0 1-4.500-.8L2.700 13A4.500 4.500 0 0 1 7 7.500zM8 10v3M6.500 11.500h3M15.500 10.500h.01M17.500 12.500h.01"/>',
 home:'<path d="M3.500 11.500 12 4l8.500 7.500M6 9.500V20h12V9.500M10 20v-5.500h4V20"/>',
 travel:'<path d="M4 8h16v11H4zM9 8V5h6v3M8 8v11M16 8v11"/>',
 music:'<path d="M9 18V5.500l10-2V16"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
 heart:'<path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500c0 3-2 6.500-9 11.500z"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',
 share:'<path d="M12 15V3.500M8 7l4-3.500L16 7M6 11H4.500v9.500h15V11H18"/>',
 brush:'<path d="M20 4c-5 2-9 6-10.500 9.500l2 2C15 14 19 9.500 20 4zM9 14.500c-3 0-3 3-5 4.500 3 1.500 7 .5 7-2.500z"/>',
 pen:'<path d="M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19z"/>',check:'<path d="M5 12.500l4.500 4.500L19 7"/>',star:'<path d="M12 3l2.700 5.900 6.300.7-4.700 4.300 1.300 6.300L12 17l-5.600 3.200 1.300-6.300L3 9.600l6.300-.7z"/>'};
const PICS=["gift","skate","book","ticket","shirt","game","home","travel","music","heart"];
const KEY="wunschliste-proto-1";
const uid=()=>Math.random().toString(36).slice(2,9);
const inDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString("sv")};
const W=(title,price,icon,stars,o={})=>({id:uid(),title,price,cur:"CHF",icon,stars,note:"",url:"",img:"",pool:false,...o});
function demo(){return{name:"Wunschbande",lists:[
 {id:"demo-geb",title:"Linas Geburtstag",occ:"geburtstag",date:inDays(24),skin:"bonbon",sizes:"Kleider 146, Schuhe 37",wishes:[
  W("Rollschuhe",59.9,"skate",3,{note:"Grösse 37, am liebsten mit Leuchtrollen"}),W("Fantasy-Buch, Band 3",18.5,"book",2),
  W("Zoobesuch mit Opa",null,"ticket",3,{note:"Kein Geschenk zum Auspacken, aber das Beste"}),W("Kamera für Anfänger",180,"gift",2,{pool:true,note:"Gerne gebraucht"}),
  W("Gemütlicher Kapuzenpulli",39,"shirt",1,{note:"Grösse 146, lila"})]},
 {id:"demo-hz",title:"Anna & Jonas",occ:"hochzeit",date:inDays(160),skin:"jawort",sizes:"",wishes:[
  W("Beitrag zur Reisekasse",1500,"travel",3,{pool:true,note:"Zwei Wochen Norwegen"}),W("Gusseiserner Bräter",220,"home",2,{pool:true}),W("Gutschein für unser Lieblingsrestaurant",null,"ticket",2)]},
 {id:"demo-wn",title:"Weihnachten bei uns",occ:"weihnachten",date:(()=>{const n=new Date(),y=n.getFullYear();return(new Date(y,11,25)>n?y:y+1)+"-12-24"})(),skin:"winter",sizes:"",wishes:[W("Brettspiel für alle",45,"game",3),W("Warme Wintersocken",19,"shirt",1)]}],
 res:{"demo-geb":{}}}}
let S;try{S=JSON.parse(localStorage.getItem(KEY))||demo()}catch{S=demo()}
let guest=null; // Liste aus einem geteilten Link
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{toast("Der Speicher ist voll. Entferne ein paar Fotos.")}}

/* ---------- Helfer ---------- */
function h(tag,a,...kids){const e=document.createElement(tag);for(const k in a||{}){const v=a[k];if(v==null||v===false)continue;
 if(k.startsWith("on"))e.addEventListener(k.slice(2),v);else if(k==="class")e.className=v;else if(k==="value")e.value=v;else if(k==="checked")e.checked=v;else e.setAttribute(k,v===true?"":v)}
 for(const c of kids.flat(9))if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c));return e}
const svg=s=>{const t=document.createElement("template");t.innerHTML=s;return t.content.firstChild||""}; // nur fester Code, nie Nutzertext
const ic=n=>svg(`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`);
const scene=k=>SCENES[k]?svg(SCENES[k]):null;
const safeUrl=u=>{try{const x=new URL(u);return/^https?:$/.test(x.protocol)?x.href:""}catch{return""}};
// holt den Link aus geteiltem Text wie «Tagesangebot - Shop https://…»
const findUrl=t=>{t=String(t||"").trim();const m=t.match(/https?:\/\/[^\s<>"«»]+/i);if(m)return safeUrl(m[0].replace(/[.,;:!?)\]]+$/,""));return/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}(\/\S*)?$/i.test(t)?safeUrl("https://"+t):""};
const isAmazon=u=>{try{return/(^|\.)(amazon\.[a-z.]+|amzn\.(to|eu))$/.test(new URL(u).hostname)}catch{return false}};
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,"")}catch{return""}};
const money=(n,c)=>`${c==="EUR"?"€":"CHF"} ${Number(n).toFixed(2).replace(/\.00$/,".–")}`;
const num=v=>{let t=String(v??"").replace(/[^\d.,]/g,"").replace(/[.,]$/,"");if(/[.,]\d{3}$/.test(t)&&!/^0/.test(t))t=t.replace(/[.,]/g,"");else t=t.replace(/[.,](?=.*[.,])/g,"").replace(",",".");const n=parseFloat(t);return isFinite(n)&&n>0?Math.round(n*100)/100:null};
function days(d){if(!d)return"";const n=Math.round((new Date(d+"T00:00")-new Date(new Date().toDateString()))/864e5);return n>1?`noch ${n} Tage`:n===1?"morgen":n===0?"heute!":"schon gefeiert"}
let tt;function toast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),3200)}
const bodySkin=s=>{document.body.style.background=s==="all"?"#141033":getComputedStyle(document.querySelector(".screen")).backgroundColor};

/* ---------- Teilen: die Liste steckt komplett im Link ---------- */
const b64=u=>btoa(Array.from(u,c=>String.fromCharCode(c)).join("")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const unb64=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
const pipe=async(u,T)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
async function encode(l){const o=[l.id,l.title,l.occ,l.date,l.skin,l.sizes,l.wishes.map(w=>[w.id,w.title,w.price,w.cur,w.icon,w.stars,w.note,w.url,/^https/.test(w.img)?w.img:"",w.pool?1:0]),S.name];
 const u=new TextEncoder().encode(JSON.stringify(o));
 if(window.CompressionStream)return"z"+b64(await pipe(u,new CompressionStream("deflate-raw")));return"j"+b64(u)}
async function decode(s){if(s.length>60000)throw 0;let u=unb64(s.slice(1));if(s[0]==="z")u=await pipe(u,new DecompressionStream("deflate-raw"));
 const o=JSON.parse(new TextDecoder().decode(u)),str=(v,n)=>String(v??"").slice(0,n);
 return{id:"g-"+str(o[0],20),title:str(o[1],80),occ:OCC[o[2]]?o[2]:"anderes",date:/^\d{4}-\d\d-\d\d$/.test(o[3])?o[3]:"",skin:SKIN_IDS.includes(o[4])?o[4]:"pur",sizes:str(o[5],120),app:str(o[7],30),
  wishes:o[6].slice(0,100).map(w=>({id:str(w[0],20),title:str(w[1],120),price:num(w[2]),cur:w[3]==="EUR"?"EUR":"CHF",icon:PICS.includes(w[4])?w[4]:"gift",stars:Math.min(3,Math.max(1,w[5]|0)),note:str(w[6],300),url:safeUrl(w[7]),img:/^https:/.test(w[8])?safeUrl(w[8]):"",pool:!!w[9]}))}}

/* ---------- Bausteine ---------- */
const pic=w=>{const d=h("div",{class:"pic"});const fall=()=>d.replaceChildren(ic(w.icon));if(w.img)d.append(h("img",{src:w.img,alt:"",loading:"lazy",onerror:fall}));else fall();return d};
const stars=n=>h("div",{class:"stars",role:"img","aria-label":`Herzenswunsch ${n} von 3`},Array.from({length:n},()=>ic("star")));
const wishBody=(w,buy)=>h("div",{class:"body"},h("h3",{},w.title),
 h("div",{class:"meta"},isAmazon(w.url)?null:w.price?h("span",{class:"price"},money(w.price,w.cur)):null,w.pool?h("div",{},"Zusammenlegen möglich"):null,w.note?h("div",{},w.note):null,
  w.url&&buy?h("a",{class:"link",style:"display:inline-block",href:w.url,target:"_blank",rel:"noopener noreferrer"},isAmazon(w.url)?"Aktuellen Preis bei Amazon prüfen":`Ansehen bei ${host(w.url)}`):null),stars(w.stars));
const head=(l,bar,sub)=>h("header",{class:"head"},scene(l.skin),h("div",{class:"wrap"},h("div",{class:"bar"},bar),h("h1",{},l.title),h("p",{class:"count"},sub)));
const ibtn=(i,label,f)=>h("button",{class:"iconbtn","aria-label":label,onclick:f},ic(i));
const btn=(t,f,c="",i)=>h("button",{class:"btn "+c,onclick:f,type:"button"},i?ic(i):null,t);
let opener=null;
function sheet(skin,title,...kids){document.getElementById("toast").classList.remove("on");const root=document.getElementById("sheet-root");if(!root.firstChild)opener=document.activeElement;
 const s=h("div",{class:"sheet","data-skin":skin,role:"dialog","aria-modal":"true","aria-label":title,tabindex:"-1"},h("header",{},h("h2",{},title),ibtn("x","Schliessen",closeSheet)),kids);
 root.replaceChildren(h("div",{class:"back",onclick:e=>{if(e.target===e.currentTarget)closeSheet()}},s));document.body.style.overflow="hidden";s.focus({preventScroll:true})}
function closeSheet(){document.getElementById("sheet-root").replaceChildren();document.body.style.overflow="";opener?.isConnected&&opener.focus({preventScroll:true})}
addEventListener("keydown",e=>{const s=document.querySelector(".sheet");if(!s)return;if(e.key==="Escape")closeSheet();
 if(e.key==="Tab"){const f=[...s.querySelectorAll("button,input,select,textarea,a")].filter(x=>x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&(document.activeElement===a||document.activeElement===s)){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
const ask=(skin,title,text,label,fn)=>sheet(skin,title,h("p",{class:"meta"},text),h("div",{class:"stack"},btn(label,()=>{closeSheet();fn()},"wide"),btn("Abbrechen",closeSheet,"sec wide")));
const field=(l,el)=>h("label",{class:"f"},h("span",{},l),el);
const input=(a={})=>h("input",{class:"in",...a});

/* ---------- Start ---------- */
function home(){const app=document.getElementById("app");document.title=S.name+" – Prototyp";
 app.replaceChildren(h("main",{class:"screen home","data-skin":"pur"},h("div",{class:"wrap"},h("h1",{},S.name),
  h("p",{class:"lead"},"Wünsche sammeln, Link verschicken, gemeinsam schenken. Wer schenkt, braucht kein Konto."),
  h("div",{class:"cards"},S.lists.map(l=>h("button",{class:"card","data-skin":l.skin,onclick:()=>go("#/liste/"+l.id)},scene(l.skin),h("span",{class:"t"},l.title),h("span",{class:"c"},days(l.date)||OCC[l.occ][0])))),
  btn("Neue Liste",()=>listSheet(),"wide","plus"),
  h("section",{class:"names"},h("h2",{},"Welcher Name gefällt euch?"),h("p",{class:"meta"},"Antippen, und die ganze App heisst so."),
   h("div",{class:"chips"},NAMES.map(n=>h("button",{class:"chip","aria-pressed":String(n===S.name),onclick:()=>{S.name=n;save();const y=scrollY;home();scrollTo(0,y)}},n))),
   field("Eigene Idee",input({value:NAMES.includes(S.name)?"":S.name,maxlength:24,placeholder:"Name eintippen",onchange:e=>{const v=e.target.value.trim();if(v){S.name=v;save();home()}}}))),
  h("p",{class:"note small"},"Das ist ein Prototyp. Alles wird nur auf diesem Gerät gespeichert, Reservierungen wandern noch nicht zu anderen Geräten."),
  h("button",{class:"link",onclick:()=>ask("pur","Zurücksetzen?","Alle Listen auf diesem Gerät werden gelöscht und die Beispiele kommen zurück.","Alles zurücksetzen",()=>{S=demo();save();home()})},"Prototyp zurücksetzen"))));bodySkin("pur")}

function listSheet(l){const isNew=!l;l=l||{occ:"geburtstag",title:"",date:"",sizes:""};
 const t=input({value:l.title,maxlength:60,placeholder:"z. B. Linas Geburtstag"}),d=input({type:"date",value:l.date}),z=input({value:l.sizes,maxlength:100,placeholder:"z. B. Kleider 146, Schuhe 37"}),
 o=h("select",{class:"in"},Object.entries(OCC).map(([k,v])=>h("option",{value:k,selected:k===l.occ},v[0])));
 sheet(isNew?"pur":l.skin,isNew?"Neue Liste":"Liste bearbeiten",h("form",{onsubmit:e=>{e.preventDefault();const title=t.value.trim();if(!title){t.focus();return toast("Gib der Liste einen Namen.")}
  Object.assign(l,{title,date:d.value,sizes:z.value.trim(),occ:o.value});if(isNew){l.id=uid();l.skin=OCC[l.occ][1];l.wishes=[];S.lists.push(l)}save();closeSheet();isNew?go("#/liste/"+l.id):route()}},
  field("Name der Liste",t),field("Anlass",o),field("Datum",d),field("Grössen (freiwillig)",z),h("div",{class:"stack"},h("button",{class:"btn wide"},isNew?"Liste anlegen":"Speichern"),
  isNew?null:h("button",{class:"link",type:"button",onclick:()=>ask(l.skin,"Liste löschen?",`«${l.title}» wird mit allen Wünschen gelöscht.`,"Liste löschen",()=>{S.lists=S.lists.filter(x=>x!==l);delete S.res[l.id];save();go("#/")})},"Liste löschen"))))}

/* ---------- Eigene Liste ---------- */
function owner(l){document.title=l.title;
 document.getElementById("app").replaceChildren(h("main",{class:"screen","data-skin":l.skin},
  head(l,[ibtn("back","Zur Übersicht",()=>go("#/")),ibtn("pen","Liste bearbeiten",()=>listSheet(l))],days(l.date)||OCC[l.occ][0]),
  h("div",{class:"wrap"},l.sizes?h("p",{class:"sizes"},h("b",{},"Grössen"),l.sizes):null,
   l.wishes.length?h("ul",{class:"wishes"},l.wishes.map(w=>h("li",{class:"wish"},pic(w),wishBody(w),h("div",{class:"act"},btn("Bearbeiten",()=>wishSheet(l,w),"sec","pen"))))):h("p",{class:"empty"},"Noch keine Wünsche. Füge einen Link aus einem Shop ein oder schreib einfach auf, was du dir wünschst."),
   l.wishes.length?h("button",{class:"link",onclick:()=>ask(l.skin,"Ist das Fest vorbei?","Achtung, Überraschung! Hier steht, wer was schenkt.","Danke-Liste zeigen",()=>thanks(l))},"Nach dem Fest: Danke-Liste öffnen"):null),
  h("div",{class:"dock"},h("div",{},btn("Wunsch",()=>wishSheet(l),"","plus"),btn("Skin",()=>skinSheet(l),"sec","brush"),btn("Teilen",()=>shareSheet(l),"sec","share")))));bodySkin(l.skin)}

function skinSheet(l){sheet("pur","Skin wählen",h("div",{class:"skins"},SKINS.map(([k,n])=>h("button",{class:"skin","data-skin":k,"aria-pressed":String(k===l.skin),onclick:()=>{l.skin=k;save();route();closeSheet()}},scene(k),h("b",{},n)))),h("p",{class:"note small",style:"margin-top:14px"},"Wer den Link bekommt, sieht die Liste im selben Skin."))}

/* Vorschau über den Dienst Microlink, weil eine reine GitHub-Seite fremde Shops nicht lesen darf */
async function ask1(u,rules){const q=new URLSearchParams({url:u,...rules}),c=new AbortController(),t=setTimeout(()=>c.abort(),16000);
 try{const j=await(await fetch("https://api.microlink.io/?"+q,{signal:c.signal})).json();if(j.status!=="success")throw 0;return j.data}finally{clearTimeout(t)}}
/* Preis aus den strukturierten Produktdaten (schema.org), die viele Shops für Suchmaschinen mitliefern */
function fromLd(raw){const out=[];for(const t of[].concat(raw||[])){let j;try{j=JSON.parse(String(t).trim())}catch{continue}
  const walk=(o,d=0)=>{if(!o||typeof o!=="object"||d>6)return;if(Array.isArray(o))return o.forEach(x=>walk(x,d+1));if([].concat(o["@type"]).some(x=>/^Product(Group)?$/.test(x)))out.push(o);for(const k of["@graph","mainEntity","itemListElement","item","hasVariant"])walk(o[k],d+1)};walk(j)}
 for(const p of out)for(const o of[].concat(p.offers||[])){const s=[].concat(o?.priceSpecification||[])[0]||{},price=num(o?.price??o?.lowPrice??s.price);if(price)return{price,cur:o.priceCurrency||s.priceCurrency,name:p.name,url:safeUrl(p.url||o.url||""),many:out.length>1}}
 return{}}
async function readLink(u){let d;try{d=await ask1(u,{"data.price.selector":'meta[property="product:price:amount"],meta[property="og:price:amount"],[itemprop="price"]',"data.price.attr":"content","data.cur.selector":'meta[property="product:price:currency"],meta[property="og:price:currency"],[itemprop="priceCurrency"]',"data.cur.attr":"content","data.ld.selectorAll":'script[type="application/ld+json"]',"data.ld.attr":"html"})}catch{d=await ask1(u,{})}
 const l=fromLd(d.ld);return{title:d.title,image:d.image,url:safeUrl(d.url||""),price:num(d.price)||l.price||null,cur:d.cur||l.cur,product:l.many?"":l.url}}
function shrink(file){return new Promise((ok,no)=>{const i=new Image,u=URL.createObjectURL(file);i.onload=()=>{const k=Math.min(1,420/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",.75))};i.onerror=no;i.src=u})}

function wishSheet(l,w,preset){const isNew=!w,v=w?{...w}:W("",null,"gift",2,{url:preset||""});
 const link=input({value:v.url,placeholder:"Link hier einfügen",inputmode:"url",autocomplete:"off",autocapitalize:"off",spellcheck:"false"}),title=input({value:v.title,maxlength:120,placeholder:"Was wünschst du dir?"}),
 price=input({value:v.price??"",inputmode:"decimal",placeholder:"0.00"}),cur=h("select",{class:"in"},["CHF","EUR"].map(c=>h("option",{value:c,selected:c===v.cur},c))),
 note=h("textarea",{class:"in",maxlength:300,placeholder:"z. B. Grösse M, Farbe Blau"});note.value=v.note;const pool=h("input",{type:"checkbox",checked:v.pool});
 const msg=h("div",{class:"msg",hidden:true,role:"status"}),prev=h("div",{class:"preview"}),icons=h("div",{class:"icons"}),st=h("div",{class:"starpick"});
 const say=t=>{msg.hidden=!t;msg.textContent=t||""};
 const file=h("input",{type:"file",accept:"image/*",hidden:true,onchange:async e=>{const f=e.target.files[0];if(!f)return;try{v.img=await shrink(f);draw()}catch{say("Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.")}}});
 const draw=()=>{prev.replaceChildren(pic(v),h("div",{},btn(v.img?"Anderes Foto":"Eigenes Foto",()=>file.click(),"sec"),v.img?h("button",{class:"link",type:"button",style:"display:block",onclick:()=>{v.img="";draw()}},"Bild entfernen"):null),file);
  icons.replaceChildren(...PICS.map(p=>h("button",{type:"button","aria-label":"Symbol "+p,"aria-pressed":String(p===v.icon&&!v.img),onclick:()=>{v.icon=p;v.img="";draw()}},ic(p))));
  st.replaceChildren(...[1,2,3].map(n=>h("button",{type:"button",class:n<=v.stars?"on":"","aria-label":n+" von 3 Sternen",onclick:()=>{v.stars=n;draw()}},ic("star"))))};draw();
 let busy=false,last="";const read=async()=>{const u=findUrl(link.value);if(!u)return say("Darin steckt kein Link. Kopier die Adresse der Produktseite und füg sie hier ein.");link.value=u;if(busy||u===last)return;
  if(isAmazon(u))return say("Bei Amazon liest die App nichts aus. Trag den Namen selbst ein, den Preis sehen Schenkende direkt dort.");
  busy=true;last=u;say("Lese die Produktseite …");try{const d=await readLink(u);if(isAmazon(d.url)){link.value=last=d.url;busy=false;return say("Der Link führt zu Amazon. Dort liest die App nichts aus, trag den Namen selbst ein.")}const real=d.product||d.url;if(real&&host(u)!==host(real))link.value=last=real;const daily=/daily-?deal|tagesangebot|deal-?of-?the-?day/i.test(real);
   if(d.title&&!title.value)title.value=d.title.slice(0,120);if(d.image?.url&&/^https:/.test(d.image.url))v.img=d.image.url;const p=d.price;if(p)price.value=p;if(d.cur==="EUR"||d.cur==="CHF")cur.value=d.cur;draw();
   say(daily?"Achtung, das ist eine Tagesangebot-Seite und zeigt morgen etwas anderes. Öffne das Produkt selbst und kopier dessen Link.":p?"Gefunden. Prüf kurz, ob alles stimmt.":"Bild und Name gefunden, der Preis fehlt. Trag ihn unten ein.")}catch{last="";say("Dieser Shop gibt keine Vorschau heraus. Trag Name und Preis selbst ein, der Link bleibt erhalten.")}busy=false};
 link.addEventListener("paste",()=>setTimeout(read));
 sheet(l.skin,isNew?"Neuer Wunsch":"Wunsch bearbeiten",h("form",{onsubmit:e=>{e.preventDefault();const t=title.value.trim();if(!t){title.focus();return say("Der Wunsch braucht noch einen Namen.")}
   Object.assign(v,{title:t,url:findUrl(link.value),price:num(price.value),cur:cur.value,note:note.value.trim(),pool:pool.checked});if(w)Object.assign(w,v);else l.wishes.push(v);save();closeSheet();route();toast(isNew?"Auf der Liste":"Gespeichert")}},
  field("Link aus dem Shop (freiwillig)",link),btn("Link einlesen",read,"sec wide"),msg,h("p",{class:"small meta"},"Zum Einlesen geht der Link an den Dienst Microlink."),
  field("Wunsch",title),h("div",{class:"row"},field("Preis",price),field("Währung",cur)),prev,icons,h("div",{style:"margin-top:14px"},h("span",{class:"lab"},"Wie sehr wünschst du es dir?"),st),field("Notiz",note),
  h("label",{class:"check"},pool,h("span",{},"Mehrere dürfen zusammenlegen")),h("div",{class:"stack"},h("button",{class:"btn wide"},isNew?"Auf die Liste":"Speichern"),
  isNew?null:h("button",{class:"link",type:"button",onclick:()=>ask(l.skin,"Wunsch löschen?",`«${w.title}» verschwindet von der Liste.`,"Wunsch löschen",()=>{l.wishes=l.wishes.filter(x=>x!==w);save();route()})},"Wunsch löschen"))))}

async function shareSheet(l){const framed=self!==top,url=location.href.split(/[?#]/)[0]+"#/g/"+await encode(l),text=`${l.title}: Hier ist die Wunschliste.`;
 const f=input({value:url,readonly:true,onfocus:e=>e.target.select(),"aria-label":"Link zur Liste"});const own=l.wishes.some(w=>w.img.startsWith("data:"));
 sheet(l.skin,"Liste teilen",framed?h("p",{class:"msg"},"In dieser Vorschau funktioniert der Link nicht. Auf der eigenen Internetseite schon."):[f,h("div",{class:"stack"},
  btn("Link kopieren",async()=>{try{await navigator.clipboard.writeText(url);toast("Link kopiert")}catch{f.select();toast("Link markiert. Jetzt kopieren.")}},"wide"),
  h("a",{class:"btn sec wide",href:"https://wa.me/?text="+encodeURIComponent(text+" "+url),target:"_blank",rel:"noopener"},"Per WhatsApp schicken"),
  navigator.share?btn("Andere App",()=>navigator.share({title:l.title,text,url}).catch(()=>{}),"sec wide"):null)],
  h("div",{class:"stack"},btn("So sieht es Oma",()=>{closeSheet();go("#/gast/"+l.id)},framed?"wide":"sec wide")),
  h("p",{class:"note small",style:"margin-top:14px"},"Alle Wünsche stecken im Link selbst. Jeder mit dem Link kann sie lesen."+(own?" Eigene Fotos reisen im Prototyp noch nicht mit.":"")))}

function thanks(l){const r=S.res[l.id]||{},rows=l.wishes.filter(w=>r[w.id]);
 sheet(l.skin,"Danke-Liste",rows.length?rows.map(w=>{const x=r[w.id],who=x.full||x.parts.map(p=>`${p.name} (${money(p.amt,w.cur)})`).join(", ");return h("label",{class:"check"},h("input",{type:"checkbox",checked:x.thx,onchange:e=>{x.thx=e.target.checked;save()}}),h("span",{},h("b",{},w.title),h("br"),`${who}, bedankt`))}):h("p",{class:"msg"},"Noch hat niemand etwas reserviert. Probier es über «Teilen» und «So sieht es Oma» aus."))}

/* ---------- Gästeansicht ---------- */
function guestView(l,own){document.title=l.title;const R=S.res[l.id]=S.res[l.id]||{};
 const item=w=>{const x=R[w.id];let act;
  if(x?.full)act=[h("div",{class:"taken"},ic("check"),x.me?"Du schenkst das":"Schon vergeben"),x.me?h("button",{class:"link",onclick:()=>{delete R[w.id];save();route()}},"Doch nicht"):null];
  else if(w.pool){const sum=(x?.parts||[]).reduce((a,p)=>a+p.amt,0);act=[w.price?h("div",{},h("div",{class:"poolbar"},h("i",{style:`width:${Math.min(100,sum/w.price*100)}%`})),h("div",{class:"small",style:"margin-top:5px"},`${money(sum,w.cur)} von ${money(w.price,w.cur)}`)):null,
    x?.org&&x.parts.some(p=>p.me)?h("div",{class:"small"},`${x.org.name} organisiert den Kauf. `,x.org.pay?`Geld an: ${x.org.pay}`:""):null,
    w.price&&sum>=w.price?h("div",{class:"taken"},ic("check"),"Zusammen geschafft"):btn("Ich lege mit",()=>poolSheet(l,w,R)),x?null:h("button",{class:"link",onclick:()=>giveSheet(l,w,R)},"Ganz allein schenken")]}
  else act=btn("Das schenke ich",()=>giveSheet(l,w,R));
  return h("li",{class:"wish"},pic(w),wishBody(w,true),h("div",{class:"act"},act))};
 document.getElementById("app").replaceChildren(h("main",{class:"screen","data-skin":l.skin},head(l,[own?ibtn("back","Zurück zur eigenen Ansicht",()=>go("#/liste/"+l.id)):h("span"),h("span")],days(l.date)||OCC[l.occ][0]),
  h("div",{class:"wrap"},h("p",{class:"intro"},"Such dir etwas aus. Die Reservierung bleibt geheim, andere Schenkende sehen nur, was schon vergeben ist."),l.sizes?h("p",{class:"sizes"},h("b",{},"Grössen"),l.sizes):null,
  h("ul",{class:"wishes"},l.wishes.map(item)),h("p",{class:"note small"},"Prototyp: Reservierungen bleiben vorerst auf diesem Gerät."),own?null:h("button",{class:"link",onclick:()=>go("#/")},"Eigene Wunschliste anlegen"))));bodySkin(l.skin)}
function giveSheet(l,w,R){const n=input({maxlength:40,placeholder:"z. B. Oma Ruth",autocomplete:"given-name"});sheet(l.skin,w.title,h("form",{onsubmit:e=>{e.preventDefault();const name=n.value.trim();if(!name){n.focus();return toast("Trag deinen Namen ein.")}R[w.id]={full:name,me:true};save();closeSheet();route();toast("Reserviert")}},
  h("p",{class:"meta"},"Dein Name erscheint erst nach dem Fest auf der Danke-Liste."),field("Dein Name",n),h("button",{class:"btn wide"},"Das schenke ich")))}
function poolSheet(l,w,R){const x=R[w.id],sum=(x?.parts||[]).reduce((a,p)=>a+p.amt,0),rest=w.price?Math.round((w.price-sum)*100)/100:null;
 const n=input({maxlength:40,placeholder:"z. B. Tante Eva",autocomplete:"given-name"}),a=input({inputmode:"decimal",placeholder:rest?"höchstens "+rest:"40"}),o=h("input",{type:"checkbox"}),p=input({maxlength:80,placeholder:"TWINT-Nummer, PayPal oder IBAN"}),pf=field("So bekommst du das Geld der anderen",p);pf.hidden=true;o.addEventListener("change",()=>pf.hidden=!o.checked);
 sheet(l.skin,w.title,h("form",{onsubmit:e=>{e.preventDefault();const name=n.value.trim(),amt=num(a.value);if(!name){n.focus();return toast("Trag deinen Namen ein.")}if(!amt||(rest&&amt>rest)){a.focus();return toast(rest?`Trag einen Betrag bis ${money(rest,w.cur)} ein.`:"Trag einen Betrag ein.")}
   const y=R[w.id]=R[w.id]||{parts:[]};y.parts.push({name,amt,me:true});if(o.checked)y.org={name,pay:p.value.trim()};save();closeSheet();route();toast("Du legst mit")}},
  field("Dein Name",n),field(`Dein Beitrag in ${w.cur}`,a),h("div",{class:"chips"},[10,20,40,50].filter(q=>!rest||q<=rest).map(q=>h("button",{class:"chip",type:"button",onclick:()=>a.value=q},money(q,w.cur)))),
  x?.org?h("p",{class:"msg"},`${x.org.name} organisiert den Kauf.`):[h("label",{class:"check"},o,h("span",{},"Ich organisiere den Kauf")),pf],h("p",{class:"small meta"},"Geld fliesst direkt untereinander, nie über die App. Zahlungsangaben sehen nur Leute, die mitlegen."),h("button",{class:"btn wide",style:"margin-top:12px"},"Ich lege mit")))}

/* ---------- Navigation ---------- */
const go=x=>{if(location.hash===x)route();else location.hash=x};
let lastHash=null;
async function route(){const p=location.hash.split("/"),mine=S.lists.find(l=>l.id===p[2]),same=lastHash===location.hash,y=scrollY;lastHash=location.hash;
 if(p[1]==="liste"&&mine)owner(mine);else if(p[1]==="gast"&&mine)guestView(mine,true);
 else if(p[1]==="g"){try{if(!guest||guest.raw!==p[2]){guest=await decode(p[2]);guest.raw=p[2]}guestView(guest,false)}catch{home();toast("Dieser Link ist unvollständig. Bitte noch einmal schicken lassen.")}}
 else home();scrollTo(0,same?y:0)}
addEventListener("hashchange",()=>{closeSheet();route()});
route().then(()=>{ // Android: Link kommt über das Teilen-Menü
 const q=new URLSearchParams(location.search),u=(q.get("url")||findUrl(q.get("text"))||findUrl(q.get("title")));if(!safeUrl(u))return;history.replaceState(null,"",location.pathname+location.hash);
 sheet("pur","Auf welche Liste?",h("div",{class:"stack"},S.lists.map(l=>btn(l.title,()=>{closeSheet();location.hash="#/liste/"+l.id;setTimeout(()=>{wishSheet(l,null,u);[...document.querySelectorAll(".sheet .btn")].find(b=>b.textContent==="Link einlesen")?.click()},60)},"sec wide"))))});
