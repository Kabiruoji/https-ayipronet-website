import { useState, useEffect } from "react";

// ─── BRAND COLOURS (from logo) ───────────────────────────────────────────────
const B = {
  navy:    "#1B2D6B",
  navyDk:  "#111E4A",
  blue:    "#1565C0",
  blueLt:  "#1E88E5",
  green:   "#2E7D32",
  greenLt: "#43A047",
  gold:    "#C9962B",
  goldLt:  "#E0B84A",
  white:   "#FFFFFF",
  bg:      "#F5F7FA",
  bgCard:  "#FFFFFF",
  border:  "#E3E8F0",
  textMid: "#4A5568",
  textSub: "#8A96A8",
};

// ─── REAL LOGO (SVG recreation from the uploaded image) ─────────────────────
function AyiwozaLogo({ size = 56, dark = false }) {
  return (
    <svg width={size} height={size * 0.9} viewBox="0 0 120 108" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Green swoosh bottom */}
      <ellipse cx="60" cy="72" rx="46" ry="10" fill="none" stroke={B.green} strokeWidth="5" strokeLinecap="round"
        style={{transform:"rotate(-8deg)",transformOrigin:"60px 72px"}}/>
      {/* Gold figure (left) */}
      <circle cx="30" cy="30" r="6" fill={B.gold}/>
      <path d="M20 55 Q24 38 30 36 Q36 38 40 55" fill={B.gold} opacity=".85"/>
      {/* Green figure (right) */}
      <circle cx="90" cy="30" r="6" fill={B.green}/>
      <path d="M80 55 Q84 38 90 36 Q96 38 100 55" fill={B.green} opacity=".85"/>
      {/* Blue arrow (center) — gradient */}
      <defs>
        <linearGradient id="arrowG" x1="60" y1="10" x2="60" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={B.blueLt}/>
          <stop offset="100%" stopColor={B.navy}/>
        </linearGradient>
      </defs>
      {/* Arrow shaft */}
      <rect x="54" y="30" width="12" height="38" rx="3" fill="url(#arrowG)"/>
      {/* Arrow head */}
      <polygon points="60,8 46,30 74,30" fill="url(#arrowG)"/>
      {/* Gold figure arms up */}
      <line x1="22" y1="44" x2="14" y2="36" stroke={B.gold} strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="38" y1="44" x2="44" y2="36" stroke={B.gold} strokeWidth="3.5" strokeLinecap="round"/>
      {/* Green figure arms up */}
      <line x1="82" y1="44" x2="76" y2="36" stroke={B.green} strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="98" y1="44" x2="104" y2="36" stroke={B.green} strokeWidth="3.5" strokeLinecap="round"/>
      {/* Green swoosh (arc around base) */}
      <path d="M14 70 Q60 88 106 70" stroke={B.green} strokeWidth="5" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

// ─── FULL LOGO BLOCK (for login / header) ────────────────────────────────────
function LogoBlock({ compact = false }) {
  return (
    <div style={{ display: "flex", flexDirection: compact ? "row" : "column", alignItems: "center", gap: compact ? 10 : 4 }}>
      <AyiwozaLogo size={compact ? 40 : 72} />
      {!compact && (
        <div style={{ textAlign: "center", lineHeight: 1.2 }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: B.navy, letterSpacing: 2, fontFamily: "Georgia, serif" }}>AYIWOZA</div>
          <div style={{ fontSize: 11, fontWeight: 700, color: B.navy, letterSpacing: 2.5 }}>COMMITTEE OF FRIENDS</div>
          <div style={{ fontSize: 10, color: B.gold, letterSpacing: 1.5, marginTop: 1 }}>— PROSPERITY NETWORK —</div>
          <div style={{ fontSize: 9, color: B.gold, letterSpacing: 3, marginTop: 3, fontWeight: 700 }}>UNITY · GROWTH · PROSPERITY</div>
        </div>
      )}
      {compact && (
        <div>
          <div style={{ fontSize: 14, fontWeight: 900, color: B.white, letterSpacing: 1.5 }}>AYIWOZA</div>
          <div style={{ fontSize: 9, color: B.gold, letterSpacing: 1 }}>COMMITTEE OF FRIENDS</div>
        </div>
      )}
    </div>
  );
}

// ─── DATA ────────────────────────────────────────────────────────────────────
const INITIAL_MEMBERS = [
  { id:"AYI0001", name:"SHUAIBU KABIRU ADOKWE",   role:"Chairman",        phone:"08148044941", joined:"June 2026", status:"ACTIVE", password:"Adokwe@2026",     isAdmin:true  },
  { id:"AYI0002", name:"DALHATU TANKO SHUAIBU",   role:"Deputy Chairman", phone:"08065582074", joined:"June 2026", status:"ACTIVE", password:"Dalhatu@2026",    isAdmin:false },
  { id:"AYI0003", name:"ALI MUSA OGASHUWA",        role:"Secretary",       phone:"08140049900", joined:"June 2026", status:"ACTIVE", password:"Ali@2026",        isAdmin:true  },
  { id:"AYI0004", name:"SULEIMAN EBENYA",          role:"Treasurer",       phone:"07066772617", joined:"June 2026", status:"ACTIVE", password:"Ebenya@2026",     isAdmin:true  },
  { id:"AYI0005", name:"IBRAHIM ABDULJALAL",       role:"Member",          phone:"08143060635", joined:"June 2026", status:"ACTIVE", password:"Ibrahim@2026",    isAdmin:false },
  { id:"AYI0006", name:"HARUNA MUHAMMAD AWOSE",    role:"Member",          phone:"08146408138", joined:"June 2026", status:"ACTIVE", password:"Haruna1@2026",    isAdmin:false },
  { id:"AYI0007", name:"ISMAILA UMAR",             role:"Member",          phone:"07036131693", joined:"June 2026", status:"ACTIVE", password:"Ismaila@2026",    isAdmin:false },
  { id:"AYI0008", name:"MU'AWIYA KASIMU",          role:"Member",          phone:"08069676025", joined:"June 2026", status:"ACTIVE", password:"Muawiya@2026",    isAdmin:false },
  { id:"AYI0009", name:"HARUNA MUHAMMAD",          role:"Member",          phone:"07063389030", joined:"June 2026", status:"ACTIVE", password:"Haruna2@2026",    isAdmin:false },
  { id:"AYI0010", name:"MUHAMMAD EGWA",            role:"Member",          phone:"09061492722", joined:"June 2026", status:"ACTIVE", password:"Egwa@2026",       isAdmin:false },
  { id:"AYI0011", name:"NASIRU RUFAI",             role:"Member",          phone:"07043504718", joined:"June 2026", status:"ACTIVE", password:"Nasiru@2026",     isAdmin:false },
  { id:"AYI0012", name:"ABDULKARIM ISMAILA",       role:"Member",          phone:"07043131135", joined:"June 2026", status:"ACTIVE", password:"Abdulkarim@2026", isAdmin:false },
  { id:"AYI0013", name:"MUHAMMAD ISMAILA",         role:"Member",          phone:"08037597112", joined:"June 2026", status:"ACTIVE", password:"Muhammed@2026",   isAdmin:false },
  { id:"AYI0014", name:"AUDU ABDULLAHI APESHI",    role:"Member",          phone:"07030375853", joined:"June 2026", status:"ACTIVE", password:"Audu@2026",       isAdmin:false },
  { id:"AYI0015", name:"ABDUL OMENYA",             role:"Member",          phone:"08066752710", joined:"June 2026", status:"ACTIVE", password:"Abdul@2026",      isAdmin:false },
];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const fmt = n => Number(n||0).toLocaleString("en-NG",{minimumFractionDigits:2,maximumFractionDigits:2});
const initials = name => name.split(" ").slice(0,2).map(w=>w[0]).join("").toUpperCase();

const roleColor = r => ({ Chairman:B.navy, "Deputy Chairman":B.blue, Secretary:B.green, Treasurer:B.gold, Member:B.navy }[r]||B.navy);

// ─── AVATAR ──────────────────────────────────────────────────────────────────
function Avatar({ name, role, size=40 }) {
  const bg = roleColor(role);
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:bg, display:"flex",
      alignItems:"center", justifyContent:"center", fontSize:size*.32, fontWeight:800,
      color:"#fff", flexShrink:0, border:`2.5px solid ${B.gold}66`, letterSpacing:.5 }}>
      {initials(name)}
    </div>
  );
}

// ─── BADGE ───────────────────────────────────────────────────────────────────
function Badge({ text, type="green" }) {
  const map = {
    green:  { bg:"#E8F5E9", c:B.green   },
    navy:   { bg:"#E8EBF5", c:B.navy    },
    gold:   { bg:"#FDF6E3", c:"#7A5800" },
    blue:   { bg:"#E3F0FB", c:B.blue    },
    red:    { bg:"#FDECEC", c:"#C0392B" },
    gray:   { bg:"#F0F1F3", c:"#555"    },
    teal:   { bg:"#E0F4F1", c:"#00695C" },
    amber:  { bg:"#FFF3E0", c:"#E65100" },
  };
  const s = map[type]||map.gray;
  return (
    <span style={{ background:s.bg, color:s.c, fontSize:10.5, fontWeight:700,
      padding:"2px 9px", borderRadius:20, whiteSpace:"nowrap", letterSpacing:.4 }}>
      {text}
    </span>
  );
}

// ─── TOAST ───────────────────────────────────────────────────────────────────
function Toast({ msg, type }) {
  const map = { success:{bg:"#E8F5E9",c:B.green,icon:"✓"}, error:{bg:"#FDECEC",c:"#C0392B",icon:"✗"}, warn:{bg:"#FDF6E3",c:"#7A5800",icon:"⚠"} };
  const s = map[type]||map.success;
  return (
    <div style={{ position:"fixed", top:18, right:18, zIndex:9999,
      background:s.bg, color:s.c, padding:"11px 18px", borderRadius:10,
      fontSize:13, fontWeight:700, boxShadow:"0 6px 24px rgba(0,0,0,.15)",
      display:"flex", alignItems:"center", gap:8, border:`1.5px solid ${s.c}44` }}>
      <span>{s.icon}</span>{msg}
    </div>
  );
}

// ─── MODAL ───────────────────────────────────────────────────────────────────
function Modal({ title, onClose, children, width=420 }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(17,30,74,.5)", display:"flex",
      alignItems:"center", justifyContent:"center", zIndex:300, padding:16 }}
      onClick={onClose}>
      <div style={{ background:"#fff", borderRadius:18, width, maxWidth:"95vw",
        maxHeight:"90vh", overflowY:"auto", boxShadow:"0 30px 80px rgba(0,0,0,.3)" }}
        onClick={e=>e.stopPropagation()}>
        {/* Modal header stripe */}
        <div style={{ background:`linear-gradient(135deg,${B.navy},${B.blue})`,
          padding:"1rem 1.5rem", borderRadius:"18px 18px 0 0",
          display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontWeight:800, fontSize:15, color:"#fff", letterSpacing:.5 }}>{title}</span>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,.2)", border:"none",
            width:28, height:28, borderRadius:"50%", cursor:"pointer", color:"#fff",
            fontSize:16, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
        </div>
        <div style={{ padding:"1.5rem" }}>{children}</div>
      </div>
    </div>
  );
}

// ─── FIELD / INPUT ───────────────────────────────────────────────────────────
const iStyle = {
  background:"#F8F9FC", color:"#1a1a1a", border:`1.5px solid ${B.border}`,
  borderRadius:9, padding:"9px 13px", fontSize:14, width:"100%", boxSizing:"border-box", outline:"none",
};
function Field({ label, children }) {
  return (
    <div style={{ marginBottom:13 }}>
      <label style={{ fontSize:11, fontWeight:700, color:B.textMid, display:"block",
        marginBottom:5, textTransform:"uppercase", letterSpacing:.6 }}>{label}</label>
      {children}
    </div>
  );
}

// ─── MODAL BUTTONS ───────────────────────────────────────────────────────────
function MBtns({ onCancel, onSave, saveLabel="Save" }) {
  return (
    <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:"1.25rem" }}>
      <button onClick={onCancel} style={{ background:"transparent", border:`1.5px solid ${B.border}`,
        borderRadius:9, padding:"8px 20px", cursor:"pointer", fontSize:13, color:B.textMid }}>Cancel</button>
      <button onClick={onSave} style={{ background:`linear-gradient(135deg,${B.navy},${B.blue})`,
        color:"#fff", border:"none", borderRadius:9, padding:"8px 22px",
        cursor:"pointer", fontSize:13, fontWeight:700, boxShadow:`0 3px 12px ${B.navy}44` }}>
        {saveLabel}
      </button>
    </div>
  );
}

// ─── TABLE HELPERS ───────────────────────────────────────────────────────────
function Th({ children }) {
  return <th style={{ textAlign:"left", padding:"9px 12px", color:B.textSub, fontWeight:700,
    fontSize:10.5, textTransform:"uppercase", letterSpacing:.5,
    borderBottom:`1.5px solid ${B.border}`, background:B.bg }}>{children}</th>;
}
function Td({ children, style={} }) {
  return <td style={{ padding:"10px 12px", borderBottom:`1px solid #F0F2F7`,
    verticalAlign:"middle", ...style }}>{children}</td>;
}

// ─── ACTION BUTTON ───────────────────────────────────────────────────────────
function ABtn({ icon, label, onClick, color=B.blue }) {
  return (
    <button onClick={e=>{e.stopPropagation();onClick();}}
      style={{ background:"transparent", border:`1.5px solid ${color}55`, borderRadius:7,
        padding:"3px 9px", cursor:"pointer", fontSize:12, color, fontWeight:700,
        display:"inline-flex", alignItems:"center", gap:4, whiteSpace:"nowrap" }}>
      {icon} {label}
    </button>
  );
}

// ─── STAT CARD ───────────────────────────────────────────────────────────────
function StatCard({ icon, label, value, color }) {
  return (
    <div style={{ background:"#fff", borderRadius:12, padding:"1rem",
      border:`1.5px solid ${B.border}`, boxShadow:"0 2px 8px rgba(0,0,0,.04)" }}>
      <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:7 }}>
        <div style={{ width:30, height:30, borderRadius:8, background:`${color}18`,
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>{icon}</div>
        <span style={{ fontSize:10.5, color:B.textSub, fontWeight:700,
          textTransform:"uppercase", letterSpacing:.4, lineHeight:1.2 }}>{label}</span>
      </div>
      <p style={{ margin:0, fontSize:17, fontWeight:800, color }}>{value}</p>
    </div>
  );
}

// ─── LOGIN PAGE ──────────────────────────────────────────────────────────────
function LoginPage({ members, onLogin }) {
  const [id,setId] = useState("");
  const [pw,setPw] = useState("");
  const [show,setShow] = useState(false);
  const [err,setErr] = useState("");
  const [shake,setShake] = useState(false);

  function handle() {
    const m = members.find(x=>x.id.toLowerCase()===id.trim().toLowerCase());
    if(!m||m.password!==pw) {
      setErr(m?"Incorrect password.":"Member ID not found.");
      setShake(true); setTimeout(()=>setShake(false),500);
      return;
    }
    onLogin(m);
  }

  return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(160deg,${B.navyDk} 0%,${B.navy} 45%,${B.blue} 100%)`,
      display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ width:400, maxWidth:"100%" }}>
        {/* Logo card */}
        <div style={{ background:"rgba(255,255,255,.07)", borderRadius:20, padding:"2rem",
          marginBottom:16, textAlign:"center", backdropFilter:"blur(10px)",
          border:"1px solid rgba(255,255,255,.15)" }}>
          <LogoBlock compact={false}/>
        </div>
        {/* Login card */}
        <div style={{ background:"#fff", borderRadius:20, padding:"2rem",
          boxShadow:"0 30px 80px rgba(0,0,0,.35)",
          animation: shake?"shake .4s ease":"none" }}>
          <style>{`@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}`}</style>
          <p style={{ margin:"0 0 1.5rem", fontWeight:800, fontSize:17, color:B.navy, textAlign:"center" }}>
            Member Sign In
          </p>
          {err&&(
            <div style={{ background:"#FDECEC", color:"#C0392B", padding:"9px 13px",
              borderRadius:9, fontSize:13, marginBottom:14, textAlign:"center",
              border:"1px solid #F5C6CB", fontWeight:600 }}>{err}</div>
          )}
          <Field label="Member ID">
            <input style={iStyle} value={id} placeholder="e.g. AYI0001"
              onChange={e=>{setId(e.target.value);setErr("");}}
              onKeyDown={e=>e.key==="Enter"&&handle()}/>
          </Field>
          <Field label="Password">
            <div style={{ position:"relative" }}>
              <input style={iStyle} type={show?"text":"password"} value={pw} placeholder="Enter password"
                onChange={e=>{setPw(e.target.value);setErr("");}}
                onKeyDown={e=>e.key==="Enter"&&handle()}/>
              <button onClick={()=>setShow(!show)} style={{ position:"absolute", right:10,
                top:"50%", transform:"translateY(-50%)", background:"none", border:"none",
                cursor:"pointer", fontSize:16, color:B.textSub }}>{show?"🙈":"👁"}</button>
            </div>
          </Field>
          <button onClick={handle} style={{ width:"100%", background:`linear-gradient(135deg,${B.navy},${B.blue})`,
            color:"#fff", border:"none", borderRadius:10, padding:"13px",
            fontSize:15, fontWeight:800, cursor:"pointer", letterSpacing:1,
            boxShadow:`0 5px 18px ${B.navy}55`, marginTop:4 }}>
            SIGN IN
          </button>
          <p style={{ textAlign:"center", marginTop:14, fontSize:11, color:B.textSub }}>
            Default password: <strong style={{color:B.navy}}>Firstname@2026</strong>
          </p>
        </div>
        <p style={{ textAlign:"center", color:"rgba(255,255,255,.4)", fontSize:11, marginTop:14 }}>
          Unity · Growth · Prosperity
        </p>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [members,setMembers]         = useState(INITIAL_MEMBERS);
  const [contributions,setContribs]  = useState({});
  const [loans,setLoans]             = useState([]);
  const [user,setUser]               = useState(null);
  const [loaded,setLoaded]           = useState(false);
  const [view,setView]               = useState("dashboard");
  const [toast,setToast]             = useState(null);
  const [modal,setModal]             = useState(null);
  const [selMember,setSelMember]     = useState(null);
  const [editC,setEditC]             = useState(null);
  const [loanPayT,setLoanPayT]       = useState(null);
  const [cf,setCf]                   = useState({memberId:"",amount:"",month:"",year:new Date().getFullYear()});
  const [lf,setLf]                   = useState({memberId:"",amount:"",months:10});
  const [payAmt,setPayAmt]           = useState("");
  const [pwF,setPwF]                 = useState({old:"",p1:"",p2:"",s0:false,s1:false,s2:false});

  const showToast = (msg,type="success") => { setToast({msg,type}); setTimeout(()=>setToast(null),3500); };

  useEffect(()=>{
    async function load(){
      try{const r=await window.storage.get("ayi2-members");if(r)setMembers(JSON.parse(r.value));}catch{}
      try{const r=await window.storage.get("ayi2-contribs");if(r)setContribs(JSON.parse(r.value));}catch{}
      try{const r=await window.storage.get("ayi2-loans");if(r)setLoans(JSON.parse(r.value));}catch{}
      setLoaded(true);
    }
    load();
  },[]);

  const saveM = async d=>{setMembers(d);try{await window.storage.set("ayi2-members",JSON.stringify(d));}catch{}};
  const saveC = async d=>{setContribs(d);try{await window.storage.set("ayi2-contribs",JSON.stringify(d));}catch{}};
  const saveL = async d=>{setLoans(d);try{await window.storage.set("ayi2-loans",JSON.stringify(d));}catch{}};

  const getMC = id => contributions[id]||[];
  const getMT = id => getMC(id).reduce((s,c)=>s+Number(c.amount),0);
  const getML = id => loans.filter(l=>l.memberId===id);
  const getOut = id => getML(id).filter(l=>l.status==="active").reduce((s,l)=>s+Number(l.balance),0);

  const totC   = members.reduce((s,m)=>s+getMT(m.id),0);
  const totL   = totC*.7;
  const totR   = totC*.3;
  const totOut = loans.filter(l=>l.status==="active").reduce((s,l)=>s+Number(l.balance),0);
  const totP   = loans.reduce((s,l)=>s+Number(l.profit||0),0);
  const pShare = id => totC>0&&totP>0?(getMT(id)/totC)*totP:0;

  // ── actions ──
  function addContrib(){
    if(!cf.memberId||!cf.amount||!cf.month){showToast("Fill all fields","error");return;}
    if(Number(cf.amount)<2000){showToast("Min ₦2,000","error");return;}
    const e={id:Date.now(),amount:Number(cf.amount),month:cf.month,year:cf.year,date:new Date().toLocaleDateString("en-NG")};
    const u={...contributions,[cf.memberId]:[...(contributions[cf.memberId]||[]),e]};
    saveC(u); setModal(null); setCf({memberId:"",amount:"",month:"",year:new Date().getFullYear()});
    showToast("Contribution recorded ✓");
  }
  function updContrib(){
    if(!editC?.amount||Number(editC.amount)<2000){showToast("Min ₦2,000","error");return;}
    const u={...contributions,[editC.memberId]:contributions[editC.memberId].map(c=>c.id===editC.id?{...c,amount:Number(editC.amount),month:editC.month,year:editC.year}:c)};
    saveC(u); setModal(null); setEditC(null); showToast("Updated ✓");
  }
  function delContrib(mid,cid){
    if(!window.confirm("Delete this contribution?"))return;
    const u={...contributions,[mid]:(contributions[mid]||[]).filter(c=>c.id!==cid)};
    saveC(u); showToast("Deleted","warn");
  }
  function approveLoan(){
    if(!lf.memberId||!lf.amount){showToast("Fill all fields","error");return;}
    if(getOut(lf.memberId)>0){showToast("Member has active loan","error");return;}
    const amt=Number(lf.amount);
    if(amt>totL-totOut){showToast("Insufficient loanable funds","error");return;}
    const profit=Math.round(amt*.05);
    saveL([...loans,{id:Date.now(),memberId:lf.memberId,amount:amt,profit,balance:amt,months:Number(lf.months),payments:[],status:"active",date:new Date().toLocaleDateString("en-NG")}]);
    setModal(null); setLf({memberId:"",amount:"",months:10}); showToast("Loan approved ✓");
  }
  function recPayment(){
    if(!payAmt||Number(payAmt)<=0){showToast("Enter valid amount","error");return;}
    const u=loans.map(l=>{
      if(l.id!==loanPayT.id)return l;
      const nb=Math.max(0,l.balance-Number(payAmt));
      return{...l,balance:nb,payments:[...(l.payments||[]),{amount:Number(payAmt),date:new Date().toLocaleDateString("en-NG")}],status:nb===0?"repaid":"active"};
    });
    saveL(u); setModal(null); setPayAmt(""); showToast("Payment recorded ✓");
  }
  function changePw(){
    if(pwF.old!==user.password){showToast("Current password wrong","error");return;}
    if(pwF.p1.length<6){showToast("Too short (min 6)","error");return;}
    if(pwF.p1!==pwF.p2){showToast("Passwords don't match","error");return;}
    const u=members.map(m=>m.id===user.id?{...m,password:pwF.p1}:m);
    saveM(u); setUser({...user,password:pwF.p1});
    setModal(null); setPwF({old:"",p1:"",p2:"",s0:false,s1:false,s2:false});
    showToast("Password changed ✓");
  }

  if(!loaded) return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"100vh",background:B.bg,flexDirection:"column",gap:16}}>
      <AyiwozaLogo size={72}/>
      <p style={{color:B.navy,fontWeight:700,fontSize:15}}>Loading portal…</p>
    </div>
  );
  if(!user) return <LoginPage members={members} onLogin={m=>{setUser(m);setView("dashboard");}}/>;

  const isAdmin = user.isAdmin;
  const navItems = [
    {key:"dashboard",label:"Dashboard",icon:"🏠"},
    {key:"members",  label:"Members",  icon:"👥"},
    {key:"contributions",label:"Contributions",icon:"💰"},
    {key:"loans",    label:"Loans",    icon:"🏦"},
                ...(isAdmin?[{key:"members",label:"Members",icon:"👥"},{key:"reports",label:"Reports",icon:"📊"}]:[]),
  ];

  return (
    <div style={{fontFamily:"'Segoe UI',system-ui,sans-serif",background:B.bg,minHeight:"100vh",maxWidth:820,margin:"0 auto"}}>

      {/* TOP BAR */}
      <div style={{background:`linear-gradient(135deg,${B.navyDk} 0%,${B.navy} 60%,${B.blue} 100%)`,
        position:"sticky",top:0,zIndex:50,boxShadow:"0 3px 16px rgba(17,30,74,.35)"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 1.25rem",height:56}}>
          <LogoBlock compact={true}/>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            {/* Password change icon */}
            <button onClick={()=>setModal("changePw")} title="Change Password"
              style={{background:"rgba(255,255,255,.12)",border:"1px solid rgba(255,255,255,.2)",
                borderRadius:9,width:36,height:36,cursor:"pointer",fontSize:18,
                display:"flex",alignItems:"center",justifyContent:"center",transition:"background .2s"}}
              onMouseOver={e=>e.currentTarget.style.background="rgba(255,255,255,.22)"}
              onMouseOut={e=>e.currentTarget.style.background="rgba(255,255,255,.12)"}>
              🔑
            </button>
            {/* User chip */}
            <div style={{display:"flex",alignItems:"center",gap:8,background:"rgba(255,255,255,.12)",
              borderRadius:9,padding:"5px 12px",cursor:"pointer",border:"1px solid rgba(255,255,255,.2)"}}
              onClick={()=>setUser(null)} title="Sign out">
              <Avatar name={user.name} role={user.role} size={26}/>
              <div>
                <p style={{margin:0,fontSize:11,color:"#fff",fontWeight:700}}>{user.name.split(" ")[0]}</p>
                <p style={{margin:0,fontSize:9,color:B.goldLt}}>{user.role}</p>
              </div>
              <span style={{color:"rgba(255,255,255,.45)",fontSize:13}}>↩</span>
            </div>
          </div>
        </div>
        {/* NAV */}
        <div style={{display:"flex",gap:2,padding:"0 1rem .6rem"}}>
          {navItems.map(n=>(
            <button key={n.key} onClick={()=>setView(n.key)}
              style={{display:"flex",alignItems:"center",gap:5,padding:"6px 13px",
                borderRadius:8,border:"none",cursor:"pointer",fontSize:12,fontWeight:700,
                background:view===n.key?"rgba(255,255,255,.18)":"transparent",
                color:view===n.key?B.gold:"rgba(255,255,255,.65)",
                borderBottom:view===n.key?`2px solid ${B.gold}`:"2px solid transparent",
                transition:"all .2s"}}>
              {n.icon} {n.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{padding:"1.25rem"}}>
        {toast&&<Toast msg={toast.msg} type={toast.type}/>}

        {/* PAGE TITLE STRIP */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1.25rem"}}>
          <div>
            <h2 style={{margin:0,fontSize:18,fontWeight:900,color:B.navy}}>
              {navItems.find(n=>n.key===view)?.icon} {navItems.find(n=>n.key===view)?.label}
            </h2>
            <p style={{margin:0,fontSize:12,color:B.textSub}}>
              {new Date().toLocaleDateString("en-NG",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}
            </p>
          </div>
          {view==="contributions"&&isAdmin&&(
            <PrimaryBtn onClick={()=>setModal("contrib")}>+ Record</PrimaryBtn>
          )}
          {view==="loans"&&isAdmin&&(
            <PrimaryBtn onClick={()=>setModal("loan")}>+ New Loan</PrimaryBtn>
          )}
        </div>

        {/* ── DASHBOARD ──────────────────────────────────────────────── */}
        {view==="dashboard"&&(
          <div>
            {/* Welcome banner */}
            <div style={{background:`linear-gradient(135deg,${B.navy},${B.blue})`,borderRadius:16,
              padding:"1.5rem",marginBottom:"1.25rem",position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",right:-20,top:-20,opacity:.06}}>
                <AyiwozaLogo size={160}/>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:14}}>
                <Avatar name={user.name} role={user.role} size={54}/>
                <div>
                  <p style={{margin:0,fontSize:20,fontWeight:900,color:"#fff"}}>
                    Welcome, {user.name.split(" ")[0]}!
                  </p>
                  <p style={{margin:"2px 0",fontSize:12,color:B.goldLt}}>{user.role} · {user.id}</p>
                  <p style={{margin:"6px 0 0",fontSize:13,color:"rgba(255,255,255,.8)"}}>
                    Your total savings: <strong style={{color:"#fff",fontSize:15}}>₦{fmt(getMT(user.id))}</strong>
                    &nbsp;·&nbsp; Active loan: <strong style={{color:getOut(user.id)>0?"#FF8A80":"rgba(255,255,255,.7)"}}>₦{fmt(getOut(user.id))}</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10,marginBottom:"1.25rem"}}>
              <StatCard icon="👥" label="Members"          value={members.length}       color={B.navy}/>
              <StatCard icon="💰" label="Contributions"    value={`₦${fmt(totC)}`}      color={B.green}/>
              <StatCard icon="🏦" label="Loanable (70%)"   value={`₦${fmt(totL)}`}      color={B.blue}/>
              <StatCard icon="🔒" label="Reserve (30%)"    value={`₦${fmt(totR)}`}      color={B.gold}/>
              <StatCard icon="📋" label="Outstanding"      value={`₦${fmt(totOut)}`}    color="#C0392B"/>
              <StatCard icon="📈" label="Profit Earned"    value={`₦${fmt(totP)}`}      color={B.green}/>
            </div>

            {/* My account */}
            <div style={{background:"#fff",borderRadius:14,border:`1.5px solid ${B.border}`,padding:"1.25rem"}}>
              <p style={{margin:"0 0 1rem",fontWeight:800,color:B.navy,fontSize:14,
                borderLeft:`4px solid ${B.gold}`,paddingLeft:10}}>My Account Summary</p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
                {[
                  {l:"Total Saved",v:`₦${fmt(getMT(user.id))}`,c:B.green},
                  {l:"Active Loan",v:`₦${fmt(getOut(user.id))}`,c:"#C0392B"},
                  {l:"Est. Profit Share",v:`₦${fmt(pShare(user.id))}`,c:B.blue},
                ].map(x=>(
                  <div key={x.l} style={{background:B.bg,borderRadius:10,padding:"12px",textAlign:"center",
                    border:`1px solid ${B.border}`}}>
                    <p style={{margin:0,fontSize:11,color:B.textSub,fontWeight:700}}>{x.l}</p>
                    <p style={{margin:"5px 0 0",fontWeight:800,color:x.c,fontSize:15}}>{x.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── MEMBERS ────────────────────────────────────────────────── */}
        {view==="members"&&!isAdmin&&(
          <div style={{background:"#fff",borderRadius:14,border:`1.5px solid ${B.border}`,
            padding:"2.5rem",textAlign:"center"}}>
            <div style={{fontSize:48,marginBottom:12}}>🔒</div>
            <p style={{fontWeight:800,color:B.navy,fontSize:16,margin:"0 0 6px"}}>Access Restricted</p>
            <p style={{color:B.textSub,fontSize:13,margin:0}}>Only administrators can view the members directory.</p>
          </div>
        )}
        {view==="members"&&isAdmin&&(
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {members.map(m=>(
              <div key={m.id} onClick={()=>{setSelMember(m);setModal("memberDetail");}}
                style={{background:"#fff",borderRadius:13,padding:"1rem 1.25rem",
                  border:`1.5px solid ${B.border}`,cursor:"pointer",
                  transition:"box-shadow .2s,border-color .2s",
                  boxShadow:"0 2px 6px rgba(0,0,0,.04)"}}
                onMouseOver={e=>{e.currentTarget.style.boxShadow="0 6px 20px rgba(27,45,107,.12)";e.currentTarget.style.borderColor=B.blue+"66";}}
                onMouseOut={e=>{e.currentTarget.style.boxShadow="0 2px 6px rgba(0,0,0,.04)";e.currentTarget.style.borderColor=B.border;}}>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <Avatar name={m.name} role={m.role} size={46}/>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                      <span style={{fontWeight:800,fontSize:14,color:B.navy}}>{m.name}</span>
                      <Badge text={m.role} type={m.isAdmin?"gold":"navy"}/>
                      <Badge text={m.id} type="gray"/>
                      {m.isAdmin&&<Badge text="ADMIN" type="blue"/>}
                    </div>
                    <p style={{margin:"3px 0 0",fontSize:12,color:B.textSub}}>{m.phone} · Joined {m.joined}</p>
                  </div>
                  <div style={{textAlign:"right",flexShrink:0}}>
                    <p style={{margin:0,fontWeight:800,color:B.green,fontSize:14}}>₦{fmt(getMT(m.id))}</p>
                    <p style={{margin:0,fontSize:10,color:B.textSub}}>saved</p>
                    {getOut(m.id)>0&&<p style={{margin:"2px 0 0",fontSize:10,color:"#C0392B",fontWeight:700}}>Loan: ₦{fmt(getOut(m.id))}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── CONTRIBUTIONS ──────────────────────────────────────────── */}
        {view==="contributions"&&(
          <div>
            {!isAdmin&&(
              <Section title="My Contributions" right={<span style={{fontWeight:800,color:B.green}}>₦{fmt(getMT(user.id))}</span>}>
                <TableWrap>
                  <thead><tr><Th>Month</Th><Th>Year</Th><Th>Amount</Th><Th>Date Paid</Th></tr></thead>
                  <tbody>
                    {getMC(user.id).length===0
                      ?<EmptyRow cols={4} msg="No contributions yet."/>
                      :getMC(user.id).map(c=>(
                        <tr key={c.id}>
                          <Td>{c.month}</Td><Td>{c.year}</Td>
                          <Td><strong style={{color:B.green}}>₦{fmt(c.amount)}</strong></Td>
                          <Td>{c.date}</Td>
                        </tr>
                      ))
                    }
                  </tbody>
                </TableWrap>
              </Section>
            )}
            {isAdmin&&(
              <>
                <Section title="All Contributions">
                  <TableWrap>
                    <thead><tr><Th>Member</Th><Th>Month/Year</Th><Th>Amount</Th><Th>Date</Th><Th>Actions</Th></tr></thead>
                    <tbody>
                      {Object.entries(contributions).flatMap(([mid,cs])=>
                        cs.map(c=>({...c,mid,mn:members.find(m=>m.id===mid)?.name||mid}))
                      ).sort((a,b)=>b.id-a.id).map(c=>(
                        <tr key={c.id}>
                          <Td><span style={{fontSize:12,fontWeight:600}}>{c.mn}</span></Td>
                          <Td>{c.month} {c.year}</Td>
                          <Td><strong style={{color:B.green}}>₦{fmt(c.amount)}</strong></Td>
                          <Td style={{fontSize:12}}>{c.date}</Td>
                          <Td>
                            <div style={{display:"flex",gap:5}}>
                              <ABtn icon="✏️" label="Edit" color={B.blue} onClick={()=>{setEditC({...c,memberId:c.mid});setModal("editContrib");}}/>
                              <ABtn icon="🗑" label="Del" color="#C0392B" onClick={()=>delContrib(c.mid,c.id)}/>
                            </div>
                          </Td>
                        </tr>
                      ))}
                      {Object.keys(contributions).length===0&&<EmptyRow cols={5} msg="No contributions yet."/>}
                    </tbody>
                  </TableWrap>
                </Section>
                <div style={{marginTop:"1rem"}}>
                  <Section title="Member Summary">
                    <TableWrap>
                      <thead><tr><Th>Member</Th><Th>Role</Th><Th>Total Saved</Th><Th>Est. Profit Share</Th></tr></thead>
                      <tbody>
                        {members.map(m=>(
                          <tr key={m.id}>
                            <Td><span style={{fontSize:12,fontWeight:700}}>{m.name}</span></Td>
                            <Td><Badge text={m.role} type={m.isAdmin?"gold":"navy"}/></Td>
                            <Td><strong style={{color:B.green}}>₦{fmt(getMT(m.id))}</strong></Td>
                            <Td><strong style={{color:B.blue}}>₦{fmt(pShare(m.id))}</strong></Td>
                          </tr>
                        ))}
                      </tbody>
                    </TableWrap>
                  </Section>
                </div>
              </>
            )}
          </div>
        )}

        {/* ── LOANS ──────────────────────────────────────────────────── */}
        {view==="loans"&&(
          <div>
            {isAdmin&&(
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(145px,1fr))",gap:10,marginBottom:"1rem"}}>
                <StatCard icon="🏦" label="Loanable Funds"  value={`₦${fmt(totL)}`}                       color={B.green}/>
                <StatCard icon="📤" label="Out on Loan"     value={`₦${fmt(totOut)}`}                     color="#C0392B"/>
                <StatCard icon="✅" label="Available"       value={`₦${fmt(Math.max(0,totL-totOut))}`}    color={B.blue}/>
                <StatCard icon="💹" label="Total Profit"    value={`₦${fmt(totP)}`}                       color={B.gold}/>
              </div>
            )}
            <Section title="Loan Records">
              <TableWrap>
                <thead><tr>
                  <Th>Member</Th><Th>Amount</Th><Th>Balance</Th><Th>Status</Th><Th>Date</Th>
                  {isAdmin&&<Th>Action</Th>}
                </tr></thead>
                <tbody>
                  {(isAdmin?loans:loans.filter(l=>l.memberId===user.id)).length===0
                    ?<EmptyRow cols={isAdmin?6:5} msg="No loans yet."/>
                    :(isAdmin?loans:loans.filter(l=>l.memberId===user.id)).slice().reverse().map(l=>(
                      <tr key={l.id}>
                        <Td><span style={{fontSize:12,fontWeight:600}}>{members.find(m=>m.id===l.memberId)?.name.split(" ")[0]||l.memberId}</span></Td>
                        <Td>₦{fmt(l.amount)}</Td>
                        <Td><strong style={{color:"#C0392B"}}>₦{fmt(l.balance)}</strong></Td>
                        <Td><Badge text={l.status} type={l.status==="repaid"?"teal":"amber"}/></Td>
                        <Td style={{fontSize:12}}>{l.date}</Td>
                        {isAdmin&&<Td>{l.status==="active"&&
                          <ABtn icon="💳" label="Pay" color={B.green} onClick={()=>{setLoanPayT(l);setModal("loanPay");}}/>
                        }</Td>}
                      </tr>
                    ))
                  }
                </tbody>
              </TableWrap>
            </Section>
          </div>
        )}

        {/* ── REPORTS ────────────────────────────────────────────────── */}
        {view==="reports"&&isAdmin&&(
          <div>
            {/* Report header */}
            <div style={{background:`linear-gradient(135deg,${B.navyDk},${B.blue})`,borderRadius:14,
              padding:"1.5rem",marginBottom:"1rem",display:"flex",alignItems:"center",gap:16}}>
              <AyiwozaLogo size={52}/>
              <div>
                <p style={{margin:0,fontWeight:900,color:"#fff",fontSize:16,letterSpacing:1}}>AYIWOZA COMMITTEE OF FRIENDS</p>
                <p style={{margin:"2px 0 0",fontSize:11,color:B.goldLt,letterSpacing:2}}>FINANCIAL REPORT — {new Date().getFullYear()}</p>
              </div>
            </div>
            <Section title="Fund Summary">
              <TableWrap>
                <tbody>
                  {[
                    ["Total Member Contributions",`₦${fmt(totC)}`,B.green],
                    ["Loanable Funds (70%)",`₦${fmt(totL)}`,B.blue],
                    ["Reserve Funds (30%)",`₦${fmt(totR)}`,"#7A5800"],
                    ["Loans Outstanding",`₦${fmt(totOut)}`,"#C0392B"],
                    ["Available to Lend",`₦${fmt(Math.max(0,totL-totOut))}`,B.navy],
                    ["Total Profit Earned (5% fees)",`₦${fmt(totP)}`,B.green],
                  ].map(([l,v,c])=>(
                    <tr key={l}>
                      <Td><span style={{color:B.textMid,fontWeight:600}}>{l}</span></Td>
                      <Td><strong style={{color:c,fontSize:15}}>{v}</strong></Td>
                    </tr>
                  ))}
                </tbody>
              </TableWrap>
            </Section>
            <div style={{marginTop:"1rem"}}>
              <Section title="Profit Sharing (Eid-el-Adha Distribution)"
                sub="Formula: (Member Savings ÷ Total Savings) × Total Profit">
                <TableWrap>
                  <thead><tr><Th>Member</Th><Th>Saved</Th><Th>Share %</Th><Th>Profit Share</Th></tr></thead>
                  <tbody>
                    {members.filter(m=>getMT(m.id)>0).map(m=>{
                      const pct=totC>0?(getMT(m.id)/totC*100).toFixed(1):"0.0";
                      return(
                        <tr key={m.id}>
                          <Td><span style={{fontSize:12,fontWeight:700}}>{m.name}</span></Td>
                          <Td><strong style={{color:B.green}}>₦{fmt(getMT(m.id))}</strong></Td>
                          <Td><Badge text={pct+"%"} type="navy"/></Td>
                          <Td><strong style={{color:B.blue}}>₦{fmt(pShare(m.id))}</strong></Td>
                        </tr>
                      );
                    })}
                    {totP===0&&<EmptyRow cols={4} msg="No profit to distribute yet."/>}
                  </tbody>
                </TableWrap>
              </Section>
            </div>
          </div>
        )}
      </div>

      {/* ─── MODALS ─────────────────────────────────────────────────── */}

      {modal==="memberDetail"&&selMember&&(
        <Modal title="Member Profile" onClose={()=>setModal(null)} width={460}>
          <div style={{display:"flex",alignItems:"center",gap:14,padding:"1rem",
            background:B.bg,borderRadius:10,marginBottom:"1.25rem"}}>
            <Avatar name={selMember.name} role={selMember.role} size={56}/>
            <div>
              <p style={{margin:0,fontWeight:900,fontSize:16,color:B.navy}}>{selMember.name}</p>
              <div style={{display:"flex",gap:6,marginTop:5,flexWrap:"wrap"}}>
                <Badge text={selMember.role} type={selMember.isAdmin?"gold":"navy"}/>
                <Badge text={selMember.id} type="gray"/>
                {selMember.isAdmin&&<Badge text="ADMIN" type="blue"/>}
                <Badge text={selMember.status} type="teal"/>
              </div>
              <p style={{margin:"4px 0 0",fontSize:12,color:B.textSub}}>{selMember.phone} · {selMember.joined}</p>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:"1.25rem"}}>
            {[{l:"Total Saved",v:`₦${fmt(getMT(selMember.id))}`,c:B.green},{l:"Active Loan",v:`₦${fmt(getOut(selMember.id))}`,c:"#C0392B"},{l:"Profit Share",v:`₦${fmt(pShare(selMember.id))}`,c:B.blue}].map(x=>(
              <div key={x.l} style={{background:B.bg,borderRadius:9,padding:"10px",textAlign:"center",border:`1px solid ${B.border}`}}>
                <p style={{margin:0,fontSize:10,color:B.textSub,fontWeight:700}}>{x.l}</p>
                <p style={{margin:"4px 0 0",fontWeight:800,color:x.c}}>{x.v}</p>
              </div>
            ))}
          </div>
          <p style={{fontWeight:800,color:B.navy,fontSize:13,margin:"0 0 8px",borderLeft:`3px solid ${B.gold}`,paddingLeft:8}}>Contributions</p>
          <div style={{maxHeight:160,overflowY:"auto",borderRadius:9,border:`1px solid ${B.border}`}}>
            <TableWrap>
              <thead><tr><Th>Month</Th><Th>Year</Th><Th>Amount</Th></tr></thead>
              <tbody>
                {getMC(selMember.id).length===0?<EmptyRow cols={3} msg="None"/>
                  :getMC(selMember.id).map(c=>(
                    <tr key={c.id}><Td>{c.month}</Td><Td>{c.year}</Td>
                      <Td><strong style={{color:B.green}}>₦{fmt(c.amount)}</strong></Td></tr>
                  ))
                }
              </tbody>
            </TableWrap>
          </div>
        </Modal>
      )}

      {modal==="contrib"&&(
        <Modal title="📥 Record Contribution" onClose={()=>setModal(null)}>
          <Field label="Member">
            <select style={iStyle} value={cf.memberId} onChange={e=>setCf({...cf,memberId:e.target.value})}>
              <option value="">Select member…</option>
              {members.map(m=><option key={m.id} value={m.id}>{m.name} ({m.id})</option>)}
            </select>
          </Field>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <Field label="Month">
              <select style={iStyle} value={cf.month} onChange={e=>setCf({...cf,month:e.target.value})}>
                <option value="">Month…</option>
                {MONTHS.map(m=><option key={m}>{m}</option>)}
              </select>
            </Field>
            <Field label="Year">
              <input style={iStyle} type="number" value={cf.year} onChange={e=>setCf({...cf,year:e.target.value})}/>
            </Field>
          </div>
          <Field label="Amount (₦) — Minimum ₦2,000">
            <input style={iStyle} type="number" placeholder="2000" value={cf.amount} onChange={e=>setCf({...cf,amount:e.target.value})}/>
          </Field>
          <MBtns onCancel={()=>setModal(null)} onSave={addContrib} saveLabel="Save Contribution"/>
        </Modal>
      )}

      {modal==="editContrib"&&editC&&(
        <Modal title="✏️ Edit Contribution" onClose={()=>setModal(null)}>
          <div style={{background:B.bg,borderRadius:9,padding:"10px 13px",marginBottom:13}}>
            <p style={{margin:0,fontSize:13,fontWeight:700,color:B.navy}}>{members.find(m=>m.id===editC.memberId)?.name}</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <Field label="Month">
              <select style={iStyle} value={editC.month} onChange={e=>setEditC({...editC,month:e.target.value})}>
                {MONTHS.map(m=><option key={m}>{m}</option>)}
              </select>
            </Field>
            <Field label="Year">
              <input style={iStyle} type="number" value={editC.year} onChange={e=>setEditC({...editC,year:e.target.value})}/>
            </Field>
          </div>
          <Field label="Amount (₦)">
            <input style={iStyle} type="number" value={editC.amount} onChange={e=>setEditC({...editC,amount:e.target.value})}/>
          </Field>
          <MBtns onCancel={()=>setModal(null)} onSave={updContrib} saveLabel="Update"/>
        </Modal>
      )}

      {modal==="loan"&&(
        <Modal title="🏦 Approve New Loan" onClose={()=>setModal(null)}>
          <div style={{background:"#FFF3E0",borderRadius:9,padding:"10px 13px",marginBottom:13,
            border:"1px solid #FFE0B2",fontSize:12,color:"#E65100"}}>
            Available to lend: <strong style={{color:B.green}}>₦{fmt(Math.max(0,totL-totOut))}</strong>&nbsp;·&nbsp;5% admin charge applies
          </div>
          <Field label="Member">
            <select style={iStyle} value={lf.memberId} onChange={e=>setLf({...lf,memberId:e.target.value})}>
              <option value="">Select eligible member…</option>
              {members.filter(m=>getOut(m.id)===0).map(m=><option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </Field>
          <Field label="Loan Amount (₦)">
            <input style={iStyle} type="number" placeholder="50000" value={lf.amount} onChange={e=>setLf({...lf,amount:e.target.value})}/>
          </Field>
          <Field label="Repayment Months (max 10)">
            <input style={iStyle} type="number" min={1} max={10} value={lf.months} onChange={e=>setLf({...lf,months:Math.min(10,Number(e.target.value))})}/>
          </Field>
          {lf.amount>0&&(
            <div style={{background:"#E8F5E9",borderRadius:9,padding:"12px",fontSize:12,marginBottom:4,
              border:"1px solid #C8E6C9"}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,textAlign:"center"}}>
                {[["5% Charge",`₦${fmt(lf.amount*.05)}`,"#7A5800"],["Receives",`₦${fmt(lf.amount-lf.amount*.05)}`,B.green],["Repays",`₦${fmt(lf.amount)}`,B.navy]].map(([l,v,c])=>(
                  <div key={l} style={{background:"#fff",borderRadius:7,padding:"8px"}}>
                    <p style={{margin:0,fontSize:10,color:B.textSub}}>{l}</p>
                    <p style={{margin:"3px 0 0",fontWeight:800,color:c}}>{v}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          <MBtns onCancel={()=>setModal(null)} onSave={approveLoan} saveLabel="Approve Loan"/>
        </Modal>
      )}

      {modal==="loanPay"&&loanPayT&&(
        <Modal title="💳 Record Loan Payment" onClose={()=>setModal(null)}>
          <div style={{background:B.bg,borderRadius:9,padding:"12px",marginBottom:13,border:`1px solid ${B.border}`}}>
            <p style={{margin:0,fontSize:13}}>Borrower: <strong style={{color:B.navy}}>{members.find(m=>m.id===loanPayT.memberId)?.name}</strong></p>
            <p style={{margin:"5px 0 0",fontSize:13}}>Outstanding: <strong style={{color:"#C0392B",fontSize:16}}>₦{fmt(loanPayT.balance)}</strong></p>
          </div>
          <Field label="Payment Amount (₦)">
            <input style={iStyle} type="number" value={payAmt} onChange={e=>setPayAmt(e.target.value)} placeholder={fmt(loanPayT.balance)}/>
          </Field>
          <MBtns onCancel={()=>setModal(null)} onSave={recPayment} saveLabel="Save Payment"/>
        </Modal>
      )}

      {modal==="changePw"&&(
        <Modal title="🔑 Change Password" onClose={()=>setModal(null)}>
          <div style={{background:B.bg,borderRadius:9,padding:"10px 13px",marginBottom:13,
            border:`1px solid ${B.border}`,fontSize:12,color:B.textMid}}>
            Changing password for: <strong style={{color:B.navy}}>{user.name}</strong> ({user.id})
          </div>
          {[
            {label:"Current Password",   key:"old", sk:"s0"},
            {label:"New Password",       key:"p1",  sk:"s1"},
            {label:"Confirm New Password",key:"p2", sk:"s2"},
          ].map(f=>(
            <Field key={f.key} label={f.label}>
              <div style={{position:"relative"}}>
                <input style={iStyle} type={pwF[f.sk]?"text":"password"}
                  value={pwF[f.key]} onChange={e=>setPwF({...pwF,[f.key]:e.target.value})}/>
                <button onClick={()=>setPwF({...pwF,[f.sk]:!pwF[f.sk]})}
                  style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",
                    background:"none",border:"none",cursor:"pointer",fontSize:16,color:B.textSub}}>
                  {pwF[f.sk]?"🙈":"👁"}
                </button>
              </div>
            </Field>
          ))}
          <MBtns onCancel={()=>setModal(null)} onSave={changePw} saveLabel="Change Password"/>
        </Modal>
      )}
    </div>
  );
}

// ─── SECTION WRAPPER ─────────────────────────────────────────────────────────
function Section({ title, sub, right, children }) {
  return (
    <div style={{ background:"#fff", borderRadius:14, border:`1.5px solid ${B.border}`, overflow:"hidden" }}>
      <div style={{ padding:"12px 16px", background:B.bg, borderBottom:`1.5px solid ${B.border}`,
        display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <p style={{ margin:0, fontWeight:800, color:B.navy, fontSize:13,
            borderLeft:`3px solid ${B.gold}`, paddingLeft:8 }}>{title}</p>
          {sub&&<p style={{ margin:"2px 0 0 11px", fontSize:11, color:B.textSub }}>{sub}</p>}
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}
function TableWrap({ children }) {
  return <div style={{ overflowX:"auto" }}><table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>{children}</table></div>;
}
function EmptyRow({ cols, msg }) {
  return <tr><td colSpan={cols} style={{ textAlign:"center", padding:"2rem", color:B.textSub, fontSize:13 }}>{msg}</td></tr>;
}
function PrimaryBtn({ onClick, children }) {
  return (
    <button onClick={onClick} style={{ background:`linear-gradient(135deg,${B.navy},${B.blue})`,
      color:"#fff", border:"none", borderRadius:9, padding:"8px 18px",
      fontSize:13, fontWeight:700, cursor:"pointer", boxShadow:`0 3px 10px ${B.navy}44`,
      whiteSpace:"nowrap" }}>
      {children}
    </button>
  );
}