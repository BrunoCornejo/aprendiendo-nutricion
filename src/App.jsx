import { useState, useEffect } from 'react'

const BANCO = [
  { q: "¿La banana de noche engorda?", opciones: [
    {t:"Sí después de las 18", r:"¡¿SOS PELOTUDO?! ¿LA BANANA TIENE RELOJ PULSERA AHORA? ¿SE TRANSFORMA EN GRASA DESPUÉS DE LAS 6? ¡NO DIGAS BOLUDECES, IGNORANTE!", ok:false},
    {t:"No, es mito", r:"¡BIEN CARAJO! ¡AL FIN UNA NEURONA TE FUNCIONÓ! ¡LA BANANA NO TIENE ALARMA, NO ENGORDA DE NOCHE, PELOTUDO QUE APRENDISTE ALGO!", ok:true},
    {t:"Solo si está madura", r:"¡¿QUE MIERDA DECIS?! ¿AHORA LA BANANA TIENE DETECTOR DE MANCHAS? ¡MADURA O VERDE ES LO MISMO, NO SEAS BURRO!", ok:false}
  ]},
  { q: "¿La keto quema grasa por magia?", opciones: [
    {t:"Sí, es mágica", r:"¡¿MÁGICA?! ¡¿SOS HARRY POTTER AHORA?! ¡KETO NO TIENE VARITA, PELOTUDO! ¡BAJÁS PORQUE COMÉS MENOS, NO POR MAGIA!", ok:false},
    {t:"No, bajas por déficit", r:"¡BIEN LA CONCHA DE TU MADRE! ¡POR FIN! ¡KETO SIRVE PORQUE TE SACA EL HAMBRE Y COMÉS MENOS, NO PORQUE LA PALTA SEA MÁGICA, GENIO!", ok:true},
    {t:"Solo si comes panceta", r:"¡¿SOLO PANCETA?! ¡¿TE CREÉS QUE LA PANCETA ES QUEMA GRASA?! ¡SOS UN BURRO, LA PANCETA TIENE 500 CALORÍAS, IDIOTA!", ok:false}
  ]},
  { q: "¿Cuánta proteína si entrenás?", opciones: [
    {t:"0.8g x kg si no entrenás", r:"¡¿0.8?! ¡ESO ES PARA TU ABUELA QUE MIRA LA NOVELA, NO PARA VOS QUE ENTRENÁS! ¡TE VA A FALTAR PROTEÍNA, BURRO!", ok:false},
    {t:"1.6 a 2.2g x kg", r:"¡EXACTO, LA PUTA MADRE! ¡1.6 A 2.2! ¡NO 10 KILOS, PELOTUDO! ¡ASÍ SE HACE, BIEN! ¡POR FIN NO SOS UN INÚTIL!", ok:true},
    {t:"5g x kg", r:"¡¿5 GRAMOS?! ¡¿QUERÉS QUE ORINES PROTEÍNA Y TE EXPLOTEN LOS RIÑONES, ASESINO?! ¡NO SEAS ANIMAL!", ok:false}
  ]},
  { q: "¿El ayuno te acelera el metabolismo x10?", opciones: [
    {t:"Sí, es turbo", r:"¡¿TURBO?! ¡¿SOS UN AUTO AHORA?! ¡EL AYUNO NO ES TURBO, PELOTUDO! ¡NO TE ACELERA NADA, SOLO TE HACE COMER MENOS!", ok:false},
    {t:"No, solo ayuda a comer menos", r:"¡BIEN CARAJO! ¡POR FIN! ¡EL AYUNO ES UNA HERRAMIENTA PARA NO VIVIR PICOTEANDO! ¡NO QUEMA GRASA SOLO, GENIO!", ok:true},
    {t:"Te deja sin músculo en 2hs", r:"¡¿EN 2 HORAS?! ¡¿SOS DE GELATINA?! ¡NO PERDÉS MÚSCULO POR NO COMER 16 HORAS, EXAGERADO DE MIERDA!", ok:false}
  ]},
  { q: "¿Déficit para bajar de peso?", opciones: [
    {t:"-1000 kcal, a sufrir", r:"¡¿-1000?! ¡¿QUERÉS MORIRTE DE HAMBRE Y REBOTAR PEOR QUE UNA PELOTA, PELOTUDO?! ¡ASÍ PERDÉS MÚSCULO, NO GRASA, BURRO!", ok:false},
    {t:"-300 a -500 kcal", r:"¡ESO CARAJO! ¡-300 A -500! ¡ASÍ BAJÁS SIN MORIRTE Y SIN REBOTE! ¡POR FIN PENSÁS, NO SOS TAN BURRO!", ok:true},
    {t:"Comer aire", r:"¡¿AIRE?! ¡¿SOS PLANTA AHORA?! ¡HACÉS FOTOSÍNTESIS, IDIOTA?! ¡COMÉ COMO LA GENTE, ANIMAL!", ok:false}
  ]},
  { q: "¿La fruta engorda por el azúcar?", opciones: [
    {t:"Sí, es igual que una gaseosa", r:"¡¿IGUAL QUE UNA GASEOSA?! ¡¿SOS PELOTUDO?! ¡UNA MANZANA NO ES UNA COCA, TIENE FIBRA Y TE LLENA! ¡NO SEAS BURRO!", ok:false},
    {t:"No, nadie engordó por fruta", r:"¡BIEN, LA PUTA QUE TE PARIÓ! ¡NADIE SE HIZO OBESO POR COMER MANZANAS! ¡DEJÁ DE TENERLE MIEDO A LA FRUTA, IGNORANTE!", ok:true},
    {t:"Solo de noche engorda", r:"¡¿DE NOCHE OTRA VEZ?! ¡¿LA FRUTA TIENE HORARIO?! ¡NO, PELOTUDO! ¡DE NOCHE NI DE DÍA ENGORDA POR SÍ SOLA!", ok:false}
  ]},
  { q: "¿Carbohidratos de noche engordan más?", opciones: [
    {t:"Sí, se hacen grasa directo", r:"¡¿SE HACEN GRASA?! ¡¿TU CUERPO TIENE RELOJ Y A LAS 22HS DICE 'A GRASA TODO'?! ¡NO DIGAS BOLUDECES, IGNORANTE!", ok:false},
    {t:"No, tu cuerpo no tiene reloj", r:"¡BIEN CARAJO! ¡TU CUERPO NO TIENE RELOJ! ¡ENGORDÁS SI TE PASÁS DE CALORÍAS, NO POR COMER A LAS 22HS, GENIO!", ok:true},
    {t:"Solo si es pan", r:"¡¿SOLO PAN?! ¡¿EL PAN TIENE ALARMA?! ¡NO, BURRO! ¡PAN, ARROZ O PAPA ES LO MISMO, ES EL TOTAL DEL DÍA!", ok:false}
  ]},
  { q: "¿La proteína te rompe los riñones si estás sano?", opciones: [
    {t:"Sí, te destruye", r:"¡¿TE DESTRUYE?! ¡¿SOS DE PAPEL?! ¡SI ESTÁS SANO 2.2G NO TE HACE NADA! ¡ESO ES MITO DE TU TÍA, PELOTUDO!", ok:false},
    {t:"No, en gente sana no", r:"¡EXACTO! ¡EN GENTE SANA NO PASA NADA! ¡DEJÁ DE REPETIR MITOS DE FACEBOOK, BURRO QUE APRENDISTE ALGO!", ok:true},
    {t:"Solo la whey hace mal", r:"¡¿SOLO LA WHEY?! ¡¿LA WHEY ES VENENO Y EL BIFE NO?! ¡SON LO MISMO, PROTEÍNA, IGNORANTE! ¡NO SEAS BURRO!", ok:false}
  ]},
  { q: "¿Necesitás 6 comidas para acelerar metabolismo?", opciones: [
    {t:"Sí, cada 2 horas", r:"¡¿CADA 2 HORAS?! ¡¿SOS UN BEBÉ?! ¡TU METABOLISMO NO ES UN FOGÓN QUE SE APAGA, PELOTUDO! ¡COMÉ 3-4 VECES BIEN Y LISTO!", ok:false},
    {t:"No, importa el total del día", r:"¡BIEN, POR FIN! ¡IMPORTA EL TOTAL DEL DÍA, NO CUÁNTAS VECES COMÉS! ¡NO ERA TAN DIFÍCIL, ANIMAL!", ok:true},
    {t:"Si no comes catabolizás", r:"¡¿CATABOLIZÁS?! ¡¿EN 3 HORAS?! ¡NO SOS DE AZÚCAR, NO TE DERRETÍS! ¡NO PERDÉS MÚSCULO POR ESTAR 4HS SIN COMER, EXAGERADO!", ok:false}
  ]},
  { q: "¿Agua con limón en ayunas quema grasa?", opciones: [
    {t:"Sí, derrite todo", r:"¡¿DERRITE?! ¡¿SOS UNA VELA?! ¡ES AGUA CON GUSTO A LIMÓN, PELOTUDO! ¡NO HAY BEBIDA QUE QUEME GRASA, IGNORANTE!", ok:false},
    {t:"No, es agua con limón", r:"¡BIEN CARAJO! ¡ES AGUA CON GUSTO A LIMÓN! ¡TE HIDRATA, NO TE DERRITE! ¡POR FIN UNA NEURONA!", ok:true},
    {t:"Solo si es tibia", r:"¡¿TIBIA?! ¡¿AHORA LA TEMPERATURA QUEMA GRASA?! ¡NO, BURRO! ¡FRÍA, TIBIA O CALIENTE ES AGUA IGUAL!", ok:false}
  ]},
  // === TODO SUPLEMENTOS - NUEVO ===
  { q: "¿Creatina: te hincha como globo?", opciones: [
    {t:"Sí, te pone gordo", r:"¡¿GORDO?! ¡¿SOS PELOTUDO?! ¡TE RETIENE AGUA ADENTRO DEL MÚSCULO, NO EN LA PANZA! ¡TE VES MÁS GRANDE, NO GORDO, BURRO!", ok:false},
    {t:"No, es intracelular, te ves más grande", r:"¡BIEN, LA CONCHA DE TU MADRE! ¡INTRACELULAR! ¡TE DA MÁS FUERZA Y VOLUMEN! ¡NO ES RETENCIÓN DE TOBILLOS, GENIO!", ok:true},
    {t:"Es esteroide", r:"¡¿ESTEROIDE?! ¡¿SOS TARADO?! ¡CREATINA ES LO MÁS ESTUDIADO DEL MUNDO Y ES NATURAL! ¡NO ES ESTEROIDE, IGNORANTE!", ok:false}
  ]},
  { q: "¿Whey protein: es obligatoria?", opciones: [
    {t:"Sí, sin whey no crecés", r:"¡¿OBLIGATORIA?! ¡¿SOS COMISIONISTA DE WHEY?! ¡ES POLVO DE LECHE, PELOTUDO! ¡SI LLEGÁS A TU PROTEÍNA CON COMIDA NO LA NECESITÁS, BURRO!", ok:false},
    {t:"No, es solo comida en polvo", r:"¡BIEN CARAJO! ¡ES COMIDA EN POLVO! ¡TE SALVA SI NO LLEGÁS, NO ES MÁGICA! ¡POR FIN ENTENDISTE, NO SOS TAN INÚTIL!", ok:true},
    {t:"Solo si sos vegano", r:"¡¿SOLO VEGANO?! ¡¿EL CARNÍVORO NO PUEDE?! ¡CUALQUIERA LA PUEDE USAR, ES PROTEÍNA DE LECHE, ANIMAL! ¡NO ES EXCLUSIVA!", ok:false}
  ]},
  { q: "¿BCAA sirven si ya tomás whey?", opciones: [
    {t:"Sí, son clave", r:"¡¿CLAVE?! ¡¿SOS MILLONARIO?! ¡SI YA TOMÁS WHEY O COMÉS BIEN, LOS BCAA SON PLATA TIRADA! ¡LA WHEY YA TIENE BCAA, PELOTUDO!", ok:false},
    {t:"No, es plata tirada", r:"¡BIEN, POR FIN! ¡SI COMÉS PROTEÍNA BIEN, LOS BCAA NO SIRVEN PARA UNA MIERDA! ¡NO GASTES AL PEDO, GENIO!", ok:true},
    {t:"Solo intra entreno", r:"¡¿INTRA?! ¡¿TE CREÉS PRO?! ¡INTRA ENTREN0 NO TE VA A SALVAR SI COMÉS COMO EL ORTO TODO EL DÍA, BURRO!", ok:false}
  ]},
  { q: "¿L-carnitina quema grasa?", opciones: [
    {t:"Sí, derrite grasa", r:"¡¿DERRITE?! ¡¿SOS MICROONDAS?! ¡L-CARNITINA NO QUEMA UNA MIERDA SI NO HAY DÉFICIT! ¡ES VERSO PARA VENDERTE, PELOTUDO!", ok:false},
    {t:"No, sin déficit no sirve", r:"¡EXACTO! ¡SIN DÉFICIT NO QUEMA NADA! ¡NO GASTES 10 LUCAS EN UNA MIERDA QUE NO HACE NADA, GENIO!", ok:true},
    {t:"Solo en ayunas", r:"¡¿EN AYUNAS?! ¡¿AHORA LA CARNITINA TIENE RELOJ?! ¡NO, BURRO! ¡EN AYUNAS O NO, SIN DÉFICIT NO SIRVE!", ok:false}
  ]},
  { q: "¿Pre-entreno te da músculos?", opciones: [
    {t:"Sí, te pone gigante", r:"¡¿GIGANTE?! ¡¿SOS PELOTUDO?! ¡EL PRE ES CAFEÍNA CON COLORANTE! ¡TE DA ENERGÍA, NO MÚSCULOS! ¡MÚSCULOS CON COMIDA Y PESAS, BURRO!", ok:false},
    {t:"No, solo te da energía", r:"¡BIEN, LA PUTA MADRE! ¡SOLO ENERGÍA Y ENFOQUE! ¡NO TE HACE CRECER SOLO, GENIO! ¡TENÉS QUE ENTRENAR!", ok:true},
    {t:"Si no tomás no rendís", r:"¡¿NO RENDÍS?! ¡¿SOS DEPENDIENTE?! ¡SI NO PODÉS ENTRENAR SIN PRE, TENÉS UN PROBLEMA, ADICTO DE MIERDA!", ok:false}
  ]},
  { q: "¿Glutamina para no enfermarte?", opciones: [
    {t:"Sí, clave para inmunidad", r:"¡¿CLAVE?! ¡¿SOS MÉDICO AHORA?! ¡SI COMÉS BIEN NO NECESITÁS GLUTAMINA, PELOTUDO! ¡ES AL PEDO PARA EL 99% DE LA GENTE!", ok:false},
    {t:"No, si comes bien no sirve", r:"¡BIEN CARAJO! ¡SI COMÉS PROTEÍNA SUFICIENTE YA TENÉS GLUTAMINA DE SOBRA! ¡NO TIRES PLATA, BURRO QUE APRENDISTE!", ok:true},
    {t:"Solo veganos", r:"¡¿SOLO VEGANOS?! ¡¿LA GLUTAMINA TIENE DNI?! ¡NO SIRVE PARA CASI NADIE, VEGANO O NO, ANIMAL!", ok:false}
  ]},
  { q: "¿Colágeno para articulaciones y piel?", opciones: [
    {t:"Sí, te deja de 20 años", r:"¡¿DE 20 AÑOS?! ¡¿SOS CREMA ANTI EDAD AHORA?! ¡EL COLÁGENO ES PROTEÍNA BERRETA, NO TE VA A DEJAR JOVEN, PELOTUDO!", ok:false},
    {t:"Es proteína incompleta, no es mágico", r:"¡BIEN, POR FIN! ¡ES PROTEÍNA DE BAJA CALIDAD! ¡PARA PIEL Y ARTICULACIONES COMÉ BIEN Y TOMÁ COLÁGENO SI QUERÉS, PERO NO ES MAGIA, GENIO!", ok:true},
    {t:"Solo si es hidrolizado", r:"¡¿HIDROLIZADO?! ¡¿TE CREÉS QUÍMICO?! ¡HIDROLIZADO O NO, SIGUE SIENDO PROTEÍNA INCOMPLETA, BURRO!", ok:false}
  ]},
  { q: "¿Multivitamínico si comes como el orto?", opciones: [
    {t:"Sí, te salva", r:"¡¿TE SALVA?! ¡¿SOS PELOTUDO?! ¡UN MULTIVITAMÍNICO NO ARREGLA QUE COMAS PIZZA Y COCA TODO EL DÍA, BURRO! ¡COMÉ BIEN PRIMERO!", ok:false},
    {t:"No, primero comé bien", r:"¡BIEN, LA CONCHA DE TU MADRE! ¡PRIMERO COMIDA DE VERDAD! ¡EL MULTI ES UN SEGURO, NO UN PARCHE PARA COMER MAL, GENIO!", ok:true},
    {t:"Todos necesitan sí o sí", r:"¡¿TODOS?! ¡¿SOS VENDEDOR?! ¡SI COMÉS VARIADO NO LO NECESITÁS, PELOTUDO! ¡NO VENDAS HUMO!", ok:false}
  ]},
  { q: "¿Omega 3: para qué sirve?", opciones: [
    {t:"Para quemar grasa", r:"¡¿QUEMAR GRASA?! ¡¿EL OMEGA 3 ES SOPLETE?! ¡NO QUEMA GRASA, PELOTUDO! ¡ES PARA INFLAMACIÓN Y CORAZÓN, NO PARA ADELGAZAR!", ok:false},
    {t:"Antiinflamatorio y corazón", r:"¡BIEN CARAJO! ¡ANTIINFLAMATORIO Y CORAZÓN! ¡NO ES QUEMA GRASA, GENIO! ¡POR FIN LEÉS ALGO!", ok:true},
    {t:"Para volumen", r:"¡¿VOLUMEN?! ¡¿CON ACEITE DE PESCADO?! ¡NO, BURRO! ¡PARA VOLUMEN COMÉ MÁS, NO TOMES OMEGA!", ok:false}
  ]},
  { q: "¿Caseína de noche es mejor que whey?", opciones: [
    {t:"Sí, mil veces mejor", r:"¡¿MIL VECES?! ¡¿SOS FANÁTICO?! ¡ES PROTEÍNA LENTA, NO MÁGICA, PELOTUDO! ¡SI TOMASTE WHEY A LA NOCHE TAMBIÉN SIRVE, BURRO!", ok:false},
    {t:"No, es solo más lenta", r:"¡BIEN, POR FIN! ¡ES MÁS LENTA Y LISTO! ¡NO TE VA A PONER GIGANTE POR TOMARLA DE NOCHE, GENIO! ¡PROTEÍNA ES PROTEÍNA!", ok:true},
    {t:"Solo si no comiste", r:"¡¿SOLO SI NO COMISTE?! ¡¿Y SI COMISTE QUÉ?! ¡SI COMISTE CARNE YA TENÉS PROTEÍNA LENTA, ANIMAL! ¡NO NECESITÁS POLVO!", ok:false}
  ]},
  { q: "¿Proteína: cuántos scoops por día?", opciones: [
    {t:"5 scoops mínimo", r:"¡¿5 SCOOPS?! ¡¿SOS DUEÑO DE LA FÁBRICA DE WHEY?! ¡CON 1 O 2 ALCANZA SI COMÉS BIEN, NO TE HACE FALTA VIVIR A POLVO, PELOTUDO!", ok:false},
    {t:"1 a 2 si no llegás con comida", r:"¡ESO CARAJO! ¡1 O 2 PARA COMPLETAR! ¡NO PARA REEMPLAZAR TODA LA COMIDA, GENIO! ¡COMÉ POLLO TAMBIÉN!", ok:true},
    {t:"Ninguno, es química", r:"¡¿QUÍMICA?! ¡¿LA LECHE ES QUÍMICA?! ¡ES LECHE EN POLVO, IGNORANTE! ¡NO ES ESTEROIDE, BURRO!", ok:false}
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