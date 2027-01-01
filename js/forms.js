function inp(t,c,l,ph){const i=document.createElement("input");i.type=t;i.className=c;i.setAttribute("aria-label",l);if(ph)i.placeholder=ph;if(t==="number")i.step="any";return i}
function numSets(b){[...b.querySelectorAll(".xt")].forEach((t,k)=>t.querySelector("span").textContent=(k+1)+"セット目")}
function addSet(b){const box=b.querySelector(".xsets"),t=el("div",null,"xt");t.appendChild(el("span",""));t.appendChild(inp("text","xw","重量（kg）または自重","重量（kg）／自重"));t.appendChild(inp("number","xc","回数","回数"));const d=el("button","✕","xd");d.type="button";d.setAttribute("aria-label","このセットを削除");d.onclick=()=>{if(box.children.length>1){t.remove();numSets(b)}};t.appendChild(d);box.appendChild(t);numSets(b)}
function addRow(){const b=el("div",null,"xb"),h=el("div",null,"xh2");h.appendChild(inp("text","xn","種目名","種目名"));const d=el("button","✕","xd");d.type="button";d.setAttribute("aria-label","この種目を削除");d.onclick=()=>{if($("#l_rows").children.length>1)b.remove()};h.appendChild(d);b.appendChild(h);const m=inp("text","xm","メモ","メモ");m.style.marginBottom="6px";b.appendChild(m);b.appendChild(el("div",null,"xsets"));addSet(b);const a=el("button","＋ セットを追加","btn sm");a.type="button";a.onclick=()=>addSet(b);b.appendChild(a);$("#l_rows").appendChild(b)}
function exData(){return[...$("#l_rows").children].map(b=>({n:b.querySelector(".xn").value.trim(),m:b.querySelector(".xm").value.trim(),sets:[...b.querySelectorAll(".xt")].map(t=>({w:t.querySelector(".xw").value.normalize("NFKC").trim(),c:t.querySelector(".xc").value})).filter(x=>x.w||x.c)})).filter(x=>x.n||x.m||x.sets.length)}
function exLines(){return exData().map(x=>(x.n||"種目名なし")+(x.m?"（"+x.m+"）":"")+(x.sets.length?"："+x.sets.map((t,k)=>(k+1)+"セット目 "+(t.w?(/^[0-9.]+$/.test(t.w)?t.w+"kg":t.w):"")+(t.c?"×"+t.c+"回":"")).join("、"):"")).join("\n")}
function resetRows(){$("#l_rows").innerHTML="";addRow()}
$("#l_add").onclick=addRow;resetRows();

const CID={};
function renderCIh(){const H=$("#ci_hist");if(!H)return;H.innerHTML="";V().filter(r=>r.type==="counsel").sort((a,b)=>a.at<b.at?1:-1).slice(0,30).forEach(r=>{const d=el("div",null,"item");d.appendChild(el("div",r.member+"：体験"+(r.result?"（"+r.result+"）":"")));d.appendChild(el("small",fmt(r.at)+"／担当 "+(r.trainer||"-")));H.appendChild(d)});if(!H.children.length)H.appendChild(el("div","体験の記録はありません","item"))}
function svx(r){const a=[];if(r.sex)a.push(r.sex);if(r.birth)a.push(r.birth+"生まれ");if(r.alc)a.push("飲酒："+r.alc);if(r.sl)a.push("睡眠："+r.sl);return a.join("／")}
function ciSv(){const st=cur(),m=$("#ci_m").value.trim(),d=$("#ci_sv");d.innerHTML="";if(!m||!st)return;const sv=rows.filter(r=>r.type==="survey"&&r.pre&&r.store===st&&r.member===m).sort((a,b)=>a.at<b.at?1:-1)[0];const b=el("div",null,"res "+(sv?"ok":"wn"));b.appendChild(el("div",sv?"事前アンケート：提出済（"+fmt(sv.at)+"）":"事前アンケート：未提出"));if(sv){[["現在の身体の悩み",sv.n],["痛み",sv.pain],["運動内容の希望事項",sv.wish]].forEach(x=>b.appendChild(el("small",x[0]+"："+(x[1]||"なし"))).style.display="block")}d.appendChild(b)}
$("#ci_m").addEventListener("input",ciSv);
$("#ci_go").onclick=()=>{const st=cur(),m=$("#ci_m").value.trim();
 if(!st){res("#ci_res","wn",["店舗が指定されていません。"]);return}
 if(!m||!$("#ci_c").value.trim()){res("#ci_res","wn",["会員名と、カウンセリングの内容を入力してください。"]);return}
 if(!$("#ci_bs").value||!$("#ci_bd").value){res("#ci_res","wn",["血圧（上と下）を入力してください。"]);return}
 if(![1,2,3,4,5].every(i=>$("#ci_c"+i).checked)){res("#ci_res","wn",["同意と説明の確認に、未チェックの項目があります。すべて確認できてから、保存してください。"]);return}
 if(rows.some(r=>r.type==="counsel"&&r.store===st&&r.member===m)){res("#ci_res","wn",["この会員の体験は、すでに記録されています。追加は、「会員情報」の追加記録に書いてください。"]);return}
 save({type:"counsel",store:st,member:m,date:$("#ci_d").value,trainer:$("#ci_t").value.trim(),bs:$("#ci_bs").value,bd:$("#ci_bd").value,consent:true,h:$("#ci_h").value.trim(),b:$("#ci_b").value.trim(),p:$("#ci_p").value.trim(),c:$("#ci_c").value.trim(),result:$("#ci_r").value});
 res("#ci_res","ok",["体験の記録を保存しました。この記録は編集できません。"]);["ci_m","ci_t","ci_bs","ci_bd","ci_h","ci_b","ci_p","ci_c"].forEach(i=>$("#"+i).value="");[1,2,3,4,5].forEach(i=>$("#ci_c"+i).checked=false);$("#ci_sv").innerHTML="";render()};
function renderCI(){const M={};const g=r=>{if(!r.member||!r.store)return null;const k=r.store+"\u0000"+r.member;return M[k]=M[k]||{store:r.store,m:r.member,c:null,sv:null,memos:[]}};
 [...V()].sort((a,b)=>a.at<b.at?-1:1).forEach(r=>{if(r.type==="counsel"||r.type==="survey"||r.type==="memo"){const o=g(r);if(!o)return;if(r.type==="counsel"&&!o.c)o.c=r;if(r.type==="survey"){if(r.pre)o.pq=r;else o.sv=r}if(r.type==="memo")o.memos.push(r)}});
 const list=qm(Object.values(M)).sort((a,b)=>a.m<b.m?-1:1);
 cards("ci_list",list.map(o=>{const k=o.store+"\u0000"+o.m;const b=el("div");const h=el("strong","追加記録");b.appendChild(h);
  if(!o.memos.length)b.appendChild(el("div","追加記録はありません","ml"));
  o.memos.forEach(x=>{const d=el("div",x.text,"ml");d.appendChild(el("small",fmt(x.at)));b.appendChild(d)});
  if(ROLE==="store"){const ta=document.createElement("textarea");ta.value=CID[k]||"";ta.setAttribute("aria-label","追加記録");ta.oninput=()=>{CID[k]=ta.value};b.appendChild(ta);const bt=el("button","追加記録を保存する","btn sm");bt.onclick=()=>{const t=ta.value.trim();if(!t)return;save({type:"memo",store:o.store,member:o.m,text:t});CID[k]="";render()};b.appendChild(bt)}
  const c=o.c,sv=o.sv;const en=rows.filter(r=>r.type==="enroll"&&r.store===o.store&&r.member===o.m).sort((a,b)=>a.at<b.at?-1:1),dc=rows.some(r=>r.type==="decline"&&r.store===o.store&&r.member===o.m),E=en[en.length-1],used=E&&rows.some(r=>r.type==="enroll_used"&&r.code===E.code);
   const mi=rows.filter(r=>r.type==="memberinfo"&&r.store===o.store&&r.member===o.m).sort((a,b)=>a.at<b.at?-1:1).pop();
   const reg0=rows.filter(r=>r.store===o.store&&r.member===o.m&&(r.type==="enroll"||r.type==="ticket"||r.type==="plan"||(r.type==="survey"&&r.added))).map(r=>r.at).sort()[0];const reg=mi&&mi.joined?mi.joined:reg0;
   const tb=rows.filter(r=>r.type==="booking"&&r.trial&&r.store===o.store&&r.member===o.m&&!rows.some(z=>z.type==="cancel"&&z.booking===r.id)).sort((a,b)=>a.at<b.at?1:-1)[0];
   if(ROLE==="store"&&tb&&!E)enrollUI(tb,b);
   const em0=[mi,sv].map(z=>z&&z.email).filter(Boolean)[0]||"";const stAuto=E?"入会":(dc?"見送り":(tb?"体験の申し込み済み（入会の判断前）":"-"));const regD=reg?(reg.length===10?reg:fmt(reg).split(" ")[0].replace(/\//g,"-")):"";const ev=[["入会日",regD?regD.replace(/-/g,"/"):"未入会"],["入会の状況",mi&&mi.status?mi.status:stAuto]];
   if(ROLE==="store"||ROLE==="hq")memberEdit(b,k,o,sv,regD,mi&&mi.status?mi.status:stAuto,mi&&mi.status||"",mi&&mi.joined||"",em0);const em=[mi,sv].map(z=>z&&z.email).filter(Boolean)[0]||"";ev.push(["メールアドレス",em||"未登録"]);
   return{title:o.m,badge:c?["カウンセリング記録あり",""]:["カウンセリング未記録","wn"],sub:o.store,
   lines:ev.concat(c?[["体験日",c.date],["担当",c.trainer],["既往歴・過去の怪我",c.h],["持病",c.b],["現在の痛み・コリ",c.p],["血圧",c.bs?c.bs+" / "+c.bd:""],["同意と説明",c.consent?"保険・個人情報・防犯カメラの同意と、体験が保険対象外の説明を確認済":""],["カウンセリングの内容",c.c],["体験の結果",c.result],["記録日時",fmt(c.at)]]:[]).concat(o.pq?[["事前アンケート（現在の身体の悩み）",o.pq.n],["事前アンケート（痛み）",o.pq.pain],["事前アンケート（運動内容の希望事項）",o.pq.wish]]:[]).concat(sv?[["性別",sv.sex],["生年月日",sv.birth],["身長",sv.h?sv.h+" cm":""],["体重",sv.w?sv.w+" kg":""],["持病",sv.d||"なし"],["既往歴・過去の怪我",sv.p||"なし"],["飲酒量",sv.alc],["睡眠",sv.sl]]:[]),btns:b}}),"該当 "+list.length+" 名")}


const TR_DIS=["高血圧","脂質異常症（高コレステロール・高中性脂肪など）","糖尿病","高尿酸血症・痛風","肥満症","狭心症・心筋梗塞","不整脈","心不全","脳梗塞・脳出血・くも膜下出血","慢性腎臓病","肝疾患（脂肪肝・肝炎など）","喘息","慢性閉塞性肺疾患（COPD）","甲状腺の病気","貧血","骨粗しょう症","変形性膝関節症・変形性股関節症","腰椎椎間板ヘルニア・脊柱管狭窄症","関節リウマチ","うつ病・不安障害などの心の病気","睡眠時無呼吸症候群","てんかん","がん（治療中・経過観察中）"];
(function(){const d=$("#tr_dis"),sl=$("#tr_sl");if(!d)return;
 const mk=(box,type,name,val,txt)=>{const w=el("label",null,"chk");const i=document.createElement("input");i.type=type;i.name=name;i.value=val;w.appendChild(i);w.appendChild(el("span",txt));box.appendChild(w);return i};
 TR_DIS.forEach(t=>mk(d,"checkbox","trd",t,t));
 const none=mk(d,"checkbox","trd","特になし","持病は特にない");
 none.onchange=()=>{if(none.checked)d.querySelectorAll("input").forEach(i=>{if(i!==none)i.checked=false})};
 d.addEventListener("change",e=>{if(e.target!==none&&e.target.checked)none.checked=false});
 for(let m=60;m<=900;m+=30){const h=Math.floor(m/60),r=m%60;mk(sl,"radio","trs",m,h+"時間"+(r?"30分":""))}
const up=()=>{const c=[...d.querySelectorAll("input:checked")];$("#tr_diss").textContent=c.length?(c.length===1?c[0].value:c.length+"件選択"):""};
 d.addEventListener("change",up);
 sl.addEventListener("change",()=>{const c=sl.querySelector("input:checked");$("#tr_sls").textContent=c?slTxt(c.value):"";$("#tr_sld").open=false});
 window.trUp=()=>{up();$("#tr_sls").textContent=""};
})();
const slTxt=v=>{const m=+v,h=Math.floor(m/60);return h+"時間"+(m%60?"30分":"")};
let trSel="";
function renderTrial(){if(ROLE!=="trial")return;const S=stores(),sel=$("#tr_store"),v=sel.value;sel.innerHTML="";const o0=el("option","選択してください");o0.value="";sel.appendChild(o0);Object.keys(S).forEach(k=>{const e=el("option",k);e.value=k;sel.appendChild(e)});sel.value=S[v]?v:"";
 const st=S[sel.value],box=$("#tr_slots");box.innerHTML="";const date=$("#tr_d").value,today=ymdOf(new Date());$("#tr_d").min=today;
 if(!st){box.appendChild(el("div","店舗を選んでください。","item"));return}
 if(stat()[st.store]&&stat()[st.store]!=="通常"){box.appendChild(el("div",st.store+"は、現在、予約を受け付けていません。","item"));return}
 if(!date){box.appendChild(el("div","日付を選んでください。","item"));return}
 if(date<today){box.appendChild(el("div","今日以降の日付を選んでください。","item"));return}
 if(st.closed.includes(new Date(date+"T00:00").getDay())){box.appendChild(el("div",st.store+"は、この日は定休日です。","item"));return}
 const cx=new Set(rows.filter(r=>r.type==="cancel").map(r=>r.booking)),B=rows.filter(r=>r.type==="booking"&&!cx.has(r.id)&&r.store===st.store&&r.date===date),TL=st.tr||[];
 const busy=(t,tt)=>B.some(x=>x.trainer===t&&mn(x.time)<tt+st.dur&&mn(x.time)+st.dur>tt);
 const wrap=el("div",null,"slots");let any=false;const nowM=new Date().getHours()*60+new Date().getMinutes();
 for(let t=mn(st.open);t+st.dur<=mn(st.close);t+=st.step){const b=el("button",hm(t));b.type="button";const full=!TL.length||TL.every(z=>busy(z,t))||(date===today&&t<=nowM);b.disabled=full;if(!full)any=true;if(trSel===hm(t)&&!full)b.className="on";b.onclick=()=>{trSel=hm(t);renderTrial()};wrap.appendChild(b)}
 box.appendChild(wrap);if(!TL.length)box.appendChild(el("div","この店舗は、まだ体験の受け付けの準備中です。","item"));else if(!any)box.appendChild(el("div","この日は、空きがありません。","item"))}
$("#tr_store").addEventListener("change",()=>{trSel="";renderTrial()});$("#tr_d").addEventListener("change",()=>{trSel="";renderTrial()});
$("#tr_go").onclick=()=>{const S=stores(),st=S[$("#tr_store").value],date=$("#tr_d").value,m=$("#tr_m").value.trim();
 if(!st||!date||!trSel){res("#tr_res","wn",["店舗、日付、時間を選んでください。"]);return}
 if(!m){res("#tr_res","wn",["お名前を入力してください。"]);return}
 const dis=[...document.querySelectorAll("#tr_dis input:checked")].map(i=>i.value),dso=$("#tr_bo").value.trim(),slp=document.querySelector("#tr_sl input:checked"),ms=[];
 if(!$("#tr_sex").value)ms.push("性別を選択してください。");if(!$("#tr_bd").value)ms.push("生年月日を入力してください。");if(!$("#tr_alc").value.trim())ms.push("1日の平均飲酒量を記入してください。");if(!slp)ms.push("睡眠時間を選択してください。");if(!dis.length&&!dso)ms.push("持病を選択してください。ない場合は「持病は特にない」を選択してください。");
 if(ms.length){res("#tr_res","wn",ms);return}
 if(!$("#tr_ok").checked){res("#tr_res","wn",["個人情報の取り扱いへの同意が必要です。"]);return}
 const cx=new Set(rows.filter(r=>r.type==="cancel").map(r=>r.booking)),B=rows.filter(r=>r.type==="booking"&&!cx.has(r.id)&&r.store===st.store&&r.date===date),TL=st.tr||[];
 const pk=TL.find(z=>!B.some(x=>x.trainer===z&&mn(x.time)<mn(trSel)+st.dur&&mn(x.time)+st.dur>mn(trSel)));
 if(!pk){res("#tr_res","wn",["この時間は、埋まりました。別の時間を選んでください。"]);trSel="";renderTrial();return}
 const time=trSel;save({type:"survey",trial:true,store:st.store,member:m,h:$("#tr_h").value,w:$("#tr_w").value,d:dis.filter(x=>x!=="特になし").concat(dso?["その他："+dso]:[]).join("、"),sex:$("#tr_sex").value,birth:$("#tr_bd").value,alc:$("#tr_alc").value.trim(),sl:slTxt(slp.value),p:$("#tr_p").value.trim(),ok:true});
 save({type:"booking",store:st.store,trainer:pk,date,time,member:m,trial:true,nom:false,fee:0});
 const nm=m,addr=st.addr||"",wd=["日","月","火","水","木","金","土"],dd=new Date(date+"T00:00"),dtxt=dd.getFullYear()+"年"+(dd.getMonth()+1)+"月"+dd.getDate()+"日（"+wd[dd.getDay()]+"） "+time+"〜";
 lastSave.then(ok=>{if(!ok){res("#tr_res","ng",["保存できませんでした。お申し込みは店舗に届いていません。"]);return}
  const sec=$("#s18");[...sec.children].forEach(c=>{c.style.display="none"});let d=$("#tr_done");if(!d){d=document.createElement("div");d.id="tr_done";sec.appendChild(d)}d.innerHTML="";d.style.display="";
  const box=el("div",null,"res ok");box.style.padding="18px";const t=el("div","体験レッスンのお申し込みが完了しました。");t.style.cssText="font-size:17px;font-weight:600";box.appendChild(t);
  [["店舗名",st.store],["住所",addr],["日時",dtxt],["お名前",nm]].forEach(a=>{if(!a[1])return;const r=el("div",a[0]+"："+a[1]);r.style.marginTop="8px";box.appendChild(r)});d.appendChild(box)});
 trSel="";["tr_m","tr_h","tr_w","tr_bo","tr_p","tr_bd","tr_alc","tr_sex"].forEach(i=>$("#"+i).value="");document.querySelectorAll("#tr_dis input,#tr_sl input").forEach(i=>i.checked=false);trUp();$("#tr_ok").checked=false;render()};
const _r=render;render=function(){_r();renderStores();renderBook();renderCal();renderHQ();renderML();if(ROLE==="hq")renderHQ2();renderCIh();renderTk();fillBk();renderCI();renderTrial();fillMembers()};
$("#sv_go").onclick=()=>{const r={type:"survey",pre:true,store:cur(),member:MYNAME||"",n:$("#sv_n").value.trim(),pain:$("#sv_pain").value.trim(),wish:$("#sv_wish").value.trim()};
 if(!r.store||!r.member){res("#sv_res","wn",["店舗を選んで予約をしたあとに、送信してください。"]);return}
 if(!r.n&&!r.pain&&!r.wish){res("#sv_res","wn",["いずれかを入力してください。"]);return}
 save(r);res("#sv_res","ok",["送信しました。内容は店舗と本部が確認します。"]);["sv_n","sv_pain","sv_wish"].forEach(i=>$("#"+i).value="");render()};
["#bk_d","#bk_t","#bk_n","#store"].forEach(i=>$(i).addEventListener("change",renderBook));$("#bk_t").addEventListener("input",renderBook);$("#bk_m").addEventListener("input",()=>{renderBook();renderTk()});
const RT={hq:[7,10,11,16,1,12,13,14,4,6,21],store:[5,17,16,1,9,15,6,0,2,3,4],member:[5,8],trial:[18]},RL={hq:"本部",store:"店舗",member:"会員",trial:"体験申込"};

$("#ni_go").onclick=()=>{const st=cur(),m=$("#ni_m").value.trim();
 if(!st){res("#ni_res","wn",["店舗が指定されていません。"]);return}
 if(!m){res("#ni_res","wn",["会員名を入力してください。"]);return}
 if(!$("#ni_ok").checked){res("#ni_res","wn",["本人の同意の確認が必要です。"]);return}
 const em=$("#ni_em").value.trim().toLowerCase();save({type:"survey",store:st,member:m,email:em,sex:$("#ni_sex").value,birth:$("#ni_bd").value,h:$("#ni_h").value,w:$("#ni_w").value,d:$("#ni_d").value.trim(),p:$("#ni_p").value.trim(),alc:$("#ni_alc").value.trim(),sl:$("#ni_sl").value.trim(),ok:true,added:true});
 res("#ni_res","ok",em?["会員情報を保存しました。","会員が、このメールアドレスで新規登録すると、自動でご利用いただけます。"]:["会員情報を保存しました。","メールアドレスが未入力です。会員情報の編集で登録すると、会員が新規登録したときに自動でご利用いただけます。"]);["ni_m","ni_em","ni_sex","ni_bd","ni_h","ni_w","ni_d","ni_p","ni_alc","ni_sl"].forEach(i=>$("#"+i).value="");$("#ni_ok").checked=false;render()};

const ED={};
function memberEdit(b,k,o,sv,regD,st,ovS,ovJ,em0){const bt=el("button",ED[k]?"編集をやめる":"会員情報を編集する","btn sm");bt.onclick=()=>{ED[k]=!ED[k];render()};b.insertBefore(bt,b.firstChild);if(!ED[k])return;sv=sv||{};
 const w=el("div",null,"exb");w.style.margin="8px 0";const F={};
 const add=(id,lab,node)=>{const d=el("div",null,"kvr");d.appendChild(el("span",lab,"kvk"));d.appendChild(node);w.appendChild(d);F[id]=node;return node};
 const inp=(type,val)=>{const i=document.createElement("input");i.type=type;i.value=val||"";return i};
 const sel=(opts,val)=>{const s=document.createElement("select");[""].concat(opts).forEach(x=>{const p=document.createElement("option");p.value=x;p.textContent=x||"選択してください";s.appendChild(p)});if(val&&!opts.includes(val)){const p=document.createElement("option");p.value=val;p.textContent=val;s.appendChild(p)}s.value=val||"";return s};
 add("email","メールアドレス",inp("email",em0));add("joined","入会日",inp("date",regD));
 add("status","入会の状況",sel(["体験の申し込み済み（入会の判断前）","入会","見送り","退会"],st==="-"?"":st));
 add("sex","性別",sel(["男性","女性"],sv.sex));add("birth","生年月日",inp("date",sv.birth));add("h","身長（cm）",inp("number",sv.h));add("w","体重（kg）",inp("number",sv.w));add("alc","飲酒量",inp("text",sv.alc));add("sl","睡眠",inp("text",sv.sl));
 const sv2=el("button","保存する","btn");sv2.style.marginTop="8px";sv2.onclick=()=>{const v=x=>F[x].value.trim();let n=0;
  if(v("joined")!==regD||v("status")!==(st==="-"?"":st)||v("email").toLowerCase()!==em0){save({type:"memberinfo",store:o.store,member:o.m,email:v("email").toLowerCase(),joined:v("joined")!==regD?v("joined"):ovJ,status:v("status")!==(st==="-"?"":st)?v("status"):ovS});n++}
  const ch=["sex","birth","h","w","alc","sl"].some(x=>v(x)!==String(sv[x]||""));
  if(ch){save({type:"survey",store:o.store,member:o.m,sex:v("sex"),birth:v("birth"),h:v("h"),w:v("w"),alc:v("alc"),sl:v("sl"),d:sv.d||"",p:sv.p||"",email:sv.email||em0||"",ok:sv.ok!==undefined?sv.ok:true,edited:true});n++}
  ED[k]=false;render()};w.appendChild(sv2);
 const note=el("div","保存すると、これまでの内容は履歴として残り、新しい内容が表示されます。","note");w.appendChild(note);b.insertBefore(w,bt.nextSibling)}
