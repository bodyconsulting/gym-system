const $=s=>document.querySelector(s);
let Q="";
const names=["体調確認・レッスン記録","会員レッスン記録","ヒヤリハット","事故報告","一覧・ランク","予約","店舗設定","認証状況・措置","事前アンケート","会員の事前アンケート確認","店舗の詳細","会員の状況","予約の状況","体調確認の履歴","事故・ヒヤリハット","回数券の管理","会員情報","体験","体験レッスンのお申し込み","予約完了","記録完了","アカウント管理"];
let rows=[],db=null,note="";
const KEY="ap_records_v2";
let lastSave=Promise.resolve(false);
function setSync(t,ok){const e=$("#sync");e.textContent=t;e.style.background=ok?"var(--ob)":"var(--wb)";e.style.color=ok?"var(--ok)":"var(--wn)"}
setSync("共有データベースに接続中です。表示は、接続後に最新になります。",true);
rows=[];
function el(t,x,c){const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e}
function fmt(i){try{return new Date(i).toLocaleString("ja-JP")}catch(e){return i}}
const nav=$("#nav");
names.forEach((n,i)=>{const b=el("button",n);b.onclick=()=>show(i);nav.appendChild(b)});
function show(i){const f=$("#sv_form");if(f)(i===19?$("#bd_host"):$("#s8")).appendChild(f);document.querySelectorAll("section").forEach((s,j)=>s.classList.toggle("on",i===j));[...nav.children].forEach((b,j)=>b.classList.toggle("on",i===j));if(i>=4||i===1)render();if(i===21&&typeof loadAc==="function")loadAc()}
function boxes(id,list){const d=$(id);list.forEach(t=>{const w=el("label",null,"chk");const c=document.createElement("input");c.type="checkbox";c.value=t;w.appendChild(c);w.appendChild(el("span",t));d.appendChild(w)})}
boxes("#c_why",["食事を取っていない","睡眠不足","仕事が忙しい（疲労）","二日酔い"]);
boxes("#c_sym",["選択なし","首の痛み","しびれ","腫れ（打ち身などの外傷・ジム以外の運動による）","めまい","息切れ","胸の痛み"]);
const picked=id=>[...document.querySelectorAll(id+" input:checked")].map(i=>i.value);
function save(r){
  r.id=Date.now()+"-"+Math.random().toString(36).slice(2,7);r.at=new Date().toISOString();r.store=r.store||cur();
  rows.push(r);
  if(db){try{lastSave=db.doc("records/"+r.id).set(r).then(()=>true,()=>false)}catch(e){lastSave=Promise.resolve(false)}}else lastSave=Promise.resolve(false);
  return r}
function res(id,cls,lines){const d=$(id);d.innerHTML="";const b=el("div",null,"res "+cls);lines.forEach(l=>b.appendChild(el("div",l)));d.appendChild(b)}
function judge(r){
  const s=r.symptoms,out=[];let cls="ok";
  if(r.temp>=37){return["ng",["体温37.0℃以上：その日はトレーニングを中止します。"]]}
  if(s.some(x=>/胸|息切れ|めまい/.test(x))){return["ng",["胸の痛み・息切れ・めまい：トレーニングを行わず即中止。","仰向けで足をバランスボールに乗せ、10〜15分安静にします。悪化・迷う場合は救急要請を先に行い、その後に本部へ連絡します（具体的な条件は医師の監修で確定）。","症状が出た時刻・安静開始・救急要請の時刻は「事故報告」に記録してください。"]]}
  if(s.some(x=>/首|しびれ|腫れ/.test(x))){return["ng",["首の痛み・しびれ・腫れ：トレーニングは実施せず、受診を強く勧めます。"]]}
  if(r.pain==="あり"){cls="wn";out.push("痛みの申告あり：痛む動き（"+(r.pm||"未記入")+"）を行わないメニューで実施します。","痛む部位に負担がかからないメニューに切り替えてください。");if(r.dull)out.push("動かさなくても鈍痛があります：腫れ・青あざ・内出血を確認してください。")}
  if((r.why||[]).length){cls=cls==="ok"?"wn":cls;const w=r.why;if(w.some(x=>/疲労/.test(x)))out.push("疲労：低負荷のストレッチ中心の運動に切り替えます。");if(w.some(x=>/二日酔い/.test(x)))out.push("二日酔い：汗をかく自重中心のヒート的な運動を行います。");if(w.some(x=>/食事/.test(x)))out.push("食事なし：通常どおり。ただし関節に痛みを感じた時点でその種目をやめて切り替えます。");}
  if(r.dis){cls="wn";out.push("持病の悪化の可能性：持病に合わせた症状を聞き取り、医師監修のマニュアルに従ってください。")}
  if(!out.length)out.push("通常どおり実施できます。");
  return[cls,out]}
function curCheck(){const sy=picked("#c_sym").filter(x=>x!=="選択なし");return{type:"check",member:$("#c_m").value.trim(),trainer:$("#c_t").value.trim(),slot:$("#c_slot").value,booking:$("#c_bk").value||"",why:picked("#c_why"),pain:$("#c_pain").value,pl:$("#c_pl").value,pm:$("#c_pm").value,dull:$("#c_dull").checked,symptoms:sy,dis:$("#c_dis").checked}}
function liveJudge(){const r=curCheck(),[c,l]=judge(r);const d=$("#c_live");d.innerHTML="";const bx=el("div",null,"res "+c);bx.appendChild(el("div","判定（記録前の確認）",""));l.forEach(x=>bx.appendChild(el("div",x)));d.appendChild(bx);$("#lesson_area").classList.toggle("lock",c==="ng");
 const sy=picked("#c_sym").filter(x=>x!=="選択なし");$("#c_syms").textContent=sy.length?"（選択中："+sy.length+"件）":"（選択なし）"}
function fillBk(){const sel=$("#c_bk"),v=sel.value;sel.innerHTML="";const o0=el("option","予約なし（飛び込み）");o0.value="";sel.appendChild(o0);
 const cxs=new Set(rows.filter(r=>r.type==="cancel").map(r=>r.booking)),rec=new Set(rows.filter(r=>r.type==="lesson"&&r.booking).map(r=>r.booking)),td=ymdOf(new Date()),lim=ymdOf(new Date(Date.now()+30*864e5));
 const B=rows.filter(r=>r.type==="booking"&&!cxs.has(r.id)&&!rec.has(r.id)&&r.date<=lim&&(!cur()||r.store===cur()));
 [["本日",B.filter(x=>x.date===td).sort((a,b)=>a.time<b.time?-1:1)],["過去（記録がまだのもの）",B.filter(x=>x.date<td).sort((a,b)=>a.date+a.time<b.date+b.time?1:-1)],["これから",B.filter(x=>x.date>td).sort((a,b)=>a.date+a.time<b.date+b.time?-1:1)]].forEach(g=>{if(!g[1].length)return;const og=document.createElement("optgroup");og.label=g[0];g[1].forEach(x=>{const o=el("option",x.date.slice(5).replace("-","/")+" "+x.time+"〜　"+x.member+"（担当 "+x.trainer+(x.nom?"・指名":"")+(x.trial?"・体験":"")+"）");o.value=x.id;og.appendChild(o)});sel.appendChild(og)});
 if([...sel.options].some(o=>o.value===v))sel.value=v}
function setM(v){const s=$("#c_m");if(v&&![...s.options].some(o=>o.value===v)){const o=el("option",v);o.value=v;s.appendChild(o)}s.value=v||""}
function fillMembers(){const s=$("#c_m");if(!s)return;const st=cur(),v=s.value,set=new Set();rows.forEach(r=>{if(r.member&&(!st||r.store===st)&&["booking","survey","ticket","plan","counsel"].includes(r.type))set.add(r.member)});const a=[...set].sort();s.innerHTML="";const o0=el("option","登録している会員様から選択");o0.value="";s.appendChild(o0);a.forEach(n=>{const o=el("option",n);o.value=n;s.appendChild(o)});if(v&&!set.has(v)){const o=el("option",v);o.value=v;s.appendChild(o)}s.value=v||""}
function bkPick(){const id=$("#c_bk").value;if(!id){liveJudge();return}const b=rows.find(r=>r.id===id);if(!b)return;setM(b.member);$("#c_t").value=b.trainer;const h=parseInt(b.time);$("#c_slot").value=h<12?"朝":(h<17?"昼":"夜");if(b.nom)$("#l_nom").checked=true;liveJudge()}
$("#c_bk").onchange=bkPick;
document.querySelectorAll("#s0 input,#s0 select").forEach(e=>{if(e.id!=="c_bk"&&!e.closest("#lesson_area"))e.addEventListener("change",liveJudge)});
{const bx=[...document.querySelectorAll("#c_sym input")];bx.forEach(i=>i.addEventListener("change",()=>{if(i.value==="選択なし"&&i.checked)bx.forEach(j=>{if(j!==i)j.checked=false});else if(i.checked)bx[0].checked=false;if(!bx.some(j=>j.checked))bx[0].checked=true;liveJudge()}));bx[0].checked=true}
function fin(cls,title,lines){const done=lastSave;done.then(ok=>{if(ok){$("#c_res").innerHTML="";$("#rc_t").textContent=title;const b=$("#rc_box");b.innerHTML="";const bx=el("div",null,"res "+cls);lines.forEach(x=>bx.appendChild(el("div",x)));b.appendChild(bx);show(20)}else res("#c_res","ng",["保存できませんでした。この記録はこの端末にだけ残り、店舗には届いていません（このアカウントに書き込み権限がない可能性があります）。"])})}
function resetForm(){const a=$("#s0");a.querySelectorAll("input,textarea").forEach(i=>{if(i.type==="checkbox"||i.type==="radio")i.checked=false;else i.value=""});a.querySelectorAll("select").forEach(x=>{x.selectedIndex=0});resetRows();["c_why","c_sym","c_pain"].forEach(id=>{const e=$("#"+id);if(e)e.dispatchEvent(new Event("change",{bubbles:true}))});$("#c_res").innerHTML="";liveJudge()}
$("#rc_new").onclick=()=>{resetForm();show(0)};
$("#c_go").onclick=()=>{
  const r=curCheck();
  if(!r.member||!r.trainer){res("#c_res","wn",["会員名とトレーナーを入力してください。"]);return}
  const[c,l]=judge(r);r.result=l.join(" ");
  if(c==="ng"){save(r);fin("ng","記録完了（体調確認のみ）",l.concat(["レッスンは行わないでください。体調確認のみ記録しました（"+fmt(r.at)+"）。"]));render();return}
  const ex=exData();if(!ex.length){res("#c_res","wn",["種目を1つ以上入力してください。"]);return}
  const bk=r.booking?rows.find(z=>z.id===r.booking):null;
  const L={type:"lesson",member:r.member,trainer:r.trainer,slot:r.slot,ex:exLines(),exs:ex,memo:$("#l_memo").value.trim(),w:parseFloat($("#l_w").value)||0,lim:parseFloat($("#l_lim").value)||0,sup:$("#l_sup").checked,nom:$("#l_nom").checked||!!(bk&&bk.nom)};
  if(bk){L.booking=bk.id;L.bkdate=bk.date;L.bktime=bk.time;L.store=bk.store}
  else{const cxs=new Set(rows.filter(z=>z.type==="cancel").map(z=>z.booking)),td=ymdOf(new Date());if(rows.some(z=>z.type==="booking"&&z.nom&&!cxs.has(z.id)&&z.member===L.member&&z.trainer===L.trainer&&z.date===td&&(!cur()||z.store===cur())))L.nom=true}
  const m=[];if(L.lim&&L.w>L.lim)m.push("注意：扱った重さが会員ごとの上限を超えています。");if(!L.sup)m.push("注意：即座に支えられる重さで実施した確認がありません。");
  save(r);save(L);fin((c==="wn"||m.length)?"wn":"ok","記録完了",l.concat(m,["体調確認とレッスンを記録しました（"+(L.nom?2:1)+"カウント"+(bk?"／予約 "+bk.date+" "+bk.time+"〜":"／予約なし")+"）"]));
  resetRows();$("#l_memo").value="";$("#l_nom").checked=false;$("#c_bk").value="";render();liveJudge()};
$("#h_go").onclick=()=>{
  const r={type:"hiyari",trainer:$("#h_t").value.trim(),c:$("#h_c").value.trim(),a:$("#h_a").value.trim(),i:$("#h_i").value.trim()};
  if(!r.trainer||!r.c){res("#h_res","wn",["トレーナーと内容を入力してください。"]);return}
  r.done=!!(r.a&&r.i);save(r);res("#h_res","ok",["提出しました。"+(r.done?"分析・改善案まで完了（指導手当の対象候補）。":"分析・改善案が未記入です。")]);render()};
$("#a_go").onclick=()=>{
  const g=i=>$(i).value;
  const r={type:"accident",member:g("#a_m").trim(),trainer:g("#a_t").trim(),on:g("#a_on"),rest:g("#a_rest"),em:g("#a_em"),hq:g("#a_hq"),q:["#a_1","#a_2","#a_3","#a_4","#a_5","#a_6","#a_7"].map(g)};
  if(!r.member||!r.trainer){res("#a_res","wn",["会員名とトレーナーを入力してください。"]);return}
  save(r);res("#a_res","ok",["事故を報告しました（"+fmt(r.at)+"）。本部が映像と記録を確認します。保険の可否の見通しは伝えません。"]);render()};
function confirmInjury(a){save({type:"injury",accident:a.id,trainer:a.trainer,member:a.member});render()}
function rank(){
  const c={};[...V()].sort((a,b)=>a.at<b.at?-1:1).forEach(r=>{
    if(r.type==="lesson"&&r.trainer)c[r.trainer]=(c[r.trainer]||0)+(r.nom?2:1);
    if(r.type==="injury"&&r.trainer){const n=c[r.trainer]||0;c[r.trainer]=n%100===0?Math.max(0,n-100):Math.floor(n/100)*100}});
  return c}
function render(){
  const t=$("#rk");t.innerHTML="";const hd=el("tr");["トレーナー","カウント","ランク"].forEach(x=>hd.appendChild(el("th",x)));t.appendChild(hd);
  const c=rank();Object.keys(c).forEach(k=>{const tr=el("tr");[k,c[k],Math.min(10,Math.floor(c[k]/100))+"／10"].forEach(x=>tr.appendChild(el("td",x)));t.appendChild(tr)});
  if(!Object.keys(c).length){const tr=el("tr");const td=el("td","まだ記録がありません");td.colSpan=3;tr.appendChild(td);t.appendChild(tr)}
  const done=new Set(rows.filter(r=>r.type==="injury").map(r=>r.accident));
  const acc=$("#acc");acc.innerHTML="";
  V().filter(r=>r.type==="accident").reverse().forEach(a=>{const d=el("div",null,"item");d.appendChild(el("div",a.member+"（担当："+a.trainer+"）"));d.appendChild(el("small",fmt(a.at)));
    if(done.has(a.id))d.appendChild(el("small","保険適用が確定済み（ランクに反映）"));else{const b=el("button","保険適用が確定した","btn sm");b.onclick=()=>confirmInjury(a);d.appendChild(b)}acc.appendChild(d)});
  if(!acc.children.length)acc.appendChild(el("div","事故の報告はありません","item"));
  const hy=$("#hy");hy.innerHTML="";const H=V().filter(r=>r.type==="hiyari"),by={};
  H.forEach(r=>{by[r.trainer]=by[r.trainer]||[0,0];by[r.trainer][0]++;if(r.done)by[r.trainer][1]++});
  Object.keys(by).forEach(k=>hy.appendChild(el("div",k+"：提出 "+by[k][0]+" 件／完了 "+by[k][1]+" 件","item")));
  if(!H.length)hy.appendChild(el("div","提出はありません","item"));
  const all=$("#all");all.innerHTML="";const lab={check:"体調確認",hiyari:"ヒヤリハット",accident:"事故報告",injury:"保険適用確定",survey:"事前アンケート"};
  const qs=Q.trim().toLowerCase();const AL=[...V()].filter(r=>lab[r.type]&&(r.type!=="survey"||r.pre)).filter(r=>!qs||(lab[r.type]+" "+fmt(r.at)+" "+JSON.stringify(r)).toLowerCase().includes(qs)).reverse();$("#q1n").textContent=qs?"該当 "+AL.length+" 件":"";(qs?AL:AL.slice(0,50)).forEach(r=>{const d=el("div",null,"item");d.appendChild(el("div",(r.store?"["+r.store+"] ":"")+lab[r.type]+"："+(r.member||r.trainer||"")));
    const L=[fmt(r.at)];if(r.type==="check")L.push("判定："+r.result);if(r.type==="hiyari")L.push("内容："+r.c);if(r.type==="survey"){L.push("現在の身体の悩み："+(r.n||"なし"));L.push("痛み："+(r.pain||"なし"));L.push("運動内容の希望事項："+(r.wish||"なし"))}L.forEach(t=>d.appendChild(el("small",t)));all.appendChild(d)})}
let rqT=0;function rq(){if(rqT)return;rqT=setTimeout(()=>{rqT=0;render()},120)}
const SB_URL="https://pjqqwdgkxohnsgfrdhdl.supabase.co",SB_KEY="sb_publishable_3uQCk1NNxBjjOa5AD4BpNQ_RLliLIBC";
const sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storageKey:"gym-auth-"+(["hq","store","member"].includes(location.hash.slice(1))?location.hash.slice(1):"x")}});
let MYNAME="",MYID="";
function mkdb(){return{doc:p=>({set:async r=>{const id=p.split("/")[1];let e=(await sb.from("records").insert({id,data:r})).error;if(e&&e.code==="23505")e=(await sb.from("records").update({data:r}).eq("id",id)).error;if(e)throw e}})}}
async function loadAll(){const all=[];let from=0;for(;;){const {data,error}=await sb.from("records").select("data").order("created_at").range(from,from+999);if(error)throw error;data.forEach(x=>all.push(x.data));if(data.length<1000)break;from+=1000}return all}
async function loadSlots(){const [a,b]=await Promise.all([sb.from("booked_slots").select("*"),sb.from("cancelled_bookings").select("*")]);const o=[];(a.data||[]).forEach(x=>o.push({type:"booking",id:x.id,store:x.store,trainer:x.trainer,date:x.date,time:x.time,member:"",at:"1970-01-01",_slot:true}));(b.data||[]).forEach(x=>o.push({type:"cancel",id:"c-"+x.booking,booking:x.booking,at:"1970-01-01",_slot:true}));return o}
let refBusy=false;
async function refresh(){if(refBusy)return;refBusy=true;try{const all=await loadAll();const sl=(ROLE==="member"||ROLE==="trial")?await loadSlots():[];const m=new Map(rows.map(r=>[r.id,r]));sl.forEach(x=>{if(!m.has(x.id))m.set(x.id,x)});all.forEach(v=>m.set(v.id,v));rows=[...m.values()];setSync("データベースに接続済みです。ログインした権限の範囲で、記録が共有されます。",true);rq()}catch(e){setSync("データベースに接続できませんでした。時間をおいて、もう一度お試しください。",false)}refBusy=false}
let rfT=0;function refreshSoon(){if(rfT)return;rfT=setTimeout(()=>{rfT=0;refresh()},500)}
const cur=()=>$("#store").value;
let FIXED="";let pf="";let ROLE="hq",MEMBER=false;
const hm=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const mn=s=>{const p=s.split(":").map(Number);return p[0]*60+p[1]};
const DAYS=["日","月","火","水","木","金","土"];
const V=()=>ROLE==="store"&&!FIXED?[]:rows.filter(r=>!cur()||!r.store||r.store===cur());
