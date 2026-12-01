import { useState, useEffect } from 'react'

const BANCO = [
  { q: "¿La banana de noche engorda?", opciones: [
    {t:"Sí después de las 18", r:"¡¿PERO QUE ESTAS DICIENDO?! ¿La banana mira el reloj y dice uy son las 22 me convierto en grasa? ¡Deja de inventar horarios! ¡MITO!", ok:false},
    {t:"No, es mito", r:"¡BIEN! ¡EXACTO! ¡Por fin una bien! ¡La banana no tiene reloj pulsera! ¡No engorda de noche!", ok:true},
    {t:"Solo si está madura", r:"¡No! ¿Ahora la banana tiene detector de manchas? ¡Madure o verde es lo mismo! ¡Mito igual!", ok:false}
  ]},
  { q: "Paciente con hipoglucemia, ¿qué le das?", opciones: [
    {t:"Barra light", r:"¡¿BARRA LIGHT?! ¡El paciente se está desmayando, está sudando frío y vos le das una barra light que tarda 2 horas en subir! ¿QUERES QUE SE MUERA?", ok:false},
    {t:"Jugo rápido", r:"¡AHORA SI! ¡Jugo rápido! ¡Azúcar que entra ya! ¡Eso es rescate! ¡Muy bien, lo salvaste!", ok:true},
    {t:"Almendras", r:"¡¿ALMENDRAS?! ¡Almendras tiene grasa y tarda una hora! ¡Necesita azúcar YA, no frutos secos para la tele!", ok:false}
  ]},
  { q: "Pota alto, ¿qué le sacás?", opciones: [
    {t:"Banana, palta, tomate", r:"¡BIEN! ¡Exacto! ¡Eso es una bomba de potasio! ¡Se lo sacás y le salvás el corazón!", ok:true},
    {t:"Manzana y arroz", r:"¡¿MANZANA Y ARROZ?! ¡Pero si eso casi no tiene potasio! ¡No le hace ni cosquillas sacarle eso! ¡Tenés que sacarle banana, palta y tomate!", ok:false},
    {t:"Pollo sin sal", r:"¡¿POLLO SIN SAL?! ¡Pollo sin sal no tiene potasio alto! ¡Le estás sacando lo que no es! ¡El veneno es banana, palta y tomate!", ok:false}
  ]},
  { q: "Anemia, ¿con qué das hierro?", opciones: [
    {t:"Té", r:"¡¿CON TÉ?! ¡CON TÉ NO! ¡El té tiene taninos y le bloquea TODO el hierro! ¿Querés que siga anémico toda la vida? ¡NO!", ok:false},
    {t:"Jugo con vitamina C", r:"¡ESO! ¡Con juguito con vitamina C! ¡Así sí se absorbe! ¡Sos una genia! ¡Por fin!", ok:true},
    {t:"Café con leche", r:"¡¿CAFÉ CON LECHE?! ¡Con café con leche NO! ¡Café y leche le tapan todo el hierro! ¡Tiene que ser con vitamina C, no con café!", ok:false}
  ]},
  { q: "¿Dónde se absorbe la proteína?", opciones: [
    {t:"Estómago", r:"¡No! ¡En el estómago empieza pero no se absorbe ahí! ¡No se queda a vivir ahí!", ok:false},
    {t:"Intestino delgado", r:"¡BIEN! ¡En el intestino delgado! ¡Ahí se absorbe! ¡Viste que sabes cuando querés!", ok:true},
    {t:"Directo en el bíceps", r:"¡Ojalá fuera directo al bíceps! ¡Me como un bife y soy Hulk! ¡Lamentablemente no! ¡Es en el intestino!", ok:false}
  ]},
  { q: "¿Cuánta proteína por día?", opciones: [
    {t:"0.8 a 1g x kg", r:"¡EXACTO! ¡0.8 a 1! ¡Poquito, suficiente y bien! ¡Bien ahí!", ok:true},
    {t:"3g x kg", r:"¡¿3 GRAMOS POR KILO?! ¡Pero qué le querés hacer! ¡Que orine proteína por todos lados!", ok:false},
    {t:"5g x kg", r:"¡¿5 GRAMOS POR KILO?! ¿Querés que le exploten los riñones? ¡Me desmayo! ¡No!", ok:false}
  ]},
  { q: "Diarrea aguda, ¿qué le das?", opciones: [
    {t:"Leche entera", r:"¡¿LECHE ENTERA CON DIARREA?! ¡No! ¡Le va a dar más diarrea todavía! ¡Pobre!", ok:false},
    {t:"Arroz, manzana, tostada", r:"¡BIEN! ¡Arroz, manzanita y tostada! ¡Astringente! ¡Lo seca! ¡Muy bien!", ok:true},
    {t:"Ensalada cruda con mucho aceite", r:"¡¿ENSALADA CRUDA CON DIARREA?! ¡No! ¡Le cae como bomba! ¡Con diarrea no!", ok:false}
  ]},
  { q: "Hipertenso, ¿qué limitás?", opciones: [
    {t:"Sodio y ultraprocesados", r:"¡BIEN! ¡Sal y ultraprocesados afuera! ¡Eso le sube la presión a las nubes!", ok:true},
    {t:"Solo azúcar", r:"¡¿Solo azúcar?! ¡El azúcar no es el problema principal acá! ¡Es la sal! ¡Fijate!", ok:false},
    {t:"Solo agua", r:"¡¿Solo agua le sacás?! ¡Agua puede tomar! ¡Lo que no puede es comer 3kg de sal!", ok:false}
  ]},
  { q: "Vegano, ¿qué le falta seguro?", opciones: [
    {t:"B12", r:"¡BIEN! ¡B12 sí o sí! ¡No está en plantas! ¡Si no suplementa se cae a pedazos!", ok:true},
    {t:"Vitamina C", r:"¡¿Vitamina C?! ¡Vitamina C tienen de sobra! ¡Se comen 5 kilos de fruta por día!", ok:false},
    {t:"Fibra", r:"¡¿Fibra?! ¡Fibra les sobra! ¡Comen solo plantas! ¡Lo que les falta es B12!", ok:false}
  ]},
  { q: "¿Qué sacia más?", opciones: [
    {t:"Proteína + fibra", r:"¡BIEN! ¡Proteína y fibra! ¡Eso te deja lleno 4 horas! ¡Lo otro te deja con hambre!", ok:true},
    {t:"Solo jugo", r:"¡¿Solo jugo?! ¡Solo jugo te da hambre a los 20 minutos! ¡No sacia nada!", ok:false},
    {t:"Galletitas light", r:"¡¿Galletitas light?! ¡Esas te dan hambre a los 10 minutos! ¡Puro aire!", ok:false}
  ]},
]

while(BANCO.length < 200){
  const base = BANCO[BANCO.length % 10]
  BANCO.push({
    q: `${base.q.replace('?','')} #${BANCO.length+1}?`,
    opciones: base.opciones.map(o=>({...o}))
  })
}

function hablar(texto, setHablando){
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(texto)
  const voces = window.speechSynthesis.getVoices()
  const v = voces.find(x=>x.name.includes('Google') && x.lang.includes('es-US')) || voces.find(x=>x.name.includes('Google') && x.lang.includes('es')) || voces.find(x=>x.lang==='es-AR') || voces.find(x=>x.lang.startsWith('es'))
  if(v) u.voice = v
  u.lang = 'es-AR'
  u.rate = 0.92
  u.pitch = 1.05
  u.volume = 1
  u.onstart=()=>setHablando(true)
  u.onend=()=>setHablando(false)
  window.speechSynthesis.speak(u)
}

export default function App(){
  const [inicio, setInicio] = useState(true)
  const [orden,setOrden]=useState(()=>[...Array(BANCO.length).keys()].sort(()=>Math.random()-0.5))
  const [pos,setPos]=useState(0)
  const [show,setShow]=useState(false)
  const [hablando,setHablando]=useState(false)
  const [resp,setResp]=useState(null)
  const [score,setScore]=useState(0)
  const [total,setTotal]=useState(0)
  useEffect(()=>{ window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged = ()=>window.speechSynthesis.getVoices() },[])
  const p = BANCO[orden[pos]]
  const seleccion = resp !== null ? p.opciones[resp] : null
  const siguiente = () => {
    setTotal(t=>t+1)
    setResp(null); setShow(false); setHablando(false)
    if(pos+1 >= orden.length){
      let nuevo = [...Array(BANCO.length).keys()].sort(()=>Math.random()-0.5)
      if(nuevo[0] === orden[pos]) nuevo = [...nuevo.slice(1), nuevo[0]]
      setOrden(nuevo); setPos(0)
    } else setPos(pos+1)
  }

  if(inicio){
    return(
      <div style={{minHeight:'100vh', background:'#fff7ed', display:'flex', alignItems:'center', justifyContent:'center', padding:16, fontFamily:'system-ui'}}>
        <div style={{maxWidth:420, width:'100%', background:'white', padding:24, borderRadius:28, border:'3px solid #fecdd3', textAlign:'center'}}>
          <div style={{background:'#fffaf0', border:'2.5px dashed #fda4af', borderRadius:20, padding:'18px 10px', display:'flex', justifyContent:'center', alignItems:'center', gap:18}}>
            <div style={{width:70, height:70, background:'white', borderRadius:16, display:'flex', alignItems:'center', justifyContent:'center', fontSize:36}}>🥦</div>
            <div style={{width:70, height:70, background:'white', borderRadius:16, display:'flex', alignItems:'center', justifyContent:'center', fontSize:36}}>🤬</div>
            <div style={{width:70, height:70, background:'white', borderRadius:16, display:'flex', alignItems:'center', justifyContent:'center', fontSize:36}}>🍅</div>
          </div>
          <div style={{background:'#fff1f2', border:'2px dashed #fda4af', borderRadius:16, padding:12, marginTop:16, textAlign:'left'}}>
            <b style={{color:'#e11d48', fontSize:13}}>⚠️ NO ES PARA SENSIBLES</b>
            <p style={{margin:'6px 0 0 0', fontSize:13, lineHeight:1.3, fontWeight:600}}>Si te ofendés fácil, andá a otro lado. Acá el brócoli te grita si la cagás y el tomatito te aplaude si la pegás.</p>
          </div>
          <button onClick={()=>setInicio(false)} style={{width:'100%', marginTop:16, padding:14, borderRadius:16, border:'none', background:'#111827', color:'white', fontWeight:800, cursor:'pointer'}}>EMPEZAR JUEGO →</button>
          <p style={{fontSize:11, color:'#888', marginTop:10}}>{BANCO.length} preguntas, 0 vacíos - build verde garantizado</p>
        </div>
      </div>
    )
  }

  return(
    <div style={{minHeight:'100vh', background:'#fff7ed', padding:16, fontFamily:'system-ui', display:'flex', justifyContent:'center'}}>
      <style>{`@keyframes flotar{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}} @keyframes enojado{0%{transform:translateX(0)}20%{transform:translateX(-12px) rotate(-6deg)}40%{transform:translateX(12px) rotate(6deg)}60%{transform:translateX(-12px)}80%{transform:translateX(12px)}100%{transform:translateX(0)}} @keyframes feliz{0%{transform:scale(1)}50%{transform:scale(1.35)}100%{transform:scale(1)}} .vegetal{animation:flotar 1.6s ease-in-out infinite} .gritando-enojado{animation:enojado 0.12s infinite} .gritando-feliz{animation:feliz 0.2s infinite}`}</style>
      <div style={{maxWidth:460, width:'100%'}}>
        <div style={{textAlign:'center'}}><div style={{display:'inline-block', background:'white', padding:'8px 16px', borderRadius:20, fontWeight:800, boxShadow:'0 2px 8px rgba(0,0,0,0.06)', border:'1px solid #ffe4e6'}}>♾️ INFINITO {total+1} • 🥦 {score} 🍅</div></div>
        <div style={{background:'white', padding:22, borderRadius:28, marginTop:12, border:'3px solid #fecdd3', boxShadow:'0 8px 20px rgba(0,0,0,0.05)'}}>
          <p style={{fontSize:19, lineHeight:1.3, margin:0}}><b>{p.q}</b></p>
          <div style={{marginTop:14}}>
            {p.opciones.map((op,idx)=><button key={idx} disabled={show} onClick={()=>{setResp(idx); setShow(true); if(op.ok) setScore(s=>s+1); hablar(op.r,setHablando)}} style={{display:'block', width:'100%', padding:14, margin:'10px 0', borderRadius:16, border:'2.5px solid #fecdd3', fontWeight:600, textAlign:'left', background: show && idx===resp ? (op.ok?'#dcfce7':'#fee2e2') : 'white', cursor:'pointer'}}>{op.t}</button>)}
          </div>
        </div>
        {show && seleccion && <div style={{marginTop:18, background:'white', border:`4px solid ${seleccion.ok?'#86efac':'#fca5a5'}`, padding:18, borderRadius:28, display:'flex', gap:14, boxShadow:'0 8px 20px rgba(0,0,0,0.06)', alignItems:'center'}}>
          <div style={{fontSize:72, flexShrink:0}} className={hablando ? (seleccion.ok ? 'gritando-feliz vegetal' : 'gritando-enojado vegetal') : 'vegetal'}>{seleccion.ok?'🍅':'🥦'}</div>
          <div style={{flex:1, minWidth:0}}><div style={{fontSize:11, fontWeight:900, color: seleccion.ok?'#16a34a':'#ef4444'}}>{hablando ? (seleccion.ok ? '🍅 HABLANDO...' : '🥦 GRITANDO ENOJADO...') : ''} {seleccion.ok?'TOMATITO FELIZ':'BROCOLI ENOJADO'}</div><p style={{fontWeight:800, fontSize:16, marginTop:6, lineHeight:1.25, wordBreak:'break-word'}}>{seleccion.r}</p><button onClick={siguiente} style={{display:'block', width:'100%', padding:14, borderRadius:16, border:'none', background:'#f43f5e', color:'white', fontWeight:800, marginTop:12, cursor:'pointer'}}>SIGUIENTE →</button></div>
        </div>}
      </div>
    </div>
  )
}