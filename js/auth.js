function applyRole(){MEMBER=ROLE==="member";document.body.className=MEMBER?"mem":(ROLE==="store"?"st":(ROLE==="trial"?"tr":"hq"));nav.children[5].textContent=ROLE==="store"?"会員の予約確認":"予約";[...nav.children].forEach((b,i)=>{b.style.display=RT[ROLE].includes(i)?"":"none"});$("#role").value=ROLE;const LK=true;$("#role").parentElement.style.display=LK?"none":"";$("#store").previousElementSibling.textContent=ROLE==="hq"?"店舗（全店舗＝本部の閲覧用）":"店舗";{const lock=ROLE==="store"&&!FIXED;$("#nav").style.display=lock?"none":"";document.querySelectorAll("section").forEach(x=>x.style.display=lock?"none":"");let lm=$("#lockmsg");if(!lm){lm=el("div","この画面は、店舗ごとの専用のURLから開いてください。店舗が指定されていないため、記録は表示されません。","note");lm.id="lockmsg";$("main").insertBefore(lm,$("#nav"))}lm.style.display=lock?"":"none";$("#store").parentElement.style.display=(ROLE==="store"||ROLE==="trial")?"none":""}
 document.querySelector("h1").textContent=(ROLE==="trial"?"体験レッスンのお申し込み":"認証店 安全記録｜"+RL[ROLE]+"画面")+(ROLE==="store"&&FIXED?"｜"+FIXED:"");render();show(RT[ROLE][0])}
$("#role").onchange=e=>{ROLE=e.target.value;applyRole()};
$("#store").addEventListener("change",render);
document.querySelectorAll(".qq").forEach(i=>i.addEventListener("input",()=>{Q=i.value;document.querySelectorAll(".qq").forEach(j=>{if(j!==i)j.value=Q});render()}));
applyRole();
liveJudge();
setInterval(()=>{try{renderTk();renderHQ2()}catch(e){}},30000);
const lgMsg=(t,ok)=>{const d=$("#lg_msg");d.innerHTML="";if(t){d.appendChild(el("div",t,"res "+(ok?"ok":"wn")))}};
const ENTRY=["hq","store","member"].includes(location.hash.slice(1))?location.hash.slice(1):"";
const ENAME={hq:"本部",store:"店舗",member:"会員"};
function showLogin(){$("#lg").style.display="block";$("#lg_load").style.display="none";$("#lg_pend").style.display="none";
 if(!ENTRY){$("#lg_form").style.display="none";$("#lg_choose").style.display="block";return}
 $("#lg_choose").style.display="none";$("#lg_form").style.display="block";
 $("#lg_h").textContent="認証店 安全記録｜"+ENAME[ENTRY]+"の入口";
 if(ENTRY==="hq"){$("#lg_up").style.display="none";$("#lg_nt").style.display="none"}
 else if(ENTRY==="store"){$("#lg_nt").textContent="初めての方は、メールアドレスとパスワード(8文字以上)を入力して、「新規登録」を押してください。登録後、本部が店舗の設定をしたあと、ご利用いただけます。"}}
document.querySelectorAll("#lg_choose [data-e]").forEach(b=>b.onclick=()=>{location.hash=b.dataset.e;location.reload()});
$("#lg_back").onclick=e=>{e.preventDefault();location.hash="";location.reload()};
function showPending(t){$("#lg_inv").style.display="none";$("#lg").style.display="block";$("#lg_load").style.display="none";$("#lg_form").style.display="none";$("#lg_pend").style.display="block";$("#lg_pm").textContent=t}
function logout(){sb.auth.signOut().then(()=>{location.hash="";location.reload()},()=>{location.reload()})}
$("#lg_in").onclick=async()=>{const e=$("#lg_e").value.trim(),p=$("#lg_p").value;if(!e||!p){lgMsg("メールアドレスとパスワードを入力してください。");return}lgMsg("確認しています。",true);const {error}=await sb.auth.signInWithPassword({email:e,password:p});if(error){lgMsg("ログインできませんでした。メールアドレスとパスワードを確認してください。");return}location.reload()};
$("#lg_up").onclick=async()=>{const e=$("#lg_e").value.trim(),p=$("#lg_p").value;if(!e||!p){lgMsg("メールアドレスとパスワードを入力してください。");return}if(p.length<8){lgMsg("パスワードは、8文字以上にしてください。");return}lgMsg("登録しています。",true);const {data,error}=await sb.auth.signUp({email:e,password:p});if(error){lgMsg("登録できませんでした。既に登録されているか、入力に誤りがあります。");return}if(data&&data.session){location.reload();return}lgMsg("確認のメールを送りました。メールの案内に従って確認したあと、ログインしてください。",true)};
$("#lg_out").onclick=logout;$("#who_out").onclick=logout;
$("#lg_tr").onclick=()=>{setTimeout(()=>location.reload(),0)};
$("#ac_re").onclick=()=>loadAc();
const RN={member:"会員",store:"店舗",hq:"本部"};
async function loadAc(){const box=$("#ac_list");box.innerHTML="";$("#ac_res").innerHTML="";const {data,error}=await sb.from("profiles").select("id,email,role,store,member_name,created_at").order("created_at");if(error){res("#ac_res","ng",["読み込めませんでした。"]);return}
 const SN=Object.keys(stores());
 data.forEach(p=>{const d=el("div",null,"item");d.appendChild(el("div",p.email||"（メールアドレスなし）"));
  const sr=document.createElement("select");Object.keys(RN).forEach(k=>{const o=el("option",RN[k]);o.value=k;sr.appendChild(o)});sr.value=p.role;
  const ss=document.createElement("select");const o0=el("option","（店舗なし）");o0.value="";ss.appendChild(o0);SN.forEach(k=>{const o=el("option",k);o.value=k;ss.appendChild(o)});if(p.store&&!SN.includes(p.store)){const o=el("option",p.store);o.value=p.store;ss.appendChild(o)}ss.value=p.store||"";
  const mi=document.createElement("input");mi.value=p.member_name||"";mi.setAttribute("aria-label","会員名");
  const w=el("div",null,"row");
  const c1=document.createElement("div");c1.appendChild(el("label","区分"));c1.appendChild(sr);
  const c2=document.createElement("div");c2.appendChild(el("label","店舗"));c2.appendChild(ss);
  w.appendChild(c1);w.appendChild(c2);d.appendChild(w);
  d.appendChild(el("label","会員名（会員の場合）"));d.appendChild(mi);
  const bt=el("button","この内容で保存する","btn sm");bt.style.marginTop="8px";
  bt.onclick=async()=>{if(p.id===MYID&&sr.value!=="hq"){res("#ac_res","wn",["ご自身の区分は、本部以外に変更できません。"]);return}
   const {error}=await sb.from("profiles").update({role:sr.value,store:ss.value||null,member_name:mi.value.trim()||null}).eq("id",p.id);
   res("#ac_res",error?"ng":"ok",[error?"保存できませんでした。":(p.email||"アカウント")+"の設定を保存しました。"])};
  d.appendChild(bt);box.appendChild(d)});
 if(!data.length)box.appendChild(el("div","アカウントがありません。","item"))}
$("#inv_go").onclick=async()=>{const c=$("#inv_c").value.trim();const o=$("#inv_res");o.innerHTML="";if(!c){res("#inv_res","wn",["コードを入力してください。"]);return}
 const {error}=await sb.rpc("redeem_invite",{p_code:c});if(error){res("#inv_res","ng",[error.message||"登録できませんでした。"]);return}location.reload()};
async function enter(session){
 const {data:p,error}=await sb.from("profiles").select("role,store,member_name,email").eq("id",session.user.id).maybeSingle();
 if(error||!p){showPending("アカウントの情報を読み込めませんでした。時間をおいて、もう一度お試しください。");return}
 MYID=session.user.id;$("#who_e").textContent=p.email||session.user.email||"";$("#who").style.display="flex";
 ROLE=p.role;FIXED=p.role==="store"?(p.store||""):"";MYNAME=p.member_name||"";
 if(ENTRY&&ROLE!==ENTRY){
  if(ENTRY==="store"&&ROLE==="member"&&!MYNAME){showPending("ご登録を受け付けました。本部が店舗の設定をしたあと、ご利用いただけます。しばらくお待ちください。");return}
  showPending("このアカウントは、"+ENAME[ROLE]+"用です。"+ENAME[ROLE]+"の入口からお入りください。（ログアウトして、入口を選び直してください）");return}
 if(ROLE==="member"&&!MYNAME){showPending("ご登録を受け付けました。店舗から渡された会員登録コードを入力してください。");$("#lg_inv").style.display="block";return}
 if(ROLE==="store"&&!FIXED){showPending("店舗の設定が済んでいません。本部が設定したあと、ご利用いただけます。");return}
 db=mkdb();await refresh();applyRole();
 if(ROLE==="member"){if(p.store){const ss=$("#store");if([...ss.options].some(o=>o.value===p.store)){ss.value=p.store;ss.dispatchEvent(new Event("change"))}}["#bk_m","#sv_m"].forEach(q=>{const e=$(q);if(e){e.value=MYNAME;e.readOnly=true}});renderBook();renderTk()}
 $("#lg").style.display="none";
 sb.channel("rec").on("postgres_changes",{event:"*",schema:"public",table:"records"},refreshSoon).subscribe();
 setInterval(refresh,30000)}
(async()=>{try{
 if(location.hash.slice(1)==="trial"){ROLE="trial";db=mkdb();await refresh();applyRole();$("#lg").style.display="none";setInterval(refresh,30000);return}
 const {data}=await sb.auth.getSession();
 if(!data||!data.session){showLogin();return}
 await enter(data.session)}catch(e){showLogin();lgMsg("読み込めませんでした。ページを開き直してください。")}})();
