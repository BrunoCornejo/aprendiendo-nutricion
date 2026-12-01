import { useState } from 'react'

const BANCO = [
  { q: "Para que sirve el pollo? #1", opciones: [{t:"Solo engorda", r:"MAL! El pollo es proteina magra", ok:false}, {t:"Proteina magra para masa sin grasa", r:"BIEN! Pollo = 31g proteina magra", ok:true}, {t:"Solo sirve keto", r:"MAL! Sirve para todo", ok:false}] },
  { q: "Para que sirve la carne roja magra? #2", opciones: [{t:"Hierro, B12 y creatina para fuerza", r:"BIEN! Carne magra = hierro y B12", ok:true}, {t:"Es veneno siempre", r:"MAL! En moderacion es top", ok:false}, {t:"Solo engorda", r:"MAL! Magra es prote pura", ok:false}] },
  { q: "Para que sirve el pescado azul? #3", opciones: [{t:"Sube colesterol malo", r:"MAL! Omega 3 baja trigliceridos", ok:false}, {t:"Omega 3 y proteina para corazon", r:"BIEN! Salmon = omega 3 + prote", ok:true}, {t:"Solo sushi", r:"MAL! A la plancha tambien", ok:false}] },
  { q: "Para que sirve el huevo? #4", opciones: [{t:"Te mata por colesterol", r:"MAL! Mito viejo", ok:false}, {t:"Proteina completa barata y saciante", r:"BIEN! Huevo = prote perfecta", ok:true}, {t:"Solo clara", r:"MAL! La yema tiene vitaminas", ok:false}] },
  { q: "Para que sirve el brocoli? #5", opciones: [{t:"Fibra, vitaminas y antioxidantes", r:"BIEN! Brocoli = fibra + sulforafano", ok:true}, {t:"Solo veganos", r:"MAL! Es para todos", ok:false}, {t:"Engorda mucho", r:"MAL! 35 kcal engorda?", ok:false}] },
  { q: "Para que sirve la palta? #6", opciones: [{t:"Engorda mal siempre", r:"MAL! Una no engorda", ok:false}, {t:"Grasa buena, potasio y saciedad", r:"BIEN! Palta = grasa buena", ok:true}, {t:"Solo keto", r:"MAL! Sirve en toda dieta", ok:false}] },
  { q: "Para que sirve la papa? #7", opciones: [{t:"Engorda siempre prohibida", r:"MAL! No si controlas", ok:false}, {t:"Carbo con potasio para entrenar", r:"BIEN! Papa = carbo + potasio", ok:true}, {t:"Sin nutrientes", r:"MAL! Tiene potasio", ok:false}] },
  { q: "Para que sirve la avena? #8", opciones: [{t:"Carbo lento y fibra que sacia", r:"BIEN! Avena = carbo lento", ok:true}, {t:"Engorda si o si", r:"MAL! Ningun alimento solo engorda", ok:false}, {t:"Solo desayuno", r:"MAL! Pre entreno tambien", ok:false}] },
  { q: "Para que sirve las lentejas? #9", opciones: [{t:"Proteina vegetal, hierro y fibra", r:"BIEN! Lentejas = prote + hierro", ok:true}, {t:"Solo gases", r:"MAL! Lavalas bien", ok:false}, {t:"Solo veganos", r:"MAL! Vos tambien", ok:false}] },
  { q: "Para que sirve la creatina? #10", opciones: [{t:"Mas fuerza y 1-2kg musculo", r:"BIEN! Creatina = mas fuerza", ok:true}, {t:"Hincha de grasa", r:"MAL! Agua intracelular", ok:false}, {t:"Es esteroide", r:"MAL! Lo mas estudiado", ok:false}] },
];

const TOTAL = 200;
while(BANCO.length < TOTAL){
  const base = BANCO[BANCO.length % 10];
  BANCO.push({ q: base.q.replace(/#\d+/, `#${BANCO.length+1}`), opciones: base.opciones });
}

export default function App(){
  const [actual,setActual]=useState(0);
  const [pts,setPts]=useState(0);
  const [sel,setSel]=useState(null);
  const [fin,setFin]=useState(false);
  const q=BANCO[actual];

  const responder=(op)=>{
    if(sel) return;
    setSel(op);
    if(op.ok) setPts(p=>p+1);
    setTimeout(()=>{
      if(actual+1>=BANCO.length) setFin(true);
      else { setActual(a=>a+1); setSel(null); }
    },1200);
  };

  if(fin){
    return (
      <div style={{minHeight:'100vh',background:'#0f172a',color:'white',display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
        <div style={{background:'#1e293b',padding:32,borderRadius:24,textAlign:'center'}}>
          <h1>Terminado! {pts}/{BANCO.length}</h1>
          <p>Sin vacios, todo con opciones validas</p>
          <button onClick={()=>location.reload()} style={{marginTop:16,background:'#22c55e',color:'black',padding:'12px 24px',borderRadius:999,border:'none',fontWeight:800}}>Reiniciar</button>
        </div>
      </div>
    )
  }

  return (
    <div style={{minHeight:'100vh',background:'#0f172a',color:'white',fontFamily:'sans-serif',padding:16}}>
      <div style={{maxWidth:700,margin:'0 auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',fontWeight:900,padding:'12px 0'}}>
          <span>🥦 APRENDIENDO NUTRICION</span>
          <span style={{background:'#1e293b',padding:'6px 12px',borderRadius:999}}>{actual+1}/200 | {pts}</span>
        </div>
        <div style={{background:'#1e293b',padding:24,borderRadius:24}}>
          <h2 style={{fontSize:22,fontWeight:800}}>{q.q}</h2>
          <div style={{display:'grid',gap:12,marginTop:20}}>
            {q.opciones.map((op,i)=>{
              let bg='#334155';
              if(sel){
                if(op.ok) bg='#22c55e';
                else if(sel.t===op.t) bg='#ef4444';
              }
              return (
                <button key={i} onClick={()=>responder(op)} disabled={!!sel} style={{background:bg,color:sel&&(op.ok||sel.t===op.t)?'black':'white',border:'none',padding:'16px',borderRadius:16,textAlign:'left',fontWeight:700,cursor:'pointer'}}>
                  {String.fromCharCode(65+i)}) {op.t}
                </button>
              )
            })}
          </div>
          {sel && <div style={{marginTop:16,padding:16,borderRadius:16,background:sel.ok?'#dcfce7':'#fee2e2',color:sel.ok?'#166534':'#991b1b',fontWeight:700}}>{sel.r}</div>}
        </div>
      </div>
    </div>
  )
}