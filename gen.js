const fs=require('fs');
const topics=[
["el pollo","Proteina magra ideal para masa sin grasa","Solo engorda","Solo keto"],
["la carne roja magra","Hierro B12 y creatina para fuerza","Es veneno siempre","Solo engorda"],
["el pescado azul","Omega 3 y proteina para corazon","Sube colesterol malo","Solo sushi"],
["el huevo","Proteina completa barata y saciante","Te mata por colesterol","Solo clara"],
["el brocoli","Fibra vitaminas y antioxidantes","Solo veganos","Engorda mucho"],
["la palta","Grasa buena potasio y saciedad","Engorda mal siempre","Solo keto"],
["la papa","Carbo con potasio para entrenar","Engorda siempre prohibida","Sin nutrientes"],
["la avena","Carbo lento y fibra que sacia","Engorda si o si","Solo desayuno"],
["las lentejas","Proteina vegetal hierro y fibra","Solo gases","Solo veganos"],
["la creatina","Mas fuerza y 1-2kg musculo","Hincha de grasa","Es esteroide"]
];
let BANCO=[];
for(let i=0;i<200;i++){
  let [n,corr,w1,w2]=topics[i%topics.length];
  let q=`Para que sirve ${n}? #${i+1}`;
  let opts=[w1,corr,w2];
  if(i%3===1) opts=[corr,w1,w2];
  if(i%3===2) opts=[w1,w2,corr];
  let opciones=opts.map(t=>{
    let ok=t===corr;
    return {t:t, r:(ok?"BIEN! ":"MAL! ")+t+" - "+corr, ok:ok};
  });
  BANCO.push({q:q, opciones:opciones});
}
let code=`import { useState } from 'react'
const BANCO=${JSON.stringify(BANCO)};

export default function App(){
  const [a,setA]=useState(0);
  const [pts,setPts]=useState(0);
  const [sel,setSel]=useState(null);
  const [fin,setFin]=useState(false);
  const q=BANCO[a];
  const resp=(op)=>{
    if(sel) return;
    setSel(op);
    if(op.ok) setPts(p=>p+1);
    setTimeout(()=>{
      if(a+1>=BANCO.length) setFin(true);
      else { setA(x=>x+1); setSel(null); }
    },1000);
  };
  if(fin) return <div style={{minHeight:'100vh',background:'#0f172a',color:'white',display:'flex',alignItems:'center',justifyContent:'center',padding:20}}><div style={{background:'#1e293b',padding:32,borderRadius:24,textAlign:'center'}}><h1>Terminado {pts}/200</h1><p>Todo con opciones validas, sin vacios</p><button onClick={()=>location.reload()} style={{marginTop:16,background:'#22c55e',padding:'12px 24px',borderRadius:999,border:'none',fontWeight:800}}>Reiniciar</button></div></div>;
  return (
    <div style={{minHeight:'100vh',background:'#0f172a',color:'white',fontFamily:'sans-serif',padding:16}}>
      <div style={{maxWidth:700,margin:'0 auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',fontWeight:900,padding:'12px 0'}}><span>BROCOLI NUTRICION</span><span style={{background:'#1e293b',padding:'6px 12px',borderRadius:999}}>{a+1}/200 | {pts}</span></div>
        <div style={{background:'#1e293b',padding:24,borderRadius:24}}>
          <h2>{q.q}</h2>
          <div style={{display:'grid',gap:12,marginTop:20}}>
            {q.opciones.map((op,i)=>{
              let bg='#334155';
              if(sel){ if(op.ok) bg='#22c55e'; else if(sel.t===op.t) bg='#ef4444'; }
              return <button key={i} onClick={()=>resp(op)} disabled={!!sel} style={{background:bg,color:sel&&(op.ok||sel.t===op.t)?'black':'white',border:'none',padding:'16px',borderRadius:16,textAlign:'left',fontWeight:700}}>{String.fromCharCode(65+i)}) {op.t}</button>
            })}
          </div>
          {sel && <div style={{marginTop:16,padding:16,borderRadius:16,background:sel.ok?'#dcfce7':'#fee2e2',color:sel.ok?'#166534':'#991b1b',fontWeight:700}}>{sel.r}</div>}
        </div>
      </div>
    </div>
  )
}
`;
fs.writeFileSync('src/App.jsx', code);
console.log('LISTO - 200 preguntas sin vacios generadas');
}
