import { useState } from 'react'

const BANCO = [
  { q: "¿Superávit para masa?", opciones: [ {t:"Comer hasta reventar", r:"REVENTAR = GRASA", ok:false}, {t:"+300 a +500 kcal", r:"BIEN +300 A +500", ok:true}, {t:"Comer lo mismo", r:"ASI NO CRECES", ok:false} ]},
  { q: "¿Proteína en volumen?", opciones: [ {t:"1g x kg", r:"1G ES POCO", ok:false}, {t:"1.6 a 2.4g x kg", r:"EXACTO", ok:true}, {t:"4g x kg", r:"TE PASASTE", ok:false} ]},
  { q: "¿Carbos en volumen?", opciones: [ {t:"0g", r:"SIN CARBOS NO", ok:false}, {t:"4 a 6g x kg", r:"BIEN NAFTA", ok:true}, {t:"50g", r:"MUY POCO", ok:false} ]},
  { q: "¿Grasas en volumen?", opciones: [ {t:"0g", r:"SIN HORMONAS", ok:false}, {t:"0.8 a 1.2g x kg", r:"BIEN TESTO", ok:true}, {t:"3g x kg", r:"SOS MANTECA", ok:false} ]},
  { q: "¿Dieta flexible?", opciones: [ {t:"No sirve", r:"SI SIRVE", ok:false}, {t:"Si si cumplis macros", r:"EXACTO", ok:true}, {t:"Solo cheat", r:"NO", ok:false} ]},
  { q: "¿Keto en volumen?", opciones: [ {t:"La mejor", r:"SUFRIS AL PEDO", ok:false}, {t:"Pesima sin fuerza", r:"BIEN", ok:true}, {t:"Solo avanzados", r:"NI ARNOLD", ok:false} ]},
  { q: "¿Mediterránea?", opciones: [ {t:"No sirve", r:"ES ORO", ok:false}, {t:"Excelente base", r:"BIEN", ok:true}, {t:"Solo viejos", r:"NO", ok:false} ]},
  { q: "¿Plant based músculo?", opciones: [ {t:"Imposible", r:"SE PUEDE", ok:false}, {t:"Se puede cuidando prote", r:"BIEN", ok:true}, {t:"Solo lechuga", r:"CONEJO", ok:false} ]},
  { q: "¿Cuántas comidas?", opciones: [ {t:"1 gigante", r:"SERPIENTE", ok:false}, {t:"3 a 5", r:"EXACTO", ok:true}, {t:"8", r:"VIVIS PARA COMER", ok:false} ]},
  { q: "¿Prote antes dormir?", opciones: [ {t:"No sirve", r:"DE NOCHE CRECES", ok:false}, {t:"Si lenta", r:"BIEN", ok:true}, {t:"Engorda", r:"MITO", ok:false} ]},
  { q: "¿Creatina?", opciones: [ {t:"No sirve", r:"LO MAS ESTUDIADO", ok:false}, {t:"5g todos dias", r:"BIEN", ok:true}, {t:"Solo entreno", r:"TODOS LOS DIAS", ok:false} ]},
  { q: "¿Whey?", opciones: [ {t:"Obligatoria", r:"ES COMIDA", ok:false}, {t:"Opcional si no llegas", r:"BIEN", ok:true}, {t:"Quimica", r:"ES LECHE", ok:false} ]},
  { q: "¿Déficit definir?", opciones: [ {t:"-1000", r:"PERDES MUSCULO", ok:false}, {t:"-300 a -500", r:"EXACTO", ok:true}, {t:"Aire", r:"PLANTA", ok:false} ]},
  { q: "¿Prote definición?", opciones: [ {t:"1g", r:"NECESITAS MAS", ok:false}, {t:"2 a 2.4g", r:"BIEN", ok:true}, {t:"0.5g", r:"DESAPARECES", ok:false} ]},
  { q: "¿Cardio definición?", opciones: [ {t:"Horas", r:"HERRAMIENTA NO CASTIGO", ok:false}, {t:"Herramienta", r:"BIEN", ok:true}, {t:"No sirve", r:"SIRVE PERO NO MAGICO", ok:false} ]},
  { q: "¿Ayuno?", opciones: [ {t:"Quema solo", r:"DEFICIT MANDA", ok:false}, {t:"Sirve si comes menos", r:"BIEN", ok:true}, {t:"Acelera x10", r:"TURBO", ok:false} ]},
  { q: "¿Keto moderna?", opciones: [ {t:"Magica", r:"NO MAGIA", ok:false}, {t:"Sirve adherencia", r:"BIEN", ok:true}, {t:"Te mata", r:"NO MATA", ok:false} ]},
  { q: "¿Alta en carbos?", opciones: [ {t:"Engorda", r:"ENGORDAN KCAL", ok:false}, {t:"Ideal rendimiento", r:"EXACTO", ok:true}, {t:"Solo gordos", r:"NO", ok:false} ]},
  { q: "¿Carb cycling?", opciones: [ {t:"No sirve", r:"SIRVE", ok:false}, {t:"Util adherencia", r:"BIEN", ok:true}, {t:"Magico", r:"NO MAGICO", ok:false} ]},
  { q: "¿Refeed?", opciones: [ {t:"Trampa", r:"ESTRATEGIA", ok:false}, {t:"1-2 dias altos carbos", r:"BIEN", ok:true}, {t:"Todos los dias", r:"NO HAY DEFICIT", ok:false} ]},
];
while (BANCO.length < 200) {
  const b = BANCO[BANCO.length % 20];
  BANCO.push({ q: b.q.replace("?","") + " " + (BANCO.length+1) + "?", opciones: b.opciones });
}
function hablar(t, s){ if(!('speechSynthesis' in window)) return; window.speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang='es-AR'; u.rate=0.92; u.onstart=()=>s(true); u.onend=()=>s(false); window.speechSynthesis.speak(u); }
export default function App(){
  const [ini,setIni]=useState(true); const [pos,setPos]=useState(0); const [show,setShow]=useState(false); const [hab,setHab]=useState(false); const [resp,setResp]=useState(null); const [score,setScore]=useState(0); const [fin,setFin]=useState(false);
  const p=BANCO[pos]; const sel=resp!==null?p.opciones[resp]:null;
  const sig=()=>{ if(pos+1>=200){setFin(true);return;} setResp(null); setShow(false); setHab(false); setPos(pos+1); };
  if(ini) return <div style={{minHeight:'100vh',background:'#fff7ed',display:'flex',alignItems:'center',justifyContent:'center',padding:16}}><div style={{background:'white',padding:24,borderRadius:28,border:'3px solid #fecdd3',textAlign:'center',maxWidth:420,width:'100%'}}><h1>APRENDIENDO NUTRICIÓN</h1><p>200 preguntas masa y dietas</p><button onClick={()=>setIni(false)} style={{width:'100%',padding:14,borderRadius:16,border:'none',background:'#111827',color:'white',fontWeight:800}}>EMPEZAR</button></div></div>;
  if(fin) return <div style={{minHeight:'100vh',background:'#fff7ed',display:'flex',alignItems:'center',justifyContent:'center',padding:16}}><div style={{background:'white',padding:24,borderRadius:28,textAlign:'center'}}><h1>TERMINASTE {score}/200</h1><button onClick={()=>{setPos(0);setScore(0);setFin(false);setIni(true)}} style={{width:'100%',padding:14,borderRadius:16,border:'none',background:'#f43f5e',color:'white',fontWeight:800}}>JUGAR DE NUEVO</button></div></div>;
  return <div style={{minHeight:'100vh',background:'#fff7ed',padding:16,display:'flex',justifyContent:'center'}}><div style={{maxWidth:460,width:'100%'}}><div style={{textAlign:'center'}}>{pos+1}/200 - {score}</div><div style={{background:'white',padding:22,borderRadius:28,marginTop:12,border:'3px solid #fecdd3'}}><p style={{fontWeight:700}}>{p.q}</p>{p.opciones.map((op,i)=>{const txt=op.t&&op.t.trim()?op.t:`Opcion ${i+1}`;return <button key={i} disabled={show} onClick={()=>{setResp(i);setShow(true);if(op.ok)setScore(s=>s+1);hablar(op.r,setHab)}} style={{display:'block',width:'100%',padding:14,margin:'10px 0',borderRadius:16,border:'2.5px solid #fecdd3',background:show&&i===resp?(op.ok?'#dcfce7':'#fee2e2'):'white'}}>{txt}</button>})}</div>{show&&sel&&<div style={{marginTop:18,background:'white',border:`4px solid ${sel.ok?'#86efac':'#fca5a5'}`,padding:18,borderRadius:28,display:'flex',gap:14}}><div style={{fontSize:48}}>{sel.ok?'🍅':'🥦'}</div><div style={{flex:1}}><p style={{fontWeight:800}}>{sel.r}</p><button onClick={sig} style={{width:'100%',padding:14,borderRadius:16,border:'none',background:'#f43f5e',color:'white',fontWeight:800,marginTop:12}}>SIGUIENTE</button></div></div>}</div></div>;
}
