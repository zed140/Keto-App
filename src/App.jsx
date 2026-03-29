import { useState, useEffect, useRef } from "react";

const C = {
  bg:"#080810",surface:"#0f0f1a",card:"#13131f",cardHover:"#181828",
  border:"#1e1e32",accent:"#6c63ff",accentLo:"#6c63ff18",accentMid:"#6c63ff40",
  emerald:"#10d9a0",emeraldLo:"#10d9a018",amber:"#f0a500",amberLo:"#f0a50018",
  rose:"#f0506e",roseLo:"#f0506e18",text:"#eeeef8",sub:"#9898b8",muted:"#44445a",
};

const FOODS = [
  {name:"Eggs × 2 (scrambled)",cat:"Protein",carbs:1,protein:12,fat:10,kcal:143},
  {name:"Bacon strips × 3",cat:"Protein",carbs:0,protein:9,fat:13,kcal:161},
  {name:"Grilled Salmon 150g",cat:"Protein",carbs:0,protein:34,fat:13,kcal:261},
  {name:"Ribeye Steak 200g",cat:"Protein",carbs:0,protein:46,fat:34,kcal:498},
  {name:"Chicken Thigh 150g",cat:"Protein",carbs:0,protein:29,fat:14,kcal:246},
  {name:"Chicken Breast 150g",cat:"Protein",carbs:0,protein:46,fat:5,kcal:231},
  {name:"Ground Beef 150g",cat:"Protein",carbs:0,protein:32,fat:18,kcal:297},
  {name:"Pork Belly 100g",cat:"Protein",carbs:0,protein:9,fat:53,kcal:518},
  {name:"Tuna Can 120g",cat:"Protein",carbs:0,protein:28,fat:1,kcal:120},
  {name:"Sardines 100g",cat:"Protein",carbs:0,protein:25,fat:11,kcal:208},
  {name:"Shrimp 150g grilled",cat:"Protein",carbs:1,protein:29,fat:2,kcal:138},
  {name:"Turkey Breast 150g",cat:"Protein",carbs:0,protein:43,fat:3,kcal:201},
  {name:"Lamb Chops 150g",cat:"Protein",carbs:0,protein:35,fat:22,kcal:342},
  {name:"Pepperoni 30g",cat:"Protein",carbs:1,protein:5,fat:12,kcal:138},
  {name:"Sausage links × 2",cat:"Protein",carbs:1,protein:8,fat:16,kcal:180},
  {name:"Deli Ham 60g",cat:"Protein",carbs:1,protein:10,fat:3,kcal:69},
  {name:"Avocado half",cat:"Fats",carbs:2,protein:1,fat:11,kcal:120},
  {name:"Butter 1 tbsp",cat:"Fats",carbs:0,protein:0,fat:11,kcal:100},
  {name:"Olive Oil 1 tbsp",cat:"Fats",carbs:0,protein:0,fat:14,kcal:119},
  {name:"MCT Oil 1 tbsp",cat:"Fats",carbs:0,protein:0,fat:14,kcal:120},
  {name:"Coconut Oil 1 tbsp",cat:"Fats",carbs:0,protein:0,fat:14,kcal:121},
  {name:"Cheddar 40g",cat:"Dairy",carbs:0,protein:10,fat:13,kcal:161},
  {name:"Cream Cheese 30g",cat:"Dairy",carbs:1,protein:2,fat:10,kcal:101},
  {name:"Heavy Cream 2 tbsp",cat:"Dairy",carbs:1,protein:0,fat:10,kcal:100},
  {name:"Mozzarella 40g",cat:"Dairy",carbs:1,protein:8,fat:8,kcal:113},
  {name:"Parmesan 20g",cat:"Dairy",carbs:1,protein:8,fat:6,kcal:88},
  {name:"Sour Cream 2 tbsp",cat:"Dairy",carbs:1,protein:1,fat:5,kcal:52},
  {name:"Greek Yogurt 100g",cat:"Dairy",carbs:4,protein:10,fat:5,kcal:100},
  {name:"Almonds 30g",cat:"Nuts",carbs:3,protein:6,fat:14,kcal:174},
  {name:"Walnuts 30g",cat:"Nuts",carbs:2,protein:4,fat:18,kcal:196},
  {name:"Macadamia Nuts 30g",cat:"Nuts",carbs:1,protein:2,fat:21,kcal:203},
  {name:"Pecans 30g",cat:"Nuts",carbs:1,protein:3,fat:20,kcal:196},
  {name:"Chia Seeds 2 tbsp",cat:"Nuts",carbs:2,protein:3,fat:6,kcal:70},
  {name:"Pumpkin Seeds 30g",cat:"Nuts",carbs:2,protein:9,fat:13,kcal:163},
  {name:"Spinach Salad 2 cups",cat:"Veggies",carbs:2,protein:2,fat:0,kcal:20},
  {name:"Broccoli 1 cup",cat:"Veggies",carbs:4,protein:3,fat:0,kcal:31},
  {name:"Cauliflower 1 cup",cat:"Veggies",carbs:3,protein:2,fat:0,kcal:25},
  {name:"Zucchini 1 cup",cat:"Veggies",carbs:3,protein:1,fat:0,kcal:19},
  {name:"Kale 1 cup",cat:"Veggies",carbs:4,protein:2,fat:0,kcal:33},
  {name:"Asparagus 6 spears",cat:"Veggies",carbs:2,protein:2,fat:0,kcal:20},
  {name:"Bell Pepper half",cat:"Veggies",carbs:3,protein:1,fat:0,kcal:19},
  {name:"Cucumber half",cat:"Veggies",carbs:2,protein:0,fat:0,kcal:8},
  {name:"Celery 2 stalks",cat:"Veggies",carbs:2,protein:0,fat:0,kcal:12},
  {name:"Mushrooms 1 cup",cat:"Veggies",carbs:2,protein:2,fat:0,kcal:15},
  {name:"Pork Rinds 30g",cat:"Snacks",carbs:0,protein:9,fat:5,kcal:80},
  {name:"Dark Chocolate 85% 20g",cat:"Snacks",carbs:4,protein:2,fat:7,kcal:110},
  {name:"Olives 10 medium",cat:"Snacks",carbs:1,protein:0,fat:4,kcal:41},
  {name:"Bulletproof Coffee",cat:"Drinks",carbs:0,protein:0,fat:14,kcal:130},
  {name:"Bone Broth 1 cup",cat:"Drinks",carbs:0,protein:6,fat:1,kcal:35},
  {name:"Keto Protein Shake",cat:"Drinks",carbs:2,protein:25,fat:5,kcal:153},
];

const CATEGORIES = ["All","Protein","Fats","Dairy","Veggies","Nuts","Snacks","Drinks"];

function calcGoals({weightKg,heightCm,age,sex,activity}) {
  const bmr = sex==="male"
    ? 10*weightKg + 6.25*heightCm - 5*age + 5
    : 10*weightKg + 6.25*heightCm - 5*age - 161;
  const actMap={sedentary:1.2,light:1.375,moderate:1.55,active:1.725,veryActive:1.9};
  const tdee = bmr*(actMap[activity]||1.375);
  const cals = Math.round(tdee*0.9);
  return {
    cals,
    proteinG: Math.round((cals*0.25)/4),
    fatG:     Math.round((cals*0.70)/9),
    carbG:    25,
  };
}

const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const lerp=(a,b,t)=>a+(b-a)*t;

function useLiveClock() {
  const fmt=()=>new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});
  const [t,setT]=useState(fmt);
  useEffect(()=>{const id=setInterval(()=>setT(fmt()),10000);return()=>clearInterval(id);},[]);
  return t;
}

function useAnimNum(target,dur=800) {
  const [val,setVal]=useState(0);
  const raf=useRef(null);
  useEffect(()=>{
    const start=performance.now(),from=val;
    const tick=(now)=>{
      const t=clamp((now-start)/dur,0,1),e=1-Math.pow(1-t,3);
      setVal(Math.round(lerp(from,target,e)));
      if(t<1)raf.current=requestAnimationFrame(tick);
    };
    raf.current=requestAnimationFrame(tick);
    return()=>cancelAnimationFrame(raf.current);
  },[target]);
  return val;
}

function KetoRing({score}) {
  const a=useAnimNum(score,1200),R=72,stroke=12,circ=2*Math.PI*R;
  const off=circ*(1-a/100);
  const color=a>=75?C.emerald:a>=45?C.amber:C.rose;
  return (
    <div style={{position:"relative",width:180,height:180}}>
      <div style={{position:"absolute",inset:-6,borderRadius:"50%",boxShadow:`0 0 40px ${color}28,0 0 80px ${color}10`,transition:"box-shadow 1s ease"}}/>
      <svg width={180} height={180} style={{transform:"rotate(-90deg)"}}>
        <defs><linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="1"/>
          <stop offset="100%" stopColor={color} stopOpacity="0.4"/>
        </linearGradient></defs>
        <circle cx={90} cy={90} r={R} fill="none" stroke={C.border} strokeWidth={stroke}/>
        <circle cx={90} cy={90} r={R} fill="none" stroke="url(#rg)" strokeWidth={stroke}
          strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round"
          style={{transition:"stroke-dashoffset 1.2s cubic-bezier(0.23,1,0.32,1),stroke 0.6s ease"}}/>
      </svg>
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
        <span style={{fontSize:42,fontWeight:900,color,fontFamily:"'Syne',sans-serif",lineHeight:1,textShadow:`0 0 20px ${color}80`}}>{a}</span>
        <span style={{fontSize:9,color:C.sub,letterSpacing:3,textTransform:"uppercase",marginTop:4}}>KetoScore</span>
      </div>
    </div>
  );
}

function MacroArc({label,current,goal,color}) {
  const pct=clamp(current/goal,0,1),a=useAnimNum(Math.round(pct*100));
  const st=pct>0.95?"At limit":pct>0.75?"On track":"Low";
  const sc=pct>0.95?C.amber:pct>0.75?C.emerald:C.sub;
  return (
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:18,padding:"18px 20px",transition:"border-color 0.2s,background 0.2s"}}
      onMouseEnter={e=>{e.currentTarget.style.borderColor=color+"60";e.currentTarget.style.background=C.cardHover;}}
      onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.background=C.card;}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
        <span style={{fontSize:11,fontWeight:700,color:C.sub,letterSpacing:2,textTransform:"uppercase"}}>{label}</span>
        <span style={{fontSize:11,color:sc,fontWeight:600}}>{st}</span>
      </div>
      <div style={{display:"flex",alignItems:"baseline",gap:4,marginBottom:14}}>
        <span style={{fontSize:32,fontWeight:900,color,fontFamily:"'Syne',sans-serif",lineHeight:1}}>{current}</span>
        <span style={{fontSize:14,color:C.muted}}>/ {goal}g</span>
      </div>
      <div style={{height:6,background:C.border,borderRadius:99,overflow:"hidden",marginBottom:8}}>
        <div style={{width:`${a}%`,height:"100%",borderRadius:99,background:`linear-gradient(90deg,${color}80,${color})`,boxShadow:`0 0 10px ${color}60`,transition:"width 1s cubic-bezier(0.23,1,0.32,1)"}}/>
      </div>
      <div style={{display:"flex",justifyContent:"space-between"}}>
        {[0,25,50,75,100].map(p=><span key={p} style={{fontSize:8,color:a>=p?color+"80":C.muted}}>{p}%</span>)}
      </div>
    </div>
  );
}

function MealRow({meal,onRemove}) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderRadius:12,background:C.surface,border:`1px solid ${C.border}`,marginBottom:8,transition:"border-color 0.2s"}}
      onMouseEnter={e=>e.currentTarget.style.borderColor=C.accent+"40"}
      onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
      <div style={{flex:1}}>
        <p style={{fontSize:13,fontWeight:600,color:C.text,marginBottom:2}}>{meal.name}</p>
        <p style={{fontSize:11,color:C.sub}}>{meal.kcal} kcal · {meal.cat}</p>
      </div>
      <div style={{display:"flex",gap:10,alignItems:"center"}}>
        {[{v:meal.carbs,c:C.rose,l:"C"},{v:meal.protein,c:C.accent,l:"P"},{v:meal.fat,c:C.amber,l:"F"}].map(({v,c,l})=>(
          <div key={l} style={{textAlign:"center",minWidth:28}}>
            <div style={{fontSize:12,fontWeight:800,color:c,fontFamily:"'Syne',sans-serif"}}>{v}</div>
            <div style={{fontSize:8,color:C.muted,letterSpacing:1}}>{l}</div>
          </div>
        ))}
        <button onClick={()=>onRemove(meal.id)} style={{background:C.roseLo,border:`1px solid ${C.rose}30`,borderRadius:8,color:C.rose,fontSize:13,width:26,height:26,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
      </div>
    </div>
  );
}

function AddFoodPanel({onAdd,onClose}) {
  const [search,setSearch]=useState("");
  const [cat,setCat]=useState("All");
  const [tab,setTab]=useState("browse");
  const [custom,setCustom]=useState({name:"",carbs:"",protein:"",fat:"",kcal:""});

  const filtered=FOODS.filter(f=>(cat==="All"||f.cat===cat)&&f.name.toLowerCase().includes(search.toLowerCase()));

  const submitCustom=()=>{
    if(!custom.name||!custom.carbs)return;
    const c=parseInt(custom.carbs)||0,p=parseInt(custom.protein)||0,fa=parseInt(custom.fat)||0;
    const k=parseInt(custom.kcal)||Math.round(c*4+p*4+fa*9);
    onAdd({name:custom.name,cat:"Custom",carbs:c,protein:p,fat:fa,kcal:k});
    onClose();
  };

  return (
    <div style={{position:"fixed",inset:0,background:"#00000085",zIndex:100,display:"flex",alignItems:"flex-end",justifyContent:"center"}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:420,background:C.surface,border:`1px solid ${C.border}`,borderRadius:"24px 24px 0 0",padding:"20px 20px 36px",maxHeight:"82vh",display:"flex",flexDirection:"column"}}>

        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <h3 style={{fontSize:16,fontWeight:800,color:C.text,fontFamily:"'Syne',sans-serif"}}>Add Food</h3>
          <button onClick={onClose} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,color:C.sub,width:28,height:28,cursor:"pointer",fontSize:14}}>×</button>
        </div>

        <div style={{display:"flex",gap:6,marginBottom:14,background:C.card,borderRadius:12,padding:4}}>
          {["browse","custom"].map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{flex:1,padding:"8px",borderRadius:9,border:"none",cursor:"pointer",fontFamily:"inherit",fontWeight:700,fontSize:12,transition:"all 0.15s",background:tab===t?C.accent:"transparent",color:tab===t?"#fff":C.sub}}>
              {t==="browse"?"🔍 Browse Foods":"✏️ Custom Entry"}
            </button>
          ))}
        </div>

        {tab==="browse"&&(
          <>
            <input autoFocus value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search 50 keto foods..."
              style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:"11px 14px",color:C.text,fontSize:14,outline:"none",fontFamily:"inherit",marginBottom:10,width:"100%",boxSizing:"border-box"}}/>
            <div style={{display:"flex",gap:6,marginBottom:12,overflowX:"auto",paddingBottom:4}}>
              {CATEGORIES.map(c=>(
                <button key={c} onClick={()=>setCat(c)} style={{whiteSpace:"nowrap",padding:"5px 12px",borderRadius:99,border:"none",cursor:"pointer",fontFamily:"inherit",fontSize:11,fontWeight:700,transition:"all 0.15s",background:cat===c?C.accent:C.card,color:cat===c?"#fff":C.sub,flexShrink:0}}>{c}</button>
              ))}
            </div>
            <div style={{overflowY:"auto",flex:1}}>
              {filtered.length===0&&<p style={{textAlign:"center",color:C.muted,padding:"20px 0",fontSize:13}}>No foods found. Try Custom Entry.</p>}
              {filtered.map((f,i)=>(
                <div key={i} onClick={()=>{onAdd(f);onClose();}} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 14px",borderRadius:12,cursor:"pointer",marginBottom:4,border:`1px solid transparent`,transition:"all 0.15s"}}
                  onMouseEnter={e=>{e.currentTarget.style.background=C.card;e.currentTarget.style.borderColor=C.accent+"40";}}
                  onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.borderColor="transparent";}}>
                  <div>
                    <p style={{fontSize:13,fontWeight:600,color:C.text}}>{f.name}</p>
                    <p style={{fontSize:11,color:C.muted}}>{f.kcal} kcal · {f.cat}</p>
                  </div>
                  <div style={{display:"flex",gap:8}}>
                    {[{v:f.carbs,c:C.rose},{v:f.protein,c:C.accent},{v:f.fat,c:C.amber}].map(({v,c},j)=>(
                      <span key={j} style={{fontSize:11,color:c,fontWeight:700,fontFamily:"'Syne',sans-serif"}}>{v}g</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab==="custom"&&(
          <div style={{overflowY:"auto",flex:1}}>
            <p style={{fontSize:12,color:C.sub,marginBottom:16,lineHeight:1.6}}>Can't find your food? Enter the macros from the nutrition label.</p>
            {[
              {key:"name",label:"Food Name",placeholder:"e.g. Homemade Keto Bread",type:"text"},
              {key:"carbs",label:"Net Carbs (g)",placeholder:"e.g. 3",type:"number"},
              {key:"protein",label:"Protein (g)",placeholder:"e.g. 8",type:"number"},
              {key:"fat",label:"Fat (g)",placeholder:"e.g. 12",type:"number"},
              {key:"kcal",label:"Calories (optional)",placeholder:"Auto-calculated if blank",type:"number"},
            ].map(field=>(
              <div key={field.key} style={{marginBottom:12}}>
                <p style={{fontSize:11,color:C.sub,letterSpacing:1,textTransform:"uppercase",marginBottom:6}}>{field.label}</p>
                <input type={field.type} value={custom[field.key]} onChange={e=>setCustom(c=>({...c,[field.key]:e.target.value}))}
                  placeholder={field.placeholder}
                  style={{width:"100%",boxSizing:"border-box",background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"11px 14px",color:C.text,fontSize:14,outline:"none",fontFamily:"inherit"}}/>
              </div>
            ))}
            <button onClick={submitCustom} style={{width:"100%",padding:"13px",borderRadius:12,border:"none",background:C.accent,color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",marginTop:4,boxShadow:`0 0 20px ${C.accent}40`}}>
              Add to Log
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const SYMPTOMS=[
  {id:"energy",label:"Energy",options:["⚡ High","😐 Mid","😴 Low"]},
  {id:"hunger",label:"Hunger",options:["🙂 None","😐 Mild","😩 Strong"]},
  {id:"fog",label:"Brain Fog",options:["✨ Clear","😐 Hazy","🌫 Foggy"]},
];

function CheckIn({checkin,setCheckin}) {
  return (
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:18,padding:"18px 20px"}}>
      <p style={{fontSize:11,fontWeight:700,color:C.sub,letterSpacing:2,textTransform:"uppercase",marginBottom:14}}>Daily Check-in</p>
      {SYMPTOMS.map(sym=>(
        <div key={sym.id} style={{marginBottom:12}}>
          <p style={{fontSize:12,color:C.sub,marginBottom:6}}>{sym.label}</p>
          <div style={{display:"flex",gap:6}}>
            {sym.options.map((opt,i)=>{
              const active=checkin[sym.id]===i;
              return <button key={i} onClick={()=>setCheckin(c=>({...c,[sym.id]:i}))} style={{flex:1,padding:"7px 4px",borderRadius:10,cursor:"pointer",fontSize:11,fontWeight:active?700:400,fontFamily:"inherit",background:active?C.accentLo:C.surface,border:`1px solid ${active?C.accent:C.border}`,color:active?C.accent:C.sub,transition:"all 0.15s"}}>{opt}</button>;
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function ScoreBreakdown({score,carbPct,proteinPct,symptomScore}) {
  const factors=[
    {label:"Net Carbs",value:Math.round((1-clamp(carbPct,0,1))*40),max:40,color:C.rose},
    {label:"Protein",value:Math.round(clamp(1-Math.abs(proteinPct-0.8),0,1)*35),max:35,color:C.accent},
    {label:"Symptoms",value:symptomScore,max:25,color:C.emerald},
  ];
  return (
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:18,padding:"18px 20px"}}>
      <p style={{fontSize:11,fontWeight:700,color:C.sub,letterSpacing:2,textTransform:"uppercase",marginBottom:14}}>Score Breakdown</p>
      {factors.map(f=>(
        <div key={f.label} style={{marginBottom:12}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
            <span style={{fontSize:12,color:C.sub}}>{f.label}</span>
            <span style={{fontSize:12,color:f.color,fontWeight:700,fontFamily:"'Syne',sans-serif"}}>{f.value}<span style={{color:C.muted,fontWeight:400}}>/{f.max}</span></span>
          </div>
          <div style={{height:4,background:C.border,borderRadius:99,overflow:"hidden"}}>
            <div style={{width:`${(f.value/f.max)*100}%`,height:"100%",borderRadius:99,background:f.color,boxShadow:`0 0 8px ${f.color}80`,transition:"width 1s cubic-bezier(0.23,1,0.32,1)"}}/>
          </div>
        </div>
      ))}
      <div style={{marginTop:14,paddingTop:14,borderTop:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:12,color:C.sub}}>Total KetoScore</span>
        <span style={{fontSize:20,fontWeight:900,color:score>=75?C.emerald:score>=45?C.amber:C.rose,fontFamily:"'Syne',sans-serif"}}>{score}</span>
      </div>
    </div>
  );
}

const HISTORY=[null,null,null,null,null,null,null];
const DAYS=["M","T","W","T","F","S","T"];

function HistoryChart({todayScore}) {
  const data=HISTORY.map((v,i)=>i===6?todayScore:v);
  const max=Math.max(...data.filter(Boolean),1);
  return (
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:18,padding:"18px 20px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <p style={{fontSize:11,fontWeight:700,color:C.sub,letterSpacing:2,textTransform:"uppercase"}}>7-Day Trend</p>
        <span style={{fontSize:11,color:C.sub,fontFamily:"monospace"}}>This week</span>
      </div>
      <div style={{display:"flex",alignItems:"flex-end",gap:6,height:60}}>
        {data.map((v,i)=>{
          const isToday=i===6,h=v?(v/max)*60:4;
          const color=v>=75?C.emerald:v>=45?C.amber:C.rose;
          return (
            <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
              <div style={{width:"100%",height:h,borderRadius:5,background:isToday?color:C.border,boxShadow:isToday?`0 0 12px ${color}60`:"none",transition:"height 1s cubic-bezier(0.23,1,0.32,1)",position:"relative"}}>
                {isToday&&v&&<div style={{position:"absolute",top:-18,left:"50%",transform:"translateX(-50%)",fontSize:10,color,fontWeight:700,fontFamily:"'Syne',sans-serif",whiteSpace:"nowrap"}}>{v}</div>}
              </div>
              <span style={{fontSize:9,color:isToday?C.text:C.muted,fontWeight:isToday?700:400}}>{DAYS[i]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── ONBOARDING ─────────────────────────────────────────────── */
function Onboarding({onSave}) {
  const today=new Date().toISOString().split("T")[0];
  const [step,setStep]=useState(0);
  const [date,setDate]=useState(today);
  const [profile,setProfile]=useState({weightKg:"",heightCm:"",age:"",sex:"female",activity:"moderate"});

  const inp={width:"100%",boxSizing:"border-box",background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"13px 16px",color:C.text,fontSize:15,outline:"none",fontFamily:"inherit",marginBottom:0,colorScheme:"dark"};
  const goals=(profile.weightKg&&profile.heightCm&&profile.age)
    ?calcGoals({...profile,weightKg:+profile.weightKg,heightCm:+profile.heightCm,age:+profile.age}):null;
  const canProceed=profile.weightKg&&profile.heightCm&&profile.age;

  return (
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:24}}>
      <div style={{width:"100%",maxWidth:360,textAlign:"center"}}>
        <div style={{marginBottom:28}}>
          <div style={{width:64,height:64,borderRadius:20,margin:"0 auto 16px",background:`linear-gradient(135deg,${C.accent},#4c45cc)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,boxShadow:`0 0 40px ${C.accent}40`}}>⬡</div>
          <h1 style={{fontSize:32,fontWeight:900,fontFamily:"'Syne',sans-serif",color:C.text,margin:0}}>Keto<span style={{color:C.accent}}>Clear</span></h1>
          <p style={{fontSize:14,color:C.sub,marginTop:6}}>Your personal keto tracker</p>
        </div>

        <div style={{display:"flex",gap:6,justifyContent:"center",marginBottom:20}}>
          {[0,1].map(s=><div key={s} style={{width:s===step?24:8,height:8,borderRadius:99,background:s<=step?C.accent:C.border,transition:"all 0.3s"}}/>)}
        </div>

        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:24,padding:"28px 24px"}}>
          {step===0&&(
            <>
              <p style={{fontSize:16,fontWeight:700,color:C.text,marginBottom:6,fontFamily:"'Syne',sans-serif"}}>When did you start keto?</p>
              <p style={{fontSize:13,color:C.sub,marginBottom:20,lineHeight:1.6}}>We'll automatically track what day you're on every time you open the app.</p>
              <input type="date" value={date} max={today} onChange={e=>setDate(e.target.value)} style={{...inp,marginBottom:12}}/>
              {date&&(
                <div style={{background:C.accentLo,border:`1px solid ${C.accentMid}`,borderRadius:12,padding:"10px 14px",marginBottom:20}}>
                  <p style={{fontSize:13,color:C.accent,fontWeight:600}}>
                    📅 Day {Math.max(1,Math.floor((new Date()-new Date(date))/86400000)+1)} of your journey!
                  </p>
                </div>
              )}
              <button onClick={()=>setStep(1)} style={{width:"100%",padding:"14px",borderRadius:14,border:"none",background:C.accent,color:"#fff",fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 0 24px ${C.accent}50`}}>Next →</button>
            </>
          )}

          {step===1&&(
            <>
              <p style={{fontSize:16,fontWeight:700,color:C.text,marginBottom:6,fontFamily:"'Syne',sans-serif"}}>Tell us about yourself</p>
              <p style={{fontSize:13,color:C.sub,marginBottom:18,lineHeight:1.6}}>We'll calculate your personalised calorie and macro targets using your body stats.</p>

              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
                <div>
                  <p style={{fontSize:11,color:C.sub,letterSpacing:1,textTransform:"uppercase",marginBottom:6}}>Weight (kg)</p>
                  <input type="number" placeholder="e.g. 75" value={profile.weightKg} onChange={e=>setProfile(p=>({...p,weightKg:e.target.value}))} style={inp}/>
                </div>
                <div>
                  <p style={{fontSize:11,color:C.sub,letterSpacing:1,textTransform:"uppercase",marginBottom:6}}>Height (cm)</p>
                  <input type="number" placeholder="e.g. 165" value={profile.heightCm} onChange={e=>setProfile(p=>({...p,heightCm:e.target.value}))} style={inp}/>
                </div>
              </div>

              <p style={{fontSize:11,color:C.sub,letterSpacing:1,textTransform:"uppercase",marginBottom:6,textAlign:"left"}}>Age</p>
              <input type="number" placeholder="e.g. 34" value={profile.age} onChange={e=>setProfile(p=>({...p,age:e.target.value}))} style={{...inp,marginBottom:10}}/>

              <p style={{fontSize:11,color:C.sub,letterSpacing:1,textTransform:"uppercase",marginBottom:6,textAlign:"left"}}>Biological Sex</p>
              <select value={profile.sex} onChange={e=>setProfile(p=>({...p,sex:e.target.value}))} style={{...inp,colorScheme:"dark",marginBottom:10}}>
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>

              <p style={{fontSize:11,color:C.sub,letterSpacing:1,textTransform:"uppercase",marginBottom:6,textAlign:"left"}}>Activity Level</p>
              <select value={profile.activity} onChange={e=>setProfile(p=>({...p,activity:e.target.value}))} style={{...inp,colorScheme:"dark",marginBottom:16}}>
                <option value="sedentary">Sedentary (desk job, little exercise)</option>
                <option value="light">Lightly Active (1–3x/week)</option>
                <option value="moderate">Moderately Active (3–5x/week)</option>
                <option value="active">Very Active (6–7x/week)</option>
                <option value="veryActive">Athlete (2x/day)</option>
              </select>

              {goals&&(
                <div style={{background:C.emeraldLo,border:`1px solid ${C.emerald}30`,borderRadius:12,padding:"12px 14px",marginBottom:18}}>
                  <p style={{fontSize:12,color:C.emerald,fontWeight:700,marginBottom:8}}>✓ Your personalised targets</p>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                    {[["Calories",goals.cals+" kcal"],["Carbs",goals.carbG+"g"],["Protein",goals.proteinG+"g"],["Fat",goals.fatG+"g"]].map(([l,v])=>(
                      <div key={l} style={{background:C.card,borderRadius:8,padding:"6px 10px"}}>
                        <p style={{fontSize:13,fontWeight:800,color:C.text,fontFamily:"'Syne',sans-serif"}}>{v}</p>
                        <p style={{fontSize:10,color:C.muted}}>{l}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={{display:"flex",gap:8}}>
                <button onClick={()=>setStep(0)} style={{flex:1,padding:"13px",borderRadius:14,border:`1px solid ${C.border}`,background:C.surface,color:C.sub,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>← Back</button>
                <button onClick={()=>onSave(date,profile)} disabled={!canProceed}
                  style={{flex:2,padding:"13px",borderRadius:14,border:"none",background:canProceed?C.accent:C.muted,color:"#fff",fontSize:14,fontWeight:700,cursor:canProceed?"pointer":"not-allowed",fontFamily:"inherit",boxShadow:canProceed?`0 0 20px ${C.accent}40`:"none"}}>
                  Start Tracking 🚀
                </button>
              </div>
            </>
          )}
        </div>
        <p style={{fontSize:11,color:C.muted,marginTop:16}}>Saved locally on your device</p>
      </div>
    </div>
  );
}

/* ─── TUTORIAL ───────────────────────────────────────────────── */
const TSTEPS=[
  {emoji:"⬡",title:"Welcome to KetoClear!",body:"This quick tour shows you how to get the most out of your tracker. It only takes 30 seconds.",cta:"Let's start →"},
  {emoji:"🎯",title:"Your KetoScore",body:"The big number at the top is your daily KetoScore (0–100). It updates live as you log meals and do your check-in. Aim for 70+ to stay in ketosis.",cta:"Got it →"},
  {emoji:"📊",title:"Track Your Macros",body:"The three bars show Net Carbs, Protein, and Fat. Keep carbs under 25g and protein close to your personal target — not over.",cta:"Got it →"},
  {emoji:"🍳",title:"Log Your Meals",body:"Tap '+ Add Food' to browse 50 keto foods by category, search for anything, or enter a custom meal with macros from a nutrition label.",cta:"Got it →"},
  {emoji:"✅",title:"Daily Check-in",body:"Scroll down to the Daily Check-in. Tap how your energy, hunger, and brain fog feel — this adds 25 points to your KetoScore!",cta:"Got it →"},
  {emoji:"📈",title:"7-Day Trend",body:"At the bottom you'll see your weekly score history. It starts blank and fills in as you use the app each day.",cta:"Got it →"},
  {emoji:"🚀",title:"You're all set!",body:"Your calorie and macro targets are personalised to your body and activity level. Start by logging your first meal!",cta:"Start tracking!"},
];

function TutorialOverlay({step,onNext,onSkip}) {
  const s=TSTEPS[step],isLast=step===TSTEPS.length-1;
  return (
    <div style={{position:"fixed",inset:0,zIndex:200,background:"#00000092",backdropFilter:"blur(4px)",display:"flex",alignItems:"flex-end",justifyContent:"center",padding:"0 16px 40px"}}>
      <div style={{width:"100%",maxWidth:420,background:C.card,border:`1px solid ${C.border}`,borderRadius:28,padding:"28px 24px 24px",boxShadow:`0 0 60px ${C.accent}20`,animation:"slideUp 0.35s cubic-bezier(0.23,1,0.32,1)"}}>
        <div style={{display:"flex",gap:5,justifyContent:"center",marginBottom:24}}>
          {TSTEPS.map((_,i)=><div key={i} style={{width:i===step?22:6,height:6,borderRadius:99,background:i===step?C.accent:i<step?C.accent+"55":C.border,transition:"all 0.3s ease"}}/>)}
        </div>
        <div style={{width:64,height:64,borderRadius:20,margin:"0 auto 16px",background:C.accentLo,border:`1px solid ${C.accentMid}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:30}}>{s.emoji}</div>
        <h3 style={{fontSize:20,fontWeight:900,color:C.text,textAlign:"center",fontFamily:"'Syne',sans-serif",marginBottom:10}}>{s.title}</h3>
        <p style={{fontSize:14,color:C.sub,textAlign:"center",lineHeight:1.7,marginBottom:24}}>{s.body}</p>
        <button onClick={onNext} style={{width:"100%",padding:"14px",borderRadius:14,border:"none",background:C.accent,color:"#fff",fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 0 24px ${C.accent}40`,marginBottom:10}}>{s.cta}</button>
        {!isLast&&<button onClick={onSkip} style={{width:"100%",padding:"10px",borderRadius:14,border:"none",background:"transparent",color:C.muted,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>Skip tutorial</button>}
      </div>
      <style>{`@keyframes slideUp{from{transform:translateY(40px);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>
    </div>
  );
}

/* ─── MAIN APP ───────────────────────────────────────────────── */
export default function App() {
  const clock=useLiveClock();
  const [meals,setMeals]=useState([]);
  const [showAdd,setShowAdd]=useState(false);
  const [checkin,setCheckin]=useState({energy:0,hunger:0,fog:0});
  const [nextId,setNextId]=useState(1);

  const [startDate,setStartDate]=useState(()=>localStorage.getItem("keto_start")||null);
  const [profile,setProfile]=useState(()=>{try{return JSON.parse(localStorage.getItem("keto_profile"))||null;}catch{return null;}});

  const dayNumber=startDate?Math.max(1,Math.floor((new Date()-new Date(startDate))/86400000)+1):1;

  const handleSaveStart=(date,prof)=>{
    localStorage.setItem("keto_start",date);
    localStorage.setItem("keto_profile",JSON.stringify(prof));
    setStartDate(date);setProfile(prof);
  };

  const [tutStep,setTutStep]=useState(()=>localStorage.getItem("keto_tutorial_done")?null:0);
  const advanceTut=()=>{
    if(tutStep>=TSTEPS.length-1){localStorage.setItem("keto_tutorial_done","1");setTutStep(null);}
    else setTutStep(t=>t+1);
  };
  const skipTut=()=>{localStorage.setItem("keto_tutorial_done","1");setTutStep(null);};

  if(!startDate||!profile)return <Onboarding onSave={handleSaveStart}/>;

  const GOALS=calcGoals({...profile,weightKg:+profile.weightKg,heightCm:+profile.heightCm,age:+profile.age});
  const totals=meals.reduce((acc,m)=>({carbs:acc.carbs+m.carbs,protein:acc.protein+m.protein,fat:acc.fat+m.fat,kcal:acc.kcal+m.kcal}),{carbs:0,protein:0,fat:0,kcal:0});
  const carbPct=totals.carbs/GOALS.carbG,proteinPct=totals.protein/GOALS.proteinG;
  const SMAX=[10,8,7];
  const symptomScore=Object.values(checkin).reduce((s,v,i)=>s+Math.round(SMAX[i]*(1-v/2)),0);
  const carbScore=Math.round(clamp(1-carbPct,0,1)*40);
  const proteinScore=Math.round(clamp(1-Math.abs(proteinPct-0.8),0,1)*35);
  const score=clamp(carbScore+proteinScore+symptomScore,0,100);
  const scoreLabel=score>=80?{text:"Deep Ketosis",color:C.emerald}:score>=60?{text:"Likely Ketosis",color:C.emerald}:score>=40?{text:"Borderline",color:C.amber}:{text:"Low Ketosis",color:C.rose};

  const addMeal=(food)=>{setMeals(m=>[...m,{...food,id:nextId}]);setNextId(n=>n+1);};
  const removeMe=(id)=>setMeals(m=>m.filter(x=>x.id!==id));

  return (
    <div style={{background:C.bg,minHeight:"100vh",fontFamily:"'DM Sans','Segoe UI',sans-serif",color:C.text}}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>
      <div style={{maxWidth:420,margin:"0 auto",padding:"0 0 48px"}}>

        {/* LIVE CLOCK */}
        <div style={{padding:"14px 22px 0",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{fontSize:12,fontWeight:600,color:C.muted}}>{clock}</span>
          <span style={{fontSize:11,color:C.muted}}>● ● ●  WiFi  🔋</span>
        </div>

        {/* HEADER */}
        <div style={{padding:"12px 22px 0",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <p style={{fontSize:11,color:C.sub,letterSpacing:3,textTransform:"uppercase",marginBottom:2}}>Day {dayNumber}</p>
            <h1 style={{fontSize:26,fontWeight:900,color:C.text,fontFamily:"'Syne',sans-serif",margin:0,letterSpacing:-0.5}}>Keto<span style={{color:C.accent}}>Clear</span></h1>
          </div>
          <div style={{background:`${C.emerald}15`,border:`1px solid ${C.emerald}30`,borderRadius:99,padding:"6px 14px",display:"flex",alignItems:"center",gap:6}}>
            <span style={{fontSize:14}}>🔥</span>
            <span style={{fontSize:12,color:C.emerald,fontWeight:700}}>Day {dayNumber}</span>
          </div>
        </div>

        {/* HERO */}
        <div style={{margin:"18px 16px 14px"}}>
          <div style={{background:`radial-gradient(ellipse at 60% 0%,${C.accent}12,${C.card} 70%)`,border:`1px solid ${C.border}`,borderRadius:24,padding:"28px 24px 24px",display:"flex",flexDirection:"column",alignItems:"center"}}>
            <KetoRing score={score}/>
            <div style={{marginTop:16,textAlign:"center"}}>
              <div style={{display:"inline-flex",alignItems:"center",gap:6,background:`${scoreLabel.color}18`,border:`1px solid ${scoreLabel.color}40`,borderRadius:99,padding:"5px 14px",marginBottom:8}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:scoreLabel.color,boxShadow:`0 0 6px ${scoreLabel.color}`}}/>
                <span style={{fontSize:12,fontWeight:700,color:scoreLabel.color}}>{scoreLabel.text}</span>
              </div>
              <p style={{fontSize:12,color:C.sub,maxWidth:260,lineHeight:1.6}}>
                {score>=70?"You're on track. Net carbs are well controlled.":score>=45?"Protein is slightly above target — watch portions.":"Net carbs may be too high. Review today's meals."}
              </p>
            </div>
            <div style={{marginTop:16,display:"flex",gap:8,width:"100%"}}>
              {[{l:"Eaten",v:totals.kcal,c:C.sub},{l:"Remaining",v:Math.max(0,GOALS.cals-totals.kcal),c:C.accent},{l:"Goal",v:GOALS.cals,c:C.muted}].map(({l,v,c})=>(
                <div key={l} style={{flex:1,background:C.surface,borderRadius:12,padding:"10px 8px",textAlign:"center"}}>
                  <p style={{fontSize:15,fontWeight:800,color:c,fontFamily:"'Syne',sans-serif"}}>{v}</p>
                  <p style={{fontSize:9,color:C.muted,letterSpacing:1,textTransform:"uppercase"}}>{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* MACROS */}
        <div style={{margin:"0 16px 14px"}}>
          <p style={{fontSize:11,fontWeight:700,color:C.sub,letterSpacing:2,textTransform:"uppercase",marginBottom:10}}>Macros</p>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            <MacroArc label="Net Carbs" current={totals.carbs} goal={GOALS.carbG} color={C.rose}/>
            <MacroArc label="Protein" current={totals.protein} goal={GOALS.proteinG} color={C.accent}/>
            <MacroArc label="Fat" current={totals.fat} goal={GOALS.fatG} color={C.amber}/>
          </div>
        </div>

        {/* SCORE BREAKDOWN */}
        <div style={{margin:"0 16px 14px"}}>
          <ScoreBreakdown score={score} carbPct={carbPct} proteinPct={proteinPct} symptomScore={symptomScore}/>
        </div>

        {/* CHECKIN */}
        <div style={{margin:"0 16px 14px"}}>
          <CheckIn checkin={checkin} setCheckin={setCheckin}/>
        </div>

        {/* MEALS */}
        <div style={{margin:"0 16px 14px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <p style={{fontSize:11,fontWeight:700,color:C.sub,letterSpacing:2,textTransform:"uppercase"}}>Meals Today</p>
            <button onClick={()=>setShowAdd(true)} style={{background:C.accentLo,border:`1px solid ${C.accentMid}`,borderRadius:99,padding:"5px 14px",color:C.accent,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>+ Add Food</button>
          </div>
          {meals.length===0&&<div style={{textAlign:"center",padding:"30px 0",color:C.muted,fontSize:13}}>No meals logged yet. Tap + Add Food.</div>}
          {meals.map(m=><MealRow key={m.id} meal={m} onRemove={removeMe}/>)}
        </div>

        {/* CHART */}
        <div style={{margin:"0 16px 14px"}}>
          <HistoryChart todayScore={score}/>
        </div>

        {/* INSIGHTS */}
        <div style={{margin:"0 16px"}}>
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:18,padding:"18px 20px"}}>
            <p style={{fontSize:11,fontWeight:700,color:C.sub,letterSpacing:2,textTransform:"uppercase",marginBottom:12}}>Today's Insight</p>
            {carbPct>0.9&&(
              <div style={{background:C.roseLo,border:`1px solid ${C.rose}30`,borderRadius:12,padding:"11px 14px",marginBottom:8}}>
                <p style={{fontSize:13,color:C.rose,fontWeight:600,marginBottom:2}}>⚠ Carb limit nearly reached</p>
                <p style={{fontSize:12,color:C.sub}}>Only {GOALS.carbG-totals.carbs}g net carbs remaining. Stick to protein + fat for your next meal.</p>
              </div>
            )}
            {proteinPct>1&&(
              <div style={{background:C.amberLo,border:`1px solid ${C.amber}30`,borderRadius:12,padding:"11px 14px",marginBottom:8}}>
                <p style={{fontSize:13,color:C.amber,fontWeight:600,marginBottom:2}}>Protein over target</p>
                <p style={{fontSize:12,color:C.sub}}>Excess protein may slow ketosis via gluconeogenesis. Balance with more fat.</p>
              </div>
            )}
            {score>=70&&carbPct<=0.8&&(
              <div style={{background:C.emeraldLo,border:`1px solid ${C.emerald}30`,borderRadius:12,padding:"11px 14px"}}>
                <p style={{fontSize:13,color:C.emerald,fontWeight:600,marginBottom:2}}>✓ Looking great</p>
                <p style={{fontSize:12,color:C.sub}}>Macros are well controlled. Stay consistent through dinner and you'll hit a strong score today.</p>
              </div>
            )}
            {meals.length===0&&(
              <div style={{background:C.accentLo,border:`1px solid ${C.accentMid}`,borderRadius:12,padding:"11px 14px"}}>
                <p style={{fontSize:13,color:C.accent,fontWeight:600,marginBottom:2}}>Start logging!</p>
                <p style={{fontSize:12,color:C.sub}}>Your personalised daily goal is {GOALS.cals} kcal. Tap + Add Food to log your first meal.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showAdd&&<AddFoodPanel onAdd={addMeal} onClose={()=>setShowAdd(false)}/>}
      {tutStep!==null&&<TutorialOverlay step={tutStep} onNext={advanceTut} onSkip={skipTut}/>}
    </div>
  );
}
