function stores(){const m={};[...rows].sort((a,b)=>a.at<b.at?-1:1).forEach(r=>{if(r.type==="store")m[r.store]=r});const o={};Object.keys(m).sort((x,y)=>x.localeCompare(y,"ja")).forEach(k=>o[k]=m[k]);return o}
{const d=$("#st_closed");DAYS.forEach((x,i)=>{const w=el("label",null,"chk");const c=document.createElement("input");c.type="checkbox";c.value=i;w.appendChild(c);w.appendChild(el("span",x+"曜休み"));d.appendChild(w)})}
function addStore(n,o,c,cl,du,sp,tr,nf,ad){save({type:"store",store:n,open:o,close:c,closed:cl,dur:du,step:sp,tr:tr||[],nfee:nf,addr:ad||""})}
$("#st_go").onclick=()=>{const n=ROLE==="store"?FIXED:$("#st_n").value.trim();if(!n){res("#st_res","wn",["店舗名を入力してください。"]);return}addStore(n,$("#st_o").value||"10:00",$("#st_c").value||"21:00",picked("#st_closed").map(Number),parseInt($("#st_d").value)||60,parseInt($("#st_s").value)||30,($("#st_tr").value||"").split(/[、,，]/).map(s=>s.trim()).filter(Boolean),(()=>{const v=parseInt($("#st_f").value);return isNaN(v)||v<0?2000:v})(),(($("#st_a").value||"").trim()||((stores()[n]||{}).addr||"")));res("#st_res","ok",["店舗を登録しました。同じ店舗名で登録すると、設定が更新されます。"]);render()};
function renderStores(){const sel=$("#store"),v=sel.value,S=stores();sel.innerHTML="";const o=el("option","全店舗（本部）");o.value="";if(ROLE==="hq")sel.appendChild(o);Object.keys(S).filter(k=>ROLE!=="store"||k===FIXED).forEach(k=>{const e=el("option",k);e.value=k;sel.appendChild(e)});sel.value=(S[v]&&(ROLE!=="store"||v===FIXED))?v:(ROLE==="member"?Object.keys(S)[0]||"":(ROLE==="store"?(S[FIXED]?FIXED:""):""));const L=$("#st_list");L.innerHTML="";if(ROLE==="store"){$("#st_n").value=FIXED;$("#st_n").readOnly=true;if(S[FIXED]&&pf!==FIXED){pf=FIXED;const c=S[FIXED];$("#st_o").value=c.open;$("#st_c").value=c.close;$("#st_d").value=c.dur;$("#st_s").value=c.step;$("#st_tr").value=(c.tr||[]).join("、");$("#st_f").value=c.nfee==null?2000:c.nfee;$("#st_a").value=c.addr||"";document.querySelectorAll("#st_closed input").forEach(i=>{i.checked=(c.closed||[]).includes(Number(i.value))})}}
 Object.values(S).filter(x=>ROLE!=="store"||x.store===FIXED).forEach(s=>L.appendChild(el("div",s.store+"：営業 "+s.open+"〜"+s.close+"／定休 "+(s.closed.length?s.closed.map(i=>DAYS[i]).join("・"):"なし")+"／"+s.dur+"分・"+s.step+"分刻み","item")));if(!Object.keys(S).length)L.appendChild(el("div","店舗がありません。上の項目で登録してください。","item"))}
function book(st,date,tr,time,nom){const m=$("#bk_m").value.trim();if(!m){res("#bk_res","wn",["会員名（仮名）を入力してください。"]);return}const fee=nom?(st.nfee==null?2000:st.nfee):0;save({type:"booking",store:st.store,trainer:tr,date,time,member:m,trial:$("#bk_x").checked,nom:!!nom,fee});lastSave.then(ok=>{res("#bk_res",ok?"ok":"ng",ok?[st.store+" "+time+"〜　担当 "+tr+(nom?"（指名・指名料 "+fee.toLocaleString()+"円）":"（おまかせ）")+"（"+date+"）で予約しました。店舗・本部の画面にも反映されます。"]:["保存できませんでした。この予約はこの端末にだけ残り、店舗には届いていません（このアカウントに書き込み権限がない可能性があります）。"]);if(ok&&MEMBER){const[y,mo,dd]=date.split("-").map(Number);$("#bd_msg").textContent=mo+"月"+dd+"日 "+time+"より予約が完了しました。";$("#sv_m").value=m;$("#bd_sub").textContent=st.store+"／担当 "+tr+(nom?"（指名）":"（おまかせ）")+(nom&&fee?"／指名料 "+fee.toLocaleString()+"円":"");show(19)}});render()}
$("#bd_bk").onclick=()=>show(5);
function renderBook(){const S=stores(),st=S[cur()],box=$("#bk_slots");box.innerHTML="";const tsel=$("#bk_t"),tv=tsel.value;tsel.innerHTML="";((st&&st.tr)||[]).forEach(n=>{const o=document.createElement("option");o.value=n;o.textContent=n;tsel.appendChild(o)});if([...tsel.options].some(o=>o.value===tv))tsel.value=tv;{const nmv=$("#bk_n").value==="1";$("#bk_tw").style.display=nmv?"":"none";const fe=$("#bk_fee");fe.innerHTML="";if(nmv&&st){const f=st.nfee==null?2000:st.nfee;fe.appendChild(el("div","指名料："+f.toLocaleString()+"円／1回。回収の方法は、店舗にご確認ください。","res wn"))}}
 const cx=new Set(rows.filter(r=>r.type==="cancel").map(r=>r.booking));
 const B=rows.filter(r=>r.type==="booking"&&!cx.has(r.id));
 const top=$("#bk_top");top.innerHTML="";if(!MEMBER){const T=B.filter(x=>!cur()||x.store===cur());const h=el("div",null,"res "+(T.length?"ok":"wn"));h.appendChild(el("div",(cur()||"全店舗")+"の予約：現在 "+T.length+" 件（新しい順・最大10件）"));[...T].sort((a,b)=>a.at<b.at?1:-1).slice(0,10).forEach(x=>h.appendChild(el("div",x.store+" "+x.time+"〜　担当 "+x.trainer+"　"+x.member+"（"+x.date+"）"+(x.trial?"　体験":""))));top.appendChild(h)}
 if(!st){box.appendChild(el("div","上の「店舗」で、店舗を選択してください（全店舗では予約を入れられません）。","item"))}
 else if(stat()[st.store]&&stat()[st.store]!=="通常"){box.appendChild(el("div",st.store+"は、本部の措置（"+stat()[st.store]+"）により、予約を受け付けていません。","item"))}
 else{const date=$("#bk_d").value,NM=$("#bk_n").value==="1",TL=st.tr||[],tr=NM?$("#bk_t").value.trim():"",busy=(t,tt)=>B.some(x=>x.store===st.store&&x.date===date&&x.trainer===t&&mn(x.time)<tt+st.dur&&mn(x.time)+st.dur>tt);
  if(!date)box.appendChild(el("div","日付を選択してください。","item"));
  else if(st.closed.includes(new Date(date+"T00:00").getDay()))box.appendChild(el("div",st.store+"は、この日は定休日です。","item"));
  else{const o=mn(st.open),c=mn(st.close),wrap=el("div",null,"slots");
   for(let t=o;t+st.dur<=c;t+=st.step){const b=el("button",hm(t));const taken=NM?busy(tr,t):TL.every(z=>busy(z,t));b.disabled=taken||(NM?!tr:!TL.length);b.onclick=()=>{const pk=NM?tr:TL.find(z=>!busy(z,t));book(st,date,pk,hm(t),NM)};wrap.appendChild(b)}
   box.appendChild(wrap);if(!TL.length)box.appendChild(el("div","この店舗にトレーナーが登録されていません（本部の「店舗設定」で登録してください）。","item"))}}
 const NB=$("#bk_notice");NB.innerHTML="";if(MEMBER){const nm=$("#bk_m").value.trim();const N=rows.filter(r=>r.type==="notice"&&nm&&r.member===nm&&r.store===cur()).sort((a,b)=>a.at<b.at?1:-1).slice(0,5);if(N.length){NB.appendChild(el("strong","お知らせ"));N.forEach(r=>{const d=el("div",null,"res wn");d.appendChild(el("div",r.text));d.appendChild(el("small",fmt(r.at)));NB.appendChild(d)})}}
 const L=$("#bk_list");L.innerHTML="";
 B.filter(x=>!Q.trim()||(x.date+" "+x.time+" "+x.member+" "+x.trainer+" "+x.store).toLowerCase().includes(Q.trim().toLowerCase())).filter(x=>MEMBER?(x.member===$("#bk_m").value.trim()&&x.store===cur()):(!cur()||x.store===cur())).sort((a,b)=>(a.date+a.time<b.date+b.time)?-1:1).forEach(x=>{const d=el("div",null,"item");d.appendChild(el("div",x.date+" "+x.time+"　"+x.member+(x.trial?"（体験）":"")));d.appendChild(el("small","["+x.store+"] 担当："+x.trainer+" ／ 予約の記録 "+fmt(x.at)));
  const c=el("button","キャンセル","btn sm");const nw=new Date(),ymd=nw.getFullYear()+"-"+String(nw.getMonth()+1).padStart(2,"0")+"-"+String(nw.getDate()).padStart(2,"0"),same=ymd>=x.date;let pend=false;c.onclick=()=>{if(same&&!pend){pend=true;c.textContent="当日キャンセルです。1回分消化されます。確定する";return}save({type:"cancel",booking:x.id,store:x.store,member:x.member,trainer:x.trainer,date:x.date,time:x.time,same,consumed:same?1:0});save({type:"notice",store:x.store,member:x.member,text:same?x.date+" "+x.time+"〜の予約を、当日にキャンセルしました。回数券を1回分消化します。":x.date+" "+x.time+"〜の予約をキャンセルしました。回数券の消化はありません。"});render()};
  const g=el("button","体調確認へ","btn sm");g.style.marginLeft="6px";g.onclick=()=>{setM(x.member);$("#c_t").value=x.trainer;show(0)};d.appendChild(c);if(!MEMBER)d.appendChild(g);L.appendChild(d)});
 if(!L.children.length)L.appendChild(el("div","予約はありません","item"))}
function stat(){const m={};[...rows].sort((a,b)=>a.at<b.at?-1:1).forEach(r=>{if(r.type==="status")m[r.store]=r.status});return m}
function card(box,it){const c=el("div",null,"card"),h=el("div",null,"ch");h.appendChild(el("span",it.title));if(it.badge)h.appendChild(el("span",it.badge[0],"bdg "+(it.badge[1]||"")));c.appendChild(h);if(it.sub)String(it.sub).split("／").forEach(t=>c.appendChild(el("div",t,"cs")));
 if(it.tiles){const t=el("div",null,"tiles");it.tiles.forEach(x=>{const d=el("div",null,"tile "+(x[2]||""));d.appendChild(el("b",x[1]));d.appendChild(el("small",x[0]));t.appendChild(d)});c.appendChild(t)}
 if(it.lines){const l=el("div",null,"kv");it.lines.forEach(x=>{const d=el("div",null,"kvr");d.appendChild(el("span",x[0],"kvk"));d.appendChild(el("span",x[1]===""||x[1]==null?"-":String(x[1]).replace(/／/g,"\n"),"kvv"));l.appendChild(d)});c.appendChild(l)}
 if(it.mid)it.mid.forEach(n=>c.appendChild(n));if(it.lines2){const l=el("div",null,"kv");it.lines2.forEach(x=>{const d=el("div",null,"kvr");d.appendChild(el("span",x[0],"kvk"));d.appendChild(el("span",x[1]===""||x[1]==null?"-":String(x[1]),"kvv"));l.appendChild(d)});c.appendChild(l)}
 if(it.btns)c.appendChild(it.btns);box.appendChild(c)}
function cards(id,items,note,one){const b=$("#"+id);b.innerHTML="";b.classList.toggle("one",!!one);items.forEach(x=>card(b,x));if(!items.length)b.appendChild(el("div","該当なし","item"));const n=$("#"+id+"_n");if(n)n.textContent=note||""}
function svFill(box){box.innerHTML="";box.className="cards";rows.filter(r=>r.type==="survey"&&(!cur()||r.store===cur())).reverse().forEach(r=>card(box,{title:r.member,badge:[r.store,"gr"],lines:[["性別",r.sex],["生年月日",r.birth],["身長",r.h?r.h+" cm":""],["体重",r.w?r.w+" kg":""],["持病",r.d||"なし"],["既往歴・過去の怪我",r.p||"なし"],["飲酒量",r.alc],["睡眠",r.sl],["送信日時",fmt(r.at)]]}));if(!box.children.length)box.appendChild(el("div","事前アンケートはありません","item"))}
function parseEx(r){if(Array.isArray(r.exs)&&r.exs.length)return r.exs.map(x=>({n:x.n||"",m:x.m||"",sets:(x.sets||[]).map(t=>({w:t.w?(/^[0-9.]+$/.test(t.w)?t.w+" kg":t.w):"",c:t.c?t.c+" 回":""}))}));
 return(r.ex||"").split("\n").filter(x=>x.trim()).map(line=>{let head=line,tail="";const i=line.search(/：\s*1セット目/);if(i>=0){head=line.slice(0,i);tail=line.slice(i+1)}
  let n=head,m="";const p=head.indexOf("（"),q=head.lastIndexOf("）");if(p>=0&&q>p){n=head.slice(0,p);m=head.slice(p+1,q)}
  const sets=tail?tail.split(/、(?=\d+セット目)/).map(z=>{const k=z.replace(/^\d+セット目\s*/,"").split("×");return{w:(k[0]||"").replace(/kg$/,"").trim()?(k[0].trim().replace(/kg$/,"")+(/kg$/.test(k[0].trim())?" kg":"")):"",c:k[1]?k[1].trim().replace(/回$/,"")+" 回":""}}):[];return{n,m,sets}})}
function exBlock(x,i){const w=el("div",null,"exb");w.appendChild(el("div","種目"+(i+1)+"　"+(x.n||"（名称なし）"),"exh"));const g=el("div",null,"kv");const row=(k,v)=>{const d=el("div",null,"kvr");d.appendChild(el("span",k,"kvk"));d.appendChild(el("span",v||"-","kvv"));g.appendChild(d)};if(x.m)row("メモ",x.m);x.sets.forEach((t,j)=>row((j+1)+"セット目","重さ　"+(t.w||"-")+"　　　回数　"+(t.c||"-")));w.appendChild(g);return w}
function renderML(){const b=$("#ml_list");if(!b)return;const L=qm(V().filter(r=>r.type==="lesson").sort((a,b)=>a.at<b.at?1:-1));b.innerHTML="";b.className="cards";L.forEach(r=>{card(b,{title:r.member,badge:[r.nom?"指名":"おまかせ",r.nom?"wn":""],lines:[["記録日時",fmt(r.at)],["店舗",r.store],["担当",r.trainer],["時間帯",r.slot],["予約",r.bkdate?r.bkdate+" "+r.bktime+"〜":"予約なし"]],mid:parseEx(r).map(exBlock),lines2:[["扱った重さ",r.w?r.w+" kg":""],["会員ごとの上限",r.lim?r.lim+" kg":""],["即座に支えられる確認",r.sup?"あり":"なし"],["メモ",r.memo]]})});if(!L.length)b.appendChild(el("div","該当なし","item"));const n=$("#ml_n");if(n)n.textContent="該当 "+L.length+" 件"}
function renderHQ(){const S=stores(),T=stat();const items=Object.keys(S).map(k=>{const n=f=>rows.filter(r=>r.store===k&&f(r)).length;const L=n(r=>r.type==="lesson"),A=n(r=>r.type==="accident"),I=n(r=>r.type==="injury"),H=n(r=>r.type==="hiyari"),rate=L?Math.round(A/L*1000)/10:0,st=T[k]||"通常";
  const b=el("div",null,"cbtn");["営業停止（3日）","認証停止","認証取消","通常"].forEach(x=>{const e=el("button",x==="通常"?"解除":x,"btn sm");e.style.margin="0";e.onclick=()=>{save({type:"status",store:k,status:x});render()};b.appendChild(e)});
  return{title:k,badge:[st,st==="通常"?"":"ng"],tiles:[["レッスン",L],["事故",A,A?"wn":""],["保険適用",I],["ヒヤリハット",H],["事故率",rate+"%",rate>20?"ng":""]],lines:rate>20?[["監査","事故率が20%を超えています（要監査）"]]:[],btns:b}});
 cards("hq_t",items,"");
 const sv=$("#hq_sv");if(sv)svFill(sv);
 const ss=$("#st_sv");if(ss)svFill(ss)}

const qm=(arr)=>{const q=Q.trim().toLowerCase();return q?arr.filter(r=>JSON.stringify(r).toLowerCase().includes(q)):arr};
function renderHQ2(){
 const S=stores(),T=stat(),cx=new Set(rows.filter(r=>r.type==="cancel").map(r=>r.booking)),isNg=r=>/中止|受診を強く勧めます/.test(r.result||"");
 const verdict=r=>!r?["記録なし","gr"]:isNg(r)?["中止・受診","ng"]:(r.pain==="あり"||r.mood==="優れない"||(r.why&&r.why.length)||r.dis?["要配慮","wn"]:["問題なし",""]);
 cards("d_st",Object.keys(S).map(k=>{const f=x=>rows.filter(r=>r.store===k&&r.type===x),L=f("lesson"),C=f("check"),A=f("accident"),H=f("hiyari"),B=f("booking").filter(b=>!cx.has(b.id)),rate=L.length?Math.round(A.length/L.length*1000)/10:0,last=rows.filter(r=>r.store===k&&r.type!=="store"&&r.type!=="status"&&r.type!=="cancel").map(r=>r.at).sort().pop(),st=T[k]||"通常",P=C.filter(r=>r.pain==="あり").length,N=C.filter(isNg).length;
  return{title:k,badge:[st,st==="通常"?"":"ng"],sub:"営業 "+S[k].open+"〜"+S[k].close+"／定休 "+(S[k].closed.length?S[k].closed.map(i=>DAYS[i]).join("・"):"なし"),
  tiles:[["レッスン",L.length],["体調確認",C.length],["痛みの申告",P,P?"wn":""],["中止・受診",N,N?"ng":""],["事故報告",A.length,A.length?"wn":""],["保険適用",f("injury").length],["事故率",rate+"%",rate>20?"ng":""],["ヒヤリハット",H.length],["有効な予約",B.length],["指名の予約",B.filter(b=>b.nom).length],["指名料の合計（円）",B.filter(b=>b.nom).reduce((a,b)=>a+(b.fee||0),0).toLocaleString()],["当日キャンセル",f("cancel").filter(r=>r.consumed).length,f("cancel").filter(r=>r.consumed).length?"wn":""],["回数の戻し",f("refund").length,f("refund").length?"wn":""],["事前アンケート",f("survey").length]],
  lines:[["トレーナー",(S[k].tr||[]).join("・")||"未登録"],["ヒヤリハット","提出 "+H.length+"／分析・改善まで完了 "+H.filter(r=>r.done).length],["回数の戻しの理由",RFR.map(z=>z.replace(/（.*）/,"")+" "+f("refund").filter(r=>r.reason===z).length).join("\n")],["最終の記録",last?fmt(last):"なし"]]}}),"店舗ごとの状況（全店舗）");
 const M={};const g=r=>{if(!r.member||!r.store||r.type==="store")return null;const k=r.store+"\u0000"+r.member;return M[k]=M[k]||{store:r.store,m:r.member,L:0,lastL:"",C:0,P:0,lastC:null,B:0,sv:null,A:0,SC:0}};
 [...V()].sort((a,b)=>a.at<b.at?-1:1).forEach(r=>{const o=g(r);if(!o)return;if(r.type==="lesson"){o.L++;o.lastL=r.at}if(r.type==="check"){o.C++;if(r.pain==="あり")o.P++;o.lastC=r}if(r.type==="booking"&&!cx.has(r.id))o.B++;if(r.type==="survey")o.sv=r;if(r.type==="accident")o.A++;if(r.type==="cancel"&&r.consumed)o.SC++});
 const mi=qm(Object.values(M)).map(o=>{const v=verdict(o.lastC);return{title:o.m,badge:[v[0],v[1]],sub:o.store,tiles:[["レッスン",o.L],["体調確認",o.C],["痛みの申告",o.P,o.P?"wn":""],["有効な予約",o.B],["当日キャンセル",o.SC,o.SC?"wn":""],["回数券の消化",(()=>{const b=balOf(o.store,o.m);return b.L+b.SC})()],["残り回数",(()=>{const b=balOf(o.store,o.m);return b.p?b.left:(b.plan?"月会費":"未登録")})()],["事故報告",o.A,o.A?"wn":""]],lines:[["最新の体調確認",o.lastC?fmt(o.lastC.at):"なし"],["最終レッスン",o.lastL?fmt(o.lastL):"なし"],["事前アンケート",o.sv?"提出済":"未提出"],["持病",o.sv?(o.sv.d||"なし"):""],["既往歴",o.sv?(o.sv.p||"なし"):""]]}});
 cards("d_mb",mi,"該当 "+mi.length+" 名");
 const cm={};rows.filter(r=>r.type==="cancel").forEach(r=>cm[r.booking]=r);const bk=qm(rows.filter(r=>r.type==="booking"&&(!cur()||r.store===cur())).sort((a,b)=>(a.date+a.time<b.date+b.time)?-1:1)).map(r=>({title:r.date+"　"+r.time+"〜",badge:cx.has(r.id)?(cm[r.id]&&cm[r.id].consumed?["当日キャンセル（1回消化）","wn"]:["キャンセル","gr"]):(r.nom?["指名 "+(r.fee||0).toLocaleString()+"円","wn"]:(r.trial?["体験",""]:["予約済",""])),sub:r.store+"／担当 "+r.trainer+(r.nom?"（指名）":""),lines:[["会員",r.member],["予約の記録",fmt(r.at)]]}));
 cards("d_bk",bk,"該当 "+bk.length+" 件（キャンセル含む）");
 const ck=qm(V().filter(r=>r.type==="check").sort((a,b)=>a.at<b.at?1:-1)).map(r=>{const v=verdict(r);return{title:r.member,badge:[v[0],v[1]],sub:fmt(r.at)+"／"+r.store+"／担当 "+r.trainer,lines:[["時間帯",r.slot||""],["当日の状態",(r.why||[]).join("・")||"なし"],["痛む部位",r.pain==="あり"?r.pl:"なし"],["痛む動き",r.pain==="あり"?r.pm:""],["動かさなくても鈍痛",r.pain==="あり"?(r.dull?"あり":"なし"):""],["症状",(r.symptoms||[]).join("・")||"なし"],["持病の悪化",r.dis?"あり":"なし"],["判定",r.result]]}});
 cards("d_ck",ck,"該当 "+ck.length+" 件",true);
 const inj=new Set(rows.filter(r=>r.type==="injury").map(r=>r.accident));
 const ev=[];V().filter(r=>r.type==="accident").forEach(r=>ev.push({at:r.at,it:{title:"事故報告　"+r.member,badge:[inj.has(r.id)?"保険適用確定":"保険適用は未確定",inj.has(r.id)?"ng":"wn"],sub:fmt(r.at)+"／"+r.store+"／担当 "+r.trainer,lines:[["症状が出た時刻",r.on],["安静開始",r.rest],["救急要請",r.em],["本部へ連絡",r.hq],["状況",(r.q||[])[0]],["重さ・回数",(r.q||[])[1]],["痛む部位・性質",(r.q||[])[2]],["音・力が入らない感覚",(r.q||[])[3]],["立てるか・歩けるか",(r.q||[])[4]],["既往歴との関係",(r.q||[])[5]],["受診",(r.q||[])[6]]]}}));
 V().filter(r=>r.type==="hiyari").forEach(r=>ev.push({at:r.at,it:{title:"ヒヤリハット　"+r.trainer,badge:[r.done?"完了":"未完了",r.done?"":"wn"],sub:fmt(r.at)+"／"+r.store,lines:[["内容",r.c],["分析",r.a||"未記入"],["改善案",r.i||"未記入"]]}}));
 const evs=qm(ev.sort((a,b)=>a.at<b.at?1:-1).map(x=>x.it));
 cards("d_ac",evs,"該当 "+evs.length+" 件（事故 "+ev.filter(x=>x.it.title.startsWith("事故")).length+"／ヒヤリハット "+ev.filter(x=>x.it.title.startsWith("ヒヤ")).length+"）",true)}

function balAll(){const B={};const g=(st,m)=>{const k=st+"\u0000"+m;return B[k]=B[k]||{store:st,m,p:0,BK:0,WL:0,L:0,SC:0,AC:0,RF:0,plan:null}};const now=Date.now();
 const cx=new Set(rows.filter(r=>r.type==="cancel").map(r=>r.booking));const act=rows.filter(r=>r.type==="booking"&&!cx.has(r.id));
 const ld=a=>{const d=new Date(a);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
 const cov=new Set(act.map(b=>b.store+"\u0000"+b.member+"\u0000"+b.date));
 rows.forEach(r=>{if(!r.member||!r.store)return;const o=g(r.store,r.member);
  if(r.type==="ticket")o.p+=Number(r.n)||0;
  else if(r.type==="booking"&&!cx.has(r.id)){if(new Date(r.date+"T"+r.time+":00").getTime()<now)o.BK++}
  else if(r.type==="lesson"){if(!r.booking&&!cov.has(r.store+"\u0000"+r.member+"\u0000"+ld(r.at)))o.WL++}
  else if(r.type==="cancel"&&r.consumed)o.SC++;
  else if(r.type==="accident")o.AC++;
  else if(r.type==="refund")o.RF++;
  else if(r.type==="plan"){if(!o.plan||o.plan.at<r.at)o.plan=r}});
 Object.values(B).forEach(o=>{o.L=o.BK+o.WL;o.left=o.p-o.L-o.SC+o.AC+o.RF;if(o.plan){const f=new Date(o.plan.from+"T00:00:00").getTime(),e=new Date(o.plan.to+"T23:59:59").getTime();o.pst=now<f?"開始前":(now<=e?"有効":"期限切れ")}});return B}
function balOf(st,m){return balAll()[st+"\u0000"+m]||{p:0,L:0,SC:0,AC:0,left:0}}
$("#tk_k").onchange=()=>{const m=$("#tk_k").value==="m";$("#tk_tb").style.display=m?"none":"";$("#tk_mb").style.display=m?"":"none"};
$("#tk_go").onclick=()=>{const m=$("#tk_m").value.trim(),st=cur();
 if(!st){res("#tk_res","wn",["上の「店舗」で、店舗を選択してください。"]);return}
 if(!m){res("#tk_res","wn",["会員名を入力してください。"]);return}
 if($("#tk_k").value==="m"){const f=$("#tk_f").value,e=$("#tk_e").value;if(!f||!e||e<f){res("#tk_res","wn",["開始日と、開始日以降の終了日を入力してください。"]);return}
  save({type:"plan",store:st,member:m,kind:"monthly",from:f,to:e,note:$("#tk_o").value.trim()});res("#tk_res","ok",[st+"："+m+" 様の月会費を、"+f+"〜"+e+" で登録しました。"]);render();return}
 const n=parseInt($("#tk_n").value);if(!n){res("#tk_res","wn",["0以外の回数を入力してください。"]);return}
 save({type:"ticket",store:st,member:m,n,note:$("#tk_o").value.trim()});res("#tk_res","ok",[st+"："+m+" 様に "+n+" 回を登録しました。残り "+balOf(st,m).left+" 回です。"]);render()};
function renderTk(){const A=Object.values(balAll()).filter(o=>!cur()||o.store===cur()).sort((a,b)=>a.m<b.m?-1:1);
 const L=$("#tk_list");if(L){cards("tk_list",A.map(o=>{const it={title:o.m,sub:o.store,tiles:[["購入",o.p],["レッスンで消化",o.L],["当日キャンセルで消化",o.SC],["事故のため未消化",o.AC],["残り",o.left,o.left<=0&&o.p?"ng":""]],lines:[]};
  it.badge=o.p?["残り "+o.left+" 回",o.left<=0?"ng":(o.left<=2?"wn":"")]:["回数券は未登録","gr"];
  if(o.plan){it.lines.push(["月会費",o.plan.from+"〜"+o.plan.to+"（"+o.pst+"）"]);if(!o.p)it.badge=["月会費 "+o.pst,o.pst==="有効"?"":"ng"]}
  return it}),"")}
 const H=$("#tk_hist");if(H){H.innerHTML="";rows.filter(r=>(r.type==="ticket"||r.type==="plan")&&(!cur()||r.store===cur())).sort((a,b)=>a.at<b.at?1:-1).slice(0,50).forEach(r=>{const d=el("div",null,"item");d.appendChild(el("div",r.type==="plan"?r.member+"：月会費 "+r.from+"〜"+r.to:r.member+"："+(r.n>0?"+":"")+r.n+" 回"));d.appendChild(el("small",fmt(r.at)+"／"+r.store+(r.note?"／"+r.note:"")));H.appendChild(d)});if(!H.children.length)H.appendChild(el("div","登録はありません","item"))}
 const BB=$("#bk_bal");if(BB){BB.innerHTML="";if(MEMBER){const nm=$("#bk_m").value.trim();if(nm&&cur()){const o=balOf(cur(),nm);
  if(o.plan){const b=el("div",null,"res "+(o.pst==="有効"?"ok":"wn"));b.appendChild(el("div","月会費："+o.plan.from+"〜"+o.plan.to+"（"+o.pst+"）"));BB.appendChild(b)}
  if(o.p||!o.plan){const b=el("div",null,"res "+(o.p?(o.left<=0?"ng":(o.left<=2?"wn":"ok")):"wn"));if(o.p){b.appendChild(el("div","残りの回数："+o.left+" 回"));b.appendChild(el("small","購入 "+o.p+"回／レッスンで消化 "+o.L+"回／当日キャンセルで消化 "+o.SC+"回／事故のため未消化 "+o.AC+"回／お戻し "+(o.RF||0)+"回"))}else b.appendChild(el("div","回数券が登録されていません。店舗にご確認ください。"));BB.appendChild(b)}
  const ev=[];rows.filter(r=>r.store===cur()&&r.member===nm).forEach(r=>{if(r.type==="ticket")ev.push([r.at,"購入","＋"+r.n+"回"+(r.note?"（"+r.note+"）":"")]);else if(r.type==="cancel"&&r.consumed)ev.push([r.at,"当日キャンセル（"+r.date+" "+r.time+"〜）","−1回"]);else if(r.type==="refund")ev.push([r.at,"お戻し（"+r.date+" "+r.time+"〜の当日キャンセル分）／理由："+RFN[r.reason],"＋1回"]);else if(r.type==="accident")ev.push([r.at,"事故のため未消化","＋1回"])});
  if(ev.length){const dd=document.createElement("details");dd.className="dd";const sm=el("summary","回数の履歴");dd.appendChild(sm);ev.sort((a,b)=>a[0]<b[0]?1:-1).forEach(e=>{const d=el("div",null,"item");d.appendChild(el("div",e[1]+"　"+e[2]));d.appendChild(el("small",fmt(e[0])));dd.appendChild(d)});BB.appendChild(dd)}}}}}

const RFD={},RFR=["ジム側の都合","システムの不具合","お客様の意図しない予約（店舗が確認）"],RFN={"ジム側の都合":"ジム側の都合","システムの不具合":"システムの不具合","お客様の意図しない予約（店舗が確認）":"予約の誤り"};
let calM=new Date(),calSel="";calM.setDate(1);
const ymdOf=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function renderCal(){const box=$("#cal");if(!box||MEMBER)return;box.innerHTML="";const S=stores(),st=S[cur()],today=ymdOf(new Date());if(!calSel)calSel=today;
 const cm={};rows.filter(r=>r.type==="cancel").forEach(r=>cm[r.booking]=r);
 const all=rows.filter(r=>r.type==="booking"&&(!cur()||r.store===cur())),act=all.filter(b=>!cm[b.id]),cnt={};act.forEach(b=>cnt[b.date]=(cnt[b.date]||0)+1);
 const h=el("div",null,"calh"),pv=el("button","◀ 前の月"),nx=el("button","次の月 ▶"),td=el("button","今日");
 pv.onclick=()=>{calM=new Date(calM.getFullYear(),calM.getMonth()-1,1);renderCal()};nx.onclick=()=>{calM=new Date(calM.getFullYear(),calM.getMonth()+1,1);renderCal()};td.onclick=()=>{calM=new Date();calM.setDate(1);calSel=today;renderCal()};
 h.appendChild(pv);h.appendChild(el("b",calM.getFullYear()+"年"+(calM.getMonth()+1)+"月"));const r2=el("span");r2.appendChild(td);r2.appendChild(document.createTextNode(" "));r2.appendChild(nx);h.appendChild(r2);box.appendChild(h);
 const g=el("div",null,"calg");DAYS.forEach(x=>g.appendChild(el("div",x,"calw")));
 const first=calM.getDay(),last=new Date(calM.getFullYear(),calM.getMonth()+1,0).getDate();
 for(let i=0;i<first;i++)g.appendChild(el("div",null,"cd e"));
 for(let d=1;d<=last;d++){const dt=new Date(calM.getFullYear(),calM.getMonth(),d),k=ymdOf(dt),b=el("button",null,"cd"+(k===today?" td":"")+(k===calSel?" sel":"")+(st&&st.closed&&st.closed.includes(dt.getDay())?" off":""));b.appendChild(el("span",String(d)));if(cnt[k])b.appendChild(el("span",cnt[k]+"件","n"));b.onclick=()=>{calSel=k;renderCal()};g.appendChild(b)}
 box.appendChild(g);
 const sd=new Date(calSel+"T00:00:00"),day=all.filter(b=>b.date===calSel).sort((a,b)=>a.time<b.time?-1:1);
 box.appendChild(el("strong",(sd.getMonth()+1)+"月"+sd.getDate()+"日（"+DAYS[sd.getDay()]+"）の予約："+day.filter(b=>!cm[b.id]).length+" 件"+(st&&st.closed&&st.closed.includes(sd.getDay())?"　定休日":"")));
 const list=el("div");list.style.marginTop="6px";
 day.forEach(x=>{const row=el("div",null,"crow");row.appendChild(el("div",x.time+"〜","t"));const c=el("div");const canc=cm[x.id];
  const l1=el("div",(rows.some(z=>z.type==="lesson"&&z.booking===x.id)?"【記録済】":"")+x.member+"　担当 "+x.trainer+(x.nom?"　【指名 "+(x.fee||0).toLocaleString()+"円】":"")+(x.trial?"　（体験）":""));if(canc)l1.style.color="var(--sub)";c.appendChild(l1);
  if(canc){c.appendChild(el("span",canc.consumed?"当日キャンセル（1回消化）":"キャンセル","bdg "+(canc.consumed?"wn":"gr")));
   if(canc.consumed){const rf=rows.find(z=>z.type==="refund"&&z.booking===x.id);
    if(rf){c.appendChild(el("span","回数を戻しました："+rf.reason,"bdg ok"))}
    else{const S0=RFD[x.id]=RFD[x.id]||{open:false,reason:"",memo:"",pend:false};const ob=el("button",S0.open?"閉じる":"回数を戻す","btn sm");ob.style.marginLeft="6px";ob.onclick=()=>{S0.open=!S0.open;renderCal()};c.appendChild(ob);
     if(S0.open){const pn=el("div",null,"dd");const sel=document.createElement("select");sel.setAttribute("aria-label","戻す理由");[["","理由を選択してください"],...RFR.map(z=>[z,z])].forEach(a=>{const o=el("option",a[1]);o.value=a[0];sel.appendChild(o)});sel.value=S0.reason;sel.onchange=()=>{S0.reason=sel.value};pn.appendChild(sel);
      const ta=document.createElement("textarea");ta.setAttribute("aria-label","詳しい経緯");ta.placeholder="詳しい経緯（必須）";ta.value=S0.memo;ta.oninput=()=>{S0.memo=ta.value};pn.appendChild(ta);
      const em=el("div",null,"res");const go=el("button",S0.pend?"確定する（1回分が戻ります）":"回数を戻す","btn");go.type="button";go.onclick=()=>{if(!S0.reason||!S0.memo.trim()){em.className="res wn";em.textContent="理由を選び、詳しい経緯を記入してください。";return}if(!S0.pend){S0.pend=true;go.textContent="確定する（1回分が戻ります）";return}
       const dt=new Date(x.date+"T00:00:00");save({type:"refund",booking:x.id,cancel:canc.id,store:x.store,member:x.member,date:x.date,time:x.time,reason:S0.reason,memo:S0.memo.trim()});save({type:"notice",store:x.store,member:x.member,text:(dt.getMonth()+1)+"月"+dt.getDate()+"日 "+x.time+"〜の当日キャンセル分の1回を、お戻ししました。理由："+RFN[S0.reason]+"。"});delete RFD[x.id];render()};
      pn.appendChild(em);pn.appendChild(go);c.appendChild(pn)}}}}
  else{const nw=new Date(),same=ymdOf(nw)>=x.date;let pend=false;const cb=el("button","キャンセル","btn sm");cb.onclick=()=>{if(same&&!pend){pend=true;cb.textContent="当日キャンセルです。1回分消化されます。確定する";return}save({type:"cancel",booking:x.id,store:x.store,member:x.member,trainer:x.trainer,date:x.date,time:x.time,same,consumed:same?1:0});save({type:"notice",store:x.store,member:x.member,text:same?x.date+" "+x.time+"〜の予約を、当日にキャンセルしました。回数券を1回分消化します。":x.date+" "+x.time+"〜の予約をキャンセルしました。回数券の消化はありません。"});render()};
   const gb=el("button","体調確認・レッスン記録へ","btn sm");gb.style.marginLeft="6px";gb.onclick=()=>{fillBk();$("#c_bk").value=x.id;bkPick();show(0)};c.appendChild(cb);c.appendChild(gb)}
  if(x.trial&&!canc)enrollUI(x,c);
  row.appendChild(c);list.appendChild(row)});
 if(!day.length)list.appendChild(el("div","この日の予約はありません","item"));box.appendChild(list)}

const ENR={};
function genCode(){const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",u=new Uint8Array(8);crypto.getRandomValues(u);return[...u].map(v=>A[v%32]).join("")}
function enrollUI(x,c){
 const ds=rows.filter(r=>(r.type==="enroll"||r.type==="decline")&&r.booking===x.id).sort((a,b)=>(a.at||"")<(b.at||"")?-1:1),L=ds[ds.length-1];
 const box=el("div",null,"dd");box.appendChild(el("div","体験後の対応","lbl"));
 if(L&&L.type==="enroll"){const used=rows.some(r=>r.type==="enroll_used"&&r.code===L.code);
  box.appendChild(el("span",used?"入会：会員の登録が済んでいます":"入会：会員登録コードを渡してください","bdg ok"));
  if(!used){const k=el("div",L.code);k.style.cssText="font-size:22px;font-weight:700;letter-spacing:3px;margin:6px 0";box.appendChild(k);box.appendChild(el("div","有効期限："+L.exp+"まで。会員の入口で新規登録をしたあと、このコードを入力してもらいます。","note"))}}
 else{if(L)box.appendChild(el("span","見送り","bdg wn"));
  const S=ENR[x.id]=ENR[x.id]||{p:""};
  [["enroll","入会にする","入会にする。確定する（取り消せません）"],["decline","見送りにする","見送りにする。確定する（取り消せません）"]].forEach(a=>{if(a[0]==="decline"&&L)return;const b=el("button",S.p===a[0]?a[2]:a[1],"btn sm");b.style.marginRight="6px";b.onclick=()=>{
   if(S.p!==a[0]){S.p=a[0];render();return}S.p="";
   if(a[0]==="enroll"){const d=new Date();d.setDate(d.getDate()+14);save({type:"enroll",booking:x.id,store:x.store,member:x.member,code:genCode(),exp:ymdOf(d)})}
   else save({type:"decline",booking:x.id,store:x.store,member:x.member});
   render()};box.appendChild(b)})}
 c.appendChild(box)}
