globalThis.__ssWing={id:"wing-gematria.js",open:function(__KIT){var __T=(()=>{var Ee=Object.defineProperty;var Je=Object.getOwnPropertyDescriptor;var Ke=Object.getOwnPropertyNames;var Qe=Object.prototype.hasOwnProperty;var et=(t,e)=>{for(var o in e)Ee(t,o,{get:e[o],enumerable:!0})},tt=(t,e,o,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Ke(e))!Qe.call(t,r)&&r!==o&&Ee(t,r,{get:()=>e[r],enumerable:!(s=Je(e,r))||s.enumerable});return t};var ot=t=>tt(Ee({},"__esModule",{value:!0}),t);var $t={};et($t,{default:()=>Tt});var{Object:L,Math:b,Array:Fe,Number:ye,JSON:Be,String:Ue,Date:at}=globalThis,x=L.freeze,U=L.values,S=L.entries,I=L.fromEntries,C=L.keys,j=L.hasOwn,P=L.assign,E=b.max,v=b.min,O=b.round,M=b.floor,D=b.ceil,H=b.trunc,V=b.abs,Y=b.sqrt,q=b.pow,z=b.log,W=b.log10,X=b.exp,Z=b.sign,J=b.imul,K=b.sin,Q=b.cos,ee=b.PI,te=Fe.isArray,k=Fe.from,oe=ye.isInteger,ae=ye.isFinite,ne=ye.isNaN,se=Be.stringify,re=Be.parse,le=Ue.fromCharCode,ie=at.UTC,y=Ue;var R=globalThis.Error,G=globalThis.RangeError,ce=globalThis.TypeError,de=globalThis.parseInt,pe=globalThis.parseFloat;var _=x({next:(t,e)=>`▶ ${t}: ${e}`,look:"Look closer:",steps:"The steps here",again:t=>`✓ ${t}`,againLabel:t=>`${t}: done. Open it again`,now:"next",later:"not yet",map:"🏠 Back to the beis medrash",shut:"That one won't open just now. Try again in a little while."}),nt=t=>t.find(e=>!e.done&&e.started)||t.find(e=>!e.done&&e.open)||null,st=(t,e)=>t.filter(o=>(!o.from||e.has(o.from))&&!(o.until&&e.has(o.until)));function ve(t,e){if(typeof t=="string")return t;let o=t.filter(([s])=>!s||e.has(s));return o.length?o[o.length-1][1]:""}var rt=(t,e)=>t.replace(/<g\b[^>]*>/g,o=>{let s=i=>(new RegExp(` data-${i}="([^"]+)"`).exec(o)||["",""])[1],r=s("from"),a=s("until");return r&&!e.has(r)||a&&e.has(a)?o.replace(/>$/,' display="none">'):o});function lt({steps:t,looks:e,words:o,open:s=""}){let r=new Set(t.filter(g=>g.done).map(g=>g.id)),a=t.length>0&&r.size===t.length,i=st(a?e.done:e.room,r),c=a?null:nt(t),T=c&&i.find(g=>g.step)||null,w=i.find(g=>g.id===s)||null,u=w||T;return{done:r,all:a,things:i,next:c,way:T,seen:w,say:u?ve(u.say,r):a?o.end:""}}function Ce({html:t,raw:e},{wing:o,looks:s,words:r}){let a="",i=n=>n?t`<strong>${n}.</strong> `:"",c=n=>n.services.game,T=n=>lt({steps:c(n).wing(o).steps,looks:s,words:r,open:a}),w=(n,h,d="")=>{let $=n.el.querySelector("#wr-say");$&&($.innerHTML=y(t`<p>${i(d)}${h}</p>`),$.scrollIntoView&&$.scrollIntoView({block:"nearest"}))},u=(n,h)=>{let d=T(n),$=d.things.find(A=>A.id===h);if($){a=h;for(let A of n.el.querySelectorAll('[data-action="look"]'))A.setAttribute("aria-pressed",y(A.getAttribute("data-id")===h));w(n,ve($.say,d.done),$.label)}},g=async(n,h)=>{(await c(n).openDoor(o,{step:h})).ok||w(n,_.shut)},l=n=>{let{next:h}=T(n);return h?g(n,h.id):void 0};return{title:n=>(c(n).doors().find(h=>h.name===o)||{title:""}).title,select:n=>n.game,render(n){let h=c(n).wing(o),d=T(n),$=(m,p)=>m.done?t`<li data-step-state="done">${p+1}. <button type="button" class="btn" id="wr-step-${m.id}" data-action="again" data-id="${m.id}" aria-label="${_.againLabel(m.title)}">${_.again(m.title)}</button></li>`:d.next&&m.id===d.next.id?t`<li data-step-state="next" aria-current="step">${p+1}. <strong>${m.title}</strong> <span class="chip">${_.now}</span></li>`:t`<li data-step-state="later" class="muted">${p+1}. ${m.title} <span class="chip">${_.later}</span></li>`,A=d.things.filter(m=>m!==d.way);return t`<section class="screen screen-canteen screen-rooms"><div class="panel ct-panel" data-wing-room="${o}" data-all-done="${d.all?"true":"false"}">
  <h1 class="ct-title" data-focus-first tabindex="-1">${this.title(n)}</h1>
  <div id="rm-room" role="img" aria-label="${d.all?r.done:ve(r.room,d.done)}">${e(rt(h.art(d.all?"done":"room"),d.done))}</div>
  ${d.next?t`<p class="row rm-doors"><button type="button" class="btn-primary" id="wr-next" data-action="next">${d.way?_.next(d.way.label,d.next.title):`▶ ${d.next.title}`}</button></p>`:""}
  <div class="rm-say prose" id="wr-say" role="status" aria-live="polite"><p>${i((d.seen||d.way||{label:""}).label)}${d.say}</p></div>
  <p class="row rm-doors" id="wr-things"><span>${_.look}</span> ${A.map(m=>t`<button type="button" class="btn" id="wr-look-${m.id}" data-action="look" data-id="${m.id}" aria-pressed="${m.id===a?"true":"false"}">${m.label}</button> `)}</p>
  <h2>${_.steps}</h2><ol class="plain" id="wr-steps">${h.steps.map($)}</ol>
  <p class="form-actions"><button type="button" class="btn" id="wr-map" data-action="hub">${_.map}</button></p></div></section>`},actions:{next:l,again:(n,h,d)=>g(n,y(d.getAttribute("data-id"))),look:(n,h,d)=>u(n,y(d.getAttribute("data-id")))},mount(n,h){let d=n.querySelector("#rm-room"),$=A=>{let m=A.target.closest("[data-look]");if(!m)return;let p=y(m.getAttribute("data-look")),{way:f}=T(h);f&&f.id===p?l(h):u(h,p)};return d&&d.addEventListener("click",$),()=>{d&&d.removeEventListener("click",$),h.store&&h.store.get().route!=="door"&&(a="")}}}}var it={room:[{id:"sheeted",label:"Something under a dust sheet",step:!0,until:"GEMATRIA-01",say:"It's about the height of a tall man. The sheet over it is plain and gray, the kind you stop seeing after a week."},{id:"frame",label:"The counting frame",step:!0,from:"GEMATRIA-01",say:[["",'Dark wood, brass beads, and one rod for each letter of the alef-beis. Reb Leib wrote on the crossbar: "For the ones who come up to watch."'],["GEMATRIA-02","Reb Zalman ran one finger along the crossbar, rod by rod, from alef to tav. He didn't say a word."],["GEMATRIA-03","Before anybody picks a secret, Yossi wants to know something. How many pairs would you get if nobody meant anything at all?"]]},{id:"tags",label:"The wooden tags",from:"GEMATRIA-01",say:[["","A bundle of tags on a loop of cord. Each has a plain word or two on it, the kind you'd use a hundred times before lunch."],["GEMATRIA-02",'Shmuli has been reading tags. He holds up two of them, one in each hand. "Same number," he says.'],["GEMATRIA-03",`Shmuli's pair wasn't the only one. There's even a number that sits on three words. "So which one's the secret?" asks Shmuli.`]]},{id:"cloth",label:"The dust sheet",from:"GEMATRIA-01",say:"Reb Zalman drew it off in one long pull, and Shmuli sneezed twice. Now it lies folded on the chair."},{id:"machine",label:"The machine",say:[["","It hums at its own end of the attic, and the lamps sit in their rows."],["GEMATRIA-01","While you worked, the teletype clacked out one line: I CAN COUNT THE REST. Nobody took it up on that."]]},{id:"boards",label:"The floorboards",say:[["","Bare old boards. Yossi counts everything, so he's probably counted these."],["GEMATRIA-03","Reb Zalman laid the tags here in one long row, from the foot of the frame almost to the stairs."]]}],done:[{id:"frame",label:"The counting frame",say:"Nobody put the sheet back on. The frame's for the ones who come up to watch."},{id:"tags",label:"The wooden tags",say:"Shmuli looked at them for a moment. Then he looped the cord over the nail, and steadied the bundle until it stopped swinging."},{id:"page",label:"The page of throws",say:'Twenty throws of shaken letters, and the numbers Reb Zalman wrote down. In one throw Shmuli circled two that match. "Nobody put those there," he said.'},{id:"tea",label:"The glass of tea",say:"Reb Tuvia set it on the bottom bar. Gematriyos, he said, are parpera'os to wisdom: what comes with the meal and makes it a pleasure. The meal is the wisdom itself."},{id:"cloth",label:"The dust sheet",say:"It was a sack for a while, full of letters. Reb Zalman shook the dust out and folded it in four."}]},ct={room:"The open floor of the attic, with something tall in the middle of it",done:"The attic: the counting frame uncovered, its tags on their nail, and a glass of tea on the bottom bar",end:"The counting is done. The frame stands uncovered, with the tags on their nail."},je=t=>({screens:{room:Ce(t,{wing:"gematria",looks:it,words:ct})}});var dt=`
שולחן|table
שמיכה|blanket
מגבת|towel
וילון|curtain
שטיח|carpet
חלון|window
דלת|door
מדף|shelf
מגירה|drawer
תקרה|ceiling
רצפה|floor
קיר|wall
גג|roof
מרתף|basement
מטבח|kitchen
חדר|room
תנור|oven
סיר|pot
מחבת|pan
מכסה|lid
מזלג|fork
סכין|knife
צלחת|plate
קערה|bowl
ספל|mug
קומקום|kettle
בקבוק|bottle
מגש|tray
קופסה|box
סל|basket
דלי|bucket
מטאטא|broom
מגהץ|iron
שקע|socket
מפתח|key
מנעול|lock
פעמון|bell
שעון|clock
מזוודה|suitcase
פטיש|hammer
מסמר|nail
מברג|screwdriver
בורג|screw
מקדחה|drill
מברשת|brush
דבק|glue
חבל|rope
חוט|thread
מחט|needle
סיכה|pin
מספריים|scissors
מחק|eraser
עיפרון|pencil
עט|pen
בול|stamp
נייר|paper
צינור|pipe
ברז|faucet
פנס|flashlight
סוללה|battery
קרש|plank
חול|sand
זכוכית|glass
פלדה|steel
תפוח|apple
בננה|banana
תפוז|orange
לימון|lemon
אבטיח|watermelon
מלון|melon
שזיף|plum
אפרסק|peach
משמש|apricot
דובדבן|cherry
תות|strawberry
בוטן|peanut
מלפפון|cucumber
בצל|onion
תירס|corn
דלעת|pumpkin
חציל|eggplant
פלפל|pepper
אורז|rice
סוכר|sugar
חמאה|butter
חלב|milk
ריבה|jam
עוגה|cake
פיתה|pita
סלט|salad
תה|tea
קפה|coffee
מיץ|juice
גשם|rain
שלג|snow
רעם|thunder
סערה|storm
ערפל|fog
קור|cold
סוס|horse
פיל|elephant
זברה|zebra
ארנב|hare
צב|turtle
קיפוד|hedgehog
סנאי|squirrel
עכביש|spider
נמלה|ant
פרפר|butterfly
תוכי|parrot
נשר|eagle
ברווז|duck
אווז|goose
כריש|shark
דג|fish
צדף|seashell
קן|nest
נוצה|feather
רפת|barn
לול|coop
שורש|root
ענף|branch
עלה|leaf
פרח|flower
דשא|lawn
גינה|garden
חיטה|wheat
שביל|path
גשר|bridge
כביש|road
סלע|rock
עמק|valley
אבק|dust
בוץ|mud
חממה|greenhouse
ים|sea
חוף|beach
סירה|boat
ספינה|ship
עוגן|anchor
רשת|net
נמל|harbor
מגדלור|lighthouse
כדור|ball
בלון|balloon
אופניים|bicycle
רכבת|train
מטוס|airplane
מפה|map
כובע|hat
מעיל|coat
נעל|shoe
כפפה|glove
צעיף|scarf
חגורה|belt
מגף|boot
מפתח ברגים|wrench
תפוח אדמה|potato
שעון קיר|wall clock
שולחן עבודה|workbench
ק"מ|kilometer
ק"ג|kilogram
קמ"ש|km per hour
סה"כ|total
ת"ד|P.O. box
מע"מ|sales tax
מק"ט|item number
`,pt=[["א",1],["ב",2],["ג",3],["ד",4],["ה",5],["ו",6],["ז",7],["ח",8],["ט",9],["י",10],["כ",20],["ל",30],["מ",40],["נ",50],["ס",60],["ע",70],["פ",80],["צ",90],["ק",100],["ר",200],["ש",300],["ת",400]],Te=x(pt),F=x([["ך",20],["ם",40],["ן",50],["ף",80],["ץ",90]]),Pe=I([...Te,...F]),ht=new Set(F.map(t=>t[0])),ue=t=>[...t].filter(e=>e in Pe).map(e=>Pe[e]),he=t=>t.reduce((e,o)=>e+o,0),ke=t=>he(ue(t)),be=t=>[...t].some(e=>ht.has(e)),_e=x(dt.trim().split(`
`).map(t=>{let[e,o]=t.split("|");return x({word:e,meaning:o,value:ke(e)})})),Ie=60,me=64,$e=20,Ve=5e3,Re=7919,Ne={list:{A:330101,B:330102},page:{A:330201,B:330202},sheet:330301};function xe(t){let e=new Map;for(let o of t)e.set(o,(e.get(o)||0)+1);return e}var fe=t=>he([...xe(t).values()].map(e=>e*(e-1)/2)),ut=t=>fe(t.map(e=>M(e/100)*10+e%10));function Le(t,e){let o=t.stream(Re,Ne.list[e]);for(let s=0;s<Ve;s++){let r=o.sample([..._e],Ie),a=[...xe(r.map(c=>c.value)).values()].filter(c=>c>1),i=he(a.map(c=>c*(c-1)/2));if(i>=4&&a.includes(3)&&E(...a)<=4&&i!==he(a))return{list:r,found:i,partnered:he(a),sizes:a}}throw new R("gematria: no clean list")}function De(t,e,o=null){let s=t.stream(Re,Ne.page[e]);for(let r=0;r<Ve;r++){let a=s.sample([..._e],me),i=fe(a.map(l=>l.value)),c=a.map(l=>ue(l.word)),T=k({length:$e},()=>{let l=s.shuffle(c.flat()),n=0;return c.map(h=>(n+=h.length,he(l.slice(n-h.length,n))))}),w=T.map(fe),u=w.filter(l=>l>=i).length,g=ut(a.map(l=>l.value));if(!(i<1||!w.includes(i)||o&&(o.atLeast===u||o.near===g)))return{page:a,found:i,near:g,throws:T,counts:w,atLeast:u}}throw new R("gematria: no clean page")}function Se(t,e){let o=De(t,"A");return e==="A"?o:De(t,"B",o)}var B=12,we=t=>/^[א-ת]+$/.test(t.word);function He(t,e){let o=t.shuffle(_e.filter(a=>!e.includes(a))),s=[],r=(a,i)=>{for(let c of o)a>0&&!s.includes(c)&&i(c)&&(s.push(c),a--)};return r(1,a=>we(a)&&a.word.length<=4&&!be(a.word)),r(1,a=>a.word.includes(" ")),r(1,a=>a.word.includes('"')),r(1,a=>we(a)&&a.word.length>=6),r(3,a=>we(a)&&be(a.word)),r(B-s.length,we),[s[0],...t.shuffle(s.slice(1))]}function Ye(t){let e=t.stream(Re,Ne.sheet),o=He(e,[]);return{list:o,other:He(e,o)}}var We=x({id:"gematria_g1",name:"gematria",version:1,variants:["A","B"]}),qe=`CREATE TABLE words (
  id      INTEGER PRIMARY KEY,
  word    TEXT NOT NULL UNIQUE,
  meaning TEXT NOT NULL,
  value   INTEGER NOT NULL
);
CREATE TABLE page_two (
  id      INTEGER PRIMARY KEY,
  word    TEXT NOT NULL UNIQUE,
  meaning TEXT NOT NULL,
  value   INTEGER NOT NULL
);
CREATE TABLE throws (
  throw_no INTEGER NOT NULL,
  bead     INTEGER NOT NULL,
  value    INTEGER NOT NULL,
  PRIMARY KEY (throw_no, bead)
);`,Oe=x({words:["id","word","meaning","value"],page_two:["id","word","meaning","value"],throws:["throw_no","bead","value"]}),ze=t=>t.map((e,o)=>[o+1,e.word,e.meaning,e.value]);function Me(t,{variant:e="A"}={}){if(e!=="A"&&e!=="B")throw new G("gematria: no variant "+e);let o=Le(t,"A"),s=Se(t,"A"),r=e==="A"?o:Le(t,"B"),a=e==="A"?s:Se(t,"B"),i={words:{columns:Oe.words,rows:ze(r.list)},page_two:{columns:Oe.page_two,rows:ze(a.page)},throws:{columns:Oe.throws,rows:a.throws.flatMap((p,f)=>p.map((N,Ae)=>[f+1,Ae+1,N]))}},c=a.throws.map((p,f)=>`INSERT INTO throws (throw_no, bead, value) VALUES ${p.map((N,Ae)=>`(${f+1},${Ae+1},${N})`).join(",")};`),T=[`-- gematria (schema gematria_g1) for seed ${t.seed}, variant ${e}. Generated; license: ours.`,"BEGIN TRANSACTION;",qe,...["words","page_two"].flatMap(p=>t.text.sqlInserts(p,i[p].columns,i[p].rows)),...c,"COMMIT;"].join(`
`)+`
`,w=o.list.map(p=>p.value),u=s.page.map(p=>p.value),g=[...xe(w)].filter(([,p])=>p>1).sort((p,f)=>p[0]-f[0]),l=g.find(([,p])=>p===3)[0],n=g[0][0],h=p=>o.list.filter(f=>f.value===p).map(f=>f.meaning),d=s.counts.reduce((p,f)=>p+f,0),$={seed:t.seed,list_words:Ie,largest_value:E(...w),smallest_value:v(...w),page_words:me,page_largest:E(...u),page_smallest:v(...u),throws:$e},A={pairs:o.found,partnered:o.partnered,shared_values:g.length,low_value:n,low_words:h(n).join(", "),three_value:l,three_words:h(l).join(", "),page_pairs:me*(me-1)/2,page_found:s.found,near_pairs:s.near,expected:s.near/10,throws_total:d,throws_average:O(d*10/$e)/10,throws_least:v(...s.counts),throws_most:E(...s.counts),throws_at_least:s.atLeast,throws_empty:s.counts.filter(p=>p===0).length},m=[["gematria: at least four pairs, a group of three, none over four",r.found>=4&&r.sizes.includes(3)&&E(...r.sizes)<=4],["gematria: pairs are not partnered words",r.found!==r.partnered],["gematria: some throw has exactly as many pairs as the page",a.found>=1&&a.throws.some(p=>fe(p)===a.found)],["gematria: every throw holds the letters of the page",a.throws.every(p=>p.length===me&&p.reduce((f,N)=>f+N,0)===a.page.reduce((f,N)=>f+N.value,0))]];return{tables:i,ddl:qe+`
`,sql:T,tokens:{...$,...A},ns:{data:$,answer:A,wrong:{}},asserts:m}}var Xe=x({id:"gematria_sheet",version:1,steps:["GEMATRIA-01","GEMATRIA-02"]}),mt="ABCDEFGH",Ze=(t,e)=>k({length:e[0]},(o,s)=>k({length:e[1]},(r,a)=>t[`${mt[a]}${s+1}`]??"")),gt="=SUM(ARRAYFORMULA(XLOOKUP(MID(A2,SEQUENCE(LEN(A2)),1),$E$2:$E$28,$F$2:$F$28,0)))",ft="דרך";function wt(t){let{list:e,other:o}=Ye(t),s={A1:"Word",B1:"Meaning",C1:"Value",E1:"Letter",F1:"Value"};e.forEach((l,n)=>{s[`A${n+2}`]=l.word,s[`B${n+2}`]=l.meaning}),Te.forEach(([l,n],h)=>{s[`E${h+2}`]=l,s[`F${h+2}`]=n}),F.forEach(([l],n)=>{s[`E${n+24}`]=l});let r=e.map(l=>l.word),a=l=>e.findIndex(n=>l(n.word)),i=e.reduce((l,n)=>ue(n.word).length>ue(l.word).length?n:l),c={rows:B,last_row:B+1,first_meaning:e[0].meaning,space_meaning:e[a(l=>l.includes(" "))].meaning,space_row:a(l=>l.includes(" "))+2,mark_meaning:e[a(l=>l.includes('"'))].meaning,mark_row:a(l=>l.includes('"'))+2,long_meaning:i.meaning,long_letters:ue(i.word).length,with_finals:r.filter(be).length},T={finals:F.map(l=>l[1]),values:e.map(l=>l.value),formula:gt,first_value:e[0].value,total:e.reduce((l,n)=>l+n.value,0)},w=l=>ke([...l].filter(n=>!F.some(h=>h[0]===n)).join("")),u={finals:{big:[500,600,700,800,900],places:[11,13,14,17,18],blank:["","","","",""]},values:{no_finals:r.map(w)}},g={word_probes:[{[`A2:A${B+1}`]:[...r].reverse()},{[`A2:A${B+1}`]:[...o.slice(0,B-1).map(l=>l.word),ft]}]};return{rows:Ze(s,[28,6]),cells:s,data:c,answer:T,wrong:u,expected:g}}function bt(){let t=[...Te.map(([i,c])=>[i,c,0]),...F.map(([i,c])=>[i,c,1])].sort((i,c)=>i[0]<c[0]?-1:1),e={A1:"Letter",B1:"Final",C1:"True value",D1:"From the code",E1:"Right?",F1:"Place",G1:"Value",H1:"Right?"};t.forEach(([i,c,T],w)=>{let u=w+2;e[`A${u}`]=i,e[`B${u}`]=T,e[`C${u}`]=c,e[`E${u}`]=`=IF(D${u}="","",IF(D${u}=C${u},"","wrong"))`,e[`H${u}`]=`=IF(G${u}="","",IF(G${u}=C${u},"","wrong"))`});let o=t.map(i=>i[2]),s={letters:27,last_row:28,right_by_code:10,wrong_by_code:17},r={formula_code:"=CODE(A2)-1487",formula_place:"=D2-SUM(B$1:B1)",formula_value:"=IF(F2<=10,F2,IF(F2<=19,(F2-9)*10,(F2-18)*100))"},a={letter_probes:[{"A2:A28":t.map(i=>i[0]).reverse(),"B2:B28":[...o].reverse()}],mark_probes:[{"B2:B28":[...o].reverse()},{"B2:B28":o.map((i,c)=>c%4===1?1:0)}]};return{rows:Ze(e,[28,8]),cells:e,data:s,answer:r,wrong:{},expected:a}}function Ge(t){let e={"GEMATRIA-01":wt(t),"GEMATRIA-02":bt()},o=I(S(e).map(([s,r])=>[s,{data:r.data,answer:r.answer,wrong:r.wrong,expected:r.expected}]));return{steps:e,tokens:{seed:t.seed,steps:o}}}var Tt=t=>({items:{},screens:{},...je(t),databases:[{meta:We,default:Me}],generators:[{meta:Xe,default:Ge}],checks:{}});return ot($t);})();
return __T}};
/*wing-gematria.js*/
