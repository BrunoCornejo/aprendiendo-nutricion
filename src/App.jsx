import { useState, useEffect } from 'react'

const BANCO = [
  { q: "¿La banana de noche engorda?", opciones: [
    {t:"Sí después de las 18", r:"¡¿SOS PELOTUDO?! ¿LA BANANA TIENE RELOJ PULSERA AHORA? ¿SE TRANSFORMA EN GRASA DESPUÉS DE LAS 6? ¡NO DIGAS BOLUDECES, IGNORANTE!", ok:false},
    {t:"No, es mito", r:"¡BIEN CARAJO! ¡AL FIN UNA NEURONA TE FUNCIONÓ! ¡LA BANANA NO TIENE ALARMA, NO ENGORDA DE NOCHE, PELOTUDO QUE APRENDISTE ALGO!", ok:true},
    {t:"Solo si está madura", r:"¡¿QUE MIERDA DECIS?! ¿AHORA LA BANANA TIENE DETECTOR DE MANCHAS? ¡MADURA O VERDE ES LO MISMO, NO SEAS BURRO!", ok:false}
  ]},
  { q: "Paciente con hipoglucemia, ¿qué le das?", opciones: [
    {t:"Barra light", r:"¡¿BARRA LIGHT?! ¡¿QUERÉS MATARLO, ASESINO DE PACIENTES?! ¡EL TIPO SE ESTÁ MURIENDO DESMAYADO Y VOS LE DAS UNA BARRA LIGHT QUE TARDA 3 HORAS, INÚTIL!", ok:false},
    {t:"Jugo rápido", r:"¡AHORA SÍ LA PUTA MADRE! ¡JUGO RÁPIDO! ¡AZÚCAR AL TOQUE! ¡LO SALVASTE, POR FIN NO SOS UN INÚTIL DE MIERDA!", ok:true},
    {t:"Almendras", r:"¡¿ALMENDRAS?! ¡¿SOS BOLUDO?! ¡ALMENDRAS TIENE GRASA, TARDA UNA HORA! ¡NECESITA AZÚCAR YA, NO FRUTOS SECOS PARA INSTAGRAM, IDIOTA!", ok:false}
  ]},
  { q: "Pota alto, ¿qué le sacás?", opciones: [
    {t:"Banana, palta, tomate", r:"¡BIEN, PELOTUDO! ¡POR FIN! ¡BANANA, PALTA Y TOMATE AFUERA! ¡ES UNA BOMBA DE POTASIO QUE LE VA A PARAR EL CORAZÓN, LO SALVASTE!", ok:true},
    {t:"Manzana y arroz", r:"¡¿MANZANA Y ARROZ?! ¡¿SOS TARADO?! ¡ESO NO TIENE UNA MIERDA DE POTASIO! ¡NO LE SACÁS NADA, BURRO! ¡ES BANANA, PALTA Y TOMATE, ANIMAL!", ok:false},
    {t:"Pollo sin sal", r:"¡¿POLLO SIN SAL?! ¡¿DE DONDE SACASTE ESO, IMBÉCIL?! ¡POLLO NO TIENE POTASIO ALTO! ¡LE ESTÁS SACANDO CUALQUIER VERDURA, INÚTIL!", ok:false}
  ]},
  { q: "Anemia, ¿con qué das hierro?", opciones: [
    {t:"Té", r:"¡¿CON TÉ?! ¡¿SOS ESTÚPIDO?! ¡EL TÉ TIENE TANINOS Y LE BLOQUEA TODO EL HIERRO! ¿QUERÉS QUE SIGA ANÉMICO HASTA MORIRSE, PELOTUDO?", ok:false},
    {t:"Jugo con vitamina C", r:"¡ESO CARAJO! ¡CON VITAMINA C! ¡ASÍ SÍ SE ABSORBE, NO COMO LA MIERDA QUE HACÍAS ANTES! ¡BIEN, NO SOS TAN BURRO!", ok:true},
    {t:"Café con leche", r:"¡¿CAFÉ CON LECHE?! ¡¿SOS IDIOTA?! ¡CAFÉ Y LECHE LE TAPAN TODO EL HIERRO! ¡NO ABSORBE UNA MIERDA! ¡CON VITAMINA C, ANIMAL!", ok:false}
  ]},
  { q: "¿Dónde se absorbe la proteína?", opciones: [
    {t:"Estómago", r:"¡NO, BURRO! ¡EN EL ESTÓMAGO EMPIEZA PERO NO SE ABSORBE AHÍ! ¡NO SE QUEDA A VIVIR AHÍ, IGNORANTE!", ok:false},
    {t:"Intestino delgado", r:"¡BIEN, POR FIN! ¡INTESTINO DELGADO! ¡AHÍ SE ABSORBE, NO ERA TAN DIFÍCIL, PELOTUDO!", ok:true},
    {t:"Directo en el bíceps", r:"¡OJALÁ FUERA DIRECTO AL BÍCEPS, FORRO! ¡ME COMO UN BIFE Y SOY HULK! ¡NO FUNCIONA ASÍ, IDIOTA! ¡ES EN EL INTESTINO!", ok:false}
  ]},
  { q: "¿Cuánta proteína por día?", opciones: [
    {t:"0.8 a 1g x kg", r:"¡EXACTO, LA PUTA MADRE! ¡0.8 A 1! ¡NO 10 KILOS, PELOTUDO! ¡ASÍ SE HACE, BIEN!", ok:true},
    {t:"3g x kg", r:"¡¿3 GRAMOS POR KILO?! ¡¿QUERÉS QUE ORINE PROTEÍNA Y LE EXPLOTEN LOS RIÑONES, ANIMAL?! ¡SOS UN BURRO!", ok:false},
    {t:"5g x kg", r:"¡¿5 GRAMOS?! ¡¿SOS UN ASESINO?! ¡¿QUERÉS QUE LE EXPLOTEN LOS RIÑONES AL PACIENTE, HIJO DE PUTA?! ¡NO!", ok:false}
  ]},
  { q: "Diarrea aguda, ¿qué le das?", opciones: [
    {t:"Leche entera", r:"¡¿LECHE ENTERA CON DIARREA?! ¡¿SOS SADICO?! ¡LE VA A DAR MÁS DIARREA TODAVÍA, VA A CAGAR HASTA EL ALMA, PELOTUDO!", ok:false},
    {t:"Arroz, manzana, tostada", r:"¡BIEN CARAJO! ¡ARROZ, MANZANA Y TOSTADA! ¡ASTRINGENTE! ¡LO SECA! ¡POR FIN HACES ALGO BIEN, INÚTIL!", ok:true},
    {t:"Ensalada cruda con mucho aceite", r:"¡¿ENSALADA CRUDA CON DIARREA?! ¡¿SOS PELOTUDO?! ¡LE CAE COMO UNA BOMBA! ¡LO MATÁS, IDIOTA!", ok:false}
  ]},
  { q: "Hipertenso, ¿qué limitás?", opciones: [
    {t:"Sodio y ultraprocesados", r:"¡BIEN, LA CONCHA DE TU MADRE! ¡SAL Y ULTRAPROCESADOS AFUERA! ¡ESO LE SUBE LA PRESIÓN A 300, POR FIN ENTENDISTE!", ok:true},
    {t:"Solo azúcar", r:"¡¿SOLO AZÚCAR?! ¡¿SOS TARADO?! ¡EL PROBLEMA ES LA SAL, NO EL AZÚCAR, BURRO DE MIERDA! ¡FÍJATE!", ok:false},
    {t:"Solo agua", r:"¡¿SOLO AGUA?! ¡¿QUE MIERDA DECÍS?! ¡AGUA PUEDE TOMAR! ¡LO QUE NO PUEDE ES COMERSE 3 KILOS DE SAL, IMBÉCIL!", ok:false}
  ]},
  { q: "Vegano, ¿qué le falta seguro?", opciones: [
    {t:"B12", r:"¡BIEN, BOLUDO! ¡B12 SÍ O SÍ! ¡NO ESTÁ EN PLANTAS! ¡SI NO SUPLEMENTA SE MUERE A LA MIERDA, POR FIN LA PEGASTE!", ok:true},
    {t:"Vitamina C", r:"¡¿VITAMINA C?! ¡¿SOS IDIOTA?! ¡VITAMINA C TIENEN DE SOBRA, SE COMEN 5 KILOS DE FRUTA, BURRO!", ok:false},
    {t:"Fibra", r:"¡¿FIBRA?! ¡¿SOS PELOTUDO?! ¡FIBRA LES SOBRA, COMEN SOLO PASTO! ¡LO QUE LES FALTA ES B12, ANIMAL!", ok:false}
  ]},
  { q: "¿Qué sacia más?", opciones: [
    {t:"Proteína + fibra", r:"¡BIEN, LA PUTA QUE TE PARIÓ! ¡PROTEÍNA Y FIBRA! ¡ESO TE DEJA LLENO! ¡LO OTRO ES PURA MIERDA QUE DA HAMBRE!", ok:true},
    {t:"Solo jugo", r:"¡¿SOLO JUGO?! ¡¿SOS BOLUDO?! ¡SOLO JUGO TE DA HAMBRE A LOS 5 MINUTOS! ¡NO SACIA UNA MIERDA!", ok:false},
    {t:"Galletitas light", r:"¡¿GALLETITAS LIGHT?! ¡¿SOS PELOTUDO?! ¡ESAS SON PURO AIRE, TE DAN HAMBRE AL TOQUE! ¡PURA MIERDA LIGHT!", ok:false}
  ]},
]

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
            <p style={{margin:'6px 0 0 0', fontSize:13, lineHeight:1.3, fontWeight:600}}>Si te ofendés fácil, andá a otro lado. Acá el brócoli te caga a puteadas si la cagás y el tomatito te aplaude si la pegás.</p>
          </div>
          <button onClick={()=>setInicio(false)} style={{width:'100%', marginTop:16, padding:14, borderRadius:16, border:'none', background:'#111827', color:'white', fontWeight:800, cursor:'pointer'}}>EMPEZAR JUEGO →</button>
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