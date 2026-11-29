import { useState, useEffect } from 'react'

const BANCO = [
  { q: "¿La banana de noche engorda?", opciones: [
    {t:"Sí después de las 18", r:"¡¿PERO QUE MIERDA ESTAS DICIENDO?! ¿La banana mira el reloj y dice uy son las 22 me convierto en grasa? ¡Deja de inventar pelotudeces, pelotudo! ¡MITO!", ok:false},
    {t:"No, es mito", r:"¡BIEN CARAJO! ¡Por fin una bien! ¡La banana no tiene reloj pulsera! ¡No engorda de noche!", ok:true},
    {t:"Solo si está madura", r:"¡No! ¿Ahora la banana tiene detector de manchas? ¡Dejate de joder! ¡Es lo mismo!", ok:false}
  ]},
  { q: "Paciente con hipoglucemia, ¿qué le das?", opciones: [
    {t:"Barra light", r:"¡¿BARRA LIGHT?! ¡¿ESTAS LOCO?! ¡El paciente se está desmayando, blanco como papel y vos le das una barra light que tarda 2 horas! ¿QUERES QUE SE MUERA LA PUTA MADRE?", ok:false},
    {t:"Jugo rápido", r:"¡AHORA SI LA PUTA MADRE! ¡Jugo rápido! ¡Azúcar ya! ¡Eso es rescate! ¡Lo salvaste, genio!", ok:true},
    {t:"Almendras", r:"¡¿ALMENDRAS?! ¡¿Para que haga yoga mientras se muere?! ¡Tiene grasa y tarda una hora! ¡Dale azúcar ya, no frutos secos, boludo!", ok:false}
  ]},
  { q: "Pota alto, ¿qué le sacás?", opciones: [
    {t:"Banana, palta, tomate", r:"¡BIEN CARAJO! ¡Exacto! ¡Eso es una bomba de potasio! ¡Se lo sacás y le salvás el corazón!", ok:true},
    {t:"Manzana y arroz", r:"¡¿MANZANA Y ARROZ?! ¡Pero si eso no tiene un carajo de potasio! ¡No le hace ni cosquillas! ¡Sacale banana, palta y tomate, no esa boludez!", ok:false},
    {t:"Pollo sin sal", r:"¡¿POLLO SIN SAL?! ¡¿Que carajo tiene que ver el pollo?! ¡Pollo sin sal no tiene potasio! ¡El veneno es banana, palta y tomate!", ok:false}
  ]},
  { q: "Anemia, ¿con qué das hierro?", opciones: [
    {t:"Té", r:"¡¿CON TÉ?! ¡CON TÉ NO LA PUTA MADRE! ¡El té le bloquea TODO el hierro! ¿Querés que siga anémico toda la vida? ¡No seas boludo!", ok:false},
    {t:"Jugo con vitamina C", r:"¡ESO CARAJO! ¡Con juguito con vitamina C! ¡Así sí se absorbe! ¡Sos una genia!", ok:true},
    {t:"Café con leche", r:"¡¿CAFÉ CON LECHE?! ¡¿Me estás jodiendo?! ¡Con café con leche NO! ¡Le tapan todo el hierro! ¡Tiene que ser con vitamina C!", ok:false}
  ]},
]

function hablar(texto, setHablando){
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(texto)
  const voces = window.speechSynthesis.getVoices()
  const v = voces.find(x=>x.name === 'Google español') || voces.find(x=>x.name.toLowerCase().includes('google') && x.lang.startsWith('es')) || voces.find(x=>x.lang.startsWith('es'))
  if(v) u.voice = v
  u.lang = 'es-AR'
  u.rate = 1.8
  u.pitch = 2.0
  u.volume = 1
  u.onstart=()=>setHablando(true)
  u.onend=()=>setHablando(false)
  window.speechSynthesis.speak(u)
}

export default function App(){
  const [orden,setOrden]=useState(()=>[...Array(BANCO.length).keys()].sort(()=>Math.random()-0.5))
  const [pos,setPos]=useState(0)
  const [show,setShow]=useState(false)
  const [hablando,setHablando]=useState(false)
  const [resp,setResp]=useState(null)
  const [score,setScore]=useState(0)
  const [total,setTotal]=useState(0)
  useEffect(()=>{ window.speechSynthesis.getVoices() },[])
  const p = BANCO[orden[pos]]
  const seleccion = resp !== null ? p.opciones[resp] : null
  const siguiente = () => {
    setTotal(t=>t+1)
    setResp(null); setShow(false); setHablando(false)
    if(pos+1 >= orden.length){
      let nuevo = [...Array(BANCO.length).keys()].sort(()=>Math.random()-0.5)
      if(nuevo[0] === orden[pos]) nuevo = [...nuevo.slice(1), nuevo[0]]
      setOrden(nuevo)
      setPos(0)
    } else {
      setPos(pos+1)
    }
  }
  return(
    <div style={{minHeight:'100vh', background:'#fff7ed', padding:16, fontFamily:'system-ui'}}>
      <style>{`@keyframes shake{0%{transform:translateX(0)}25%{transform:translateX(-8px) rotate(-2deg)}75%{transform:translateX(8px) rotate(2deg)}} @keyframes talk{0%{transform:scale(1)}50%{transform:scale(1.25)}} .shake{animation:shake 0.06s infinite} .talk{animation:talk 0.08s infinite}`}</style>
      <div style={{maxWidth:460, margin:'0 auto'}}>
        <div style={{textAlign:'center'}}><div style={{display:'inline-block', background:'white', padding:'8px 16px', borderRadius:20, fontWeight:800}}>♾️ {total+1} • 🥦 {score} 🍅</div></div>
        <div style={{background:'white', padding:22, borderRadius:28, marginTop:12, border:'3px solid #fecdd3'}}>
          <p style={{fontSize:19, lineHeight:1.3}}><b>{p.q}</b></p>
          {p.opciones.map((op,idx)=><button key={idx} disabled={show} onClick={()=>{setResp(idx); setShow(true); if(op.ok) setScore(s=>s+1); hablar(op.r,setHablando)}} style={{display:'block', width:'100%', padding:14, margin:'10px 0', borderRadius:16, border:'2.5px solid #fecdd3', fontWeight:600, textAlign:'left', background: show && idx===resp ? (op.ok?'#dcfce7':'#fee2e2') : 'white'}}>{op.t}</button>)}
        </div>
        {show && seleccion && <div style={{marginTop:18, background:'white', border:`4px solid ${seleccion.ok?'#86efac':'#fca5a5'}`, padding:18, borderRadius:28, display:'flex', gap:14}}>
          <div style={{fontSize:62}} className={hablando? (seleccion.ok?'talk':'shake'):''}>{seleccion.ok?'🍅':'🥦'}</div>
          <div style={{flex:1}}><div style={{fontSize:11, fontWeight:900, color: seleccion.ok?'#16a34a':'#ef4444'}}>{hablando?'HABLANDO...':''} {seleccion.ok?'TOMATITO':'BROCOLI'}</div><p style={{fontWeight:800, fontSize:16, marginTop:6}}>{seleccion.r}</p><button onClick={siguiente} style={{display:'block', width:'100%', padding:14, borderRadius:16, border:'none', background:'#f43f5e', color:'white', fontWeight:800, marginTop:12}}>SIGUIENTE →</button></div>
        </div>}
      </div>
    </div>
  )
}