import { useState, useEffect, useRef } from 'react'

const VEGETALES = [
  { emoji: '🥦', nombre: 'Brócoli', cara: '😎' },
  { emoji: '🍅', nombre: 'Tomatito', cara: '🤨' },
  { emoji: '🥕', nombre: 'Zanahoria', cara: '😏' },
  { emoji: '🍆', nombre: 'Berenjena', cara: '🫠' },
]

const PREGUNTAS_BASE = [
  { q: "¿Cuántas calorías tiene un alfajor?", a: "Mirá, si te lo comes pensando en calorías, ya cagaste. Tiene como 300, pero ¿a quién le importa? Es un alfajor, disfrutalo y dejá de romper las bolas contando calorías.", nutrientes: "Azúcar, harina, y felicidad." },
  { q: "¿La palta engorda?", a: "¿Engorda? La puta madre, otra vez con lo mismo. La palta tiene grasa buena, no es que te vas a convertir en palta. Comete media y dejá de preguntar boludeces.", nutrientes: "Grasa buena, potasio, te hace bien." },
  { q: "¿Es mejor comer de noche o de día?", a: "Dale, ¿en serio? El cuerpo no tiene reloj que dice 'uy son las 10pm, ahora todo engorda'. Si tenés hambre, comé. Si no, no. No es tan difícil, che.", nutrientes: "Depende de vos, no de la hora." },
  { q: "¿Cuánta agua tengo que tomar?", a: "La que tengas sed, no hay un número mágico, la concha de la lora. No sos un cactus con calculadora. Si tenés la boca seca, tomá agua. Fin.", nutrientes: "Agua, H2O, lo que toma la gente normal." },
]

function generarPreguntaAleatoria() {
  const alimentos = ["milanesa", "empanada", "asado", "mate", "fernet", "choripán", "pizza", "hamburguesa", "ensalada", "sushi", "tacos", "papas fritas"]
  const dudas = ["engorda", "es sana", "cuántas calorías tiene", "me hace mal si como de noche", "cuántas puedo comer", "es mejor que", "me ayuda a bajar de peso"]
  const alimento = alimentos[Math.floor(Math.random() * alimentos.length)]
  const duda = dudas[Math.floor(Math.random() * dudas.length)]
  
  return {
    q: `¿La ${alimento} ${duda}?`,
    a: `Uff, otra vez con la ${alimento}. Mirá, si te gusta la ${alimento}, cometela. Si te cae mal, no. ¿Para qué carajo querés que te haga una tesis? Tiene nutrientes, tiene calorías, como todo en la vida. Dejá de sobrepensar y comé como gente normal, la puta madre.`,
    nutrientes: `Tiene de todo un poco. No te vas a morir por una ${alimento}.`
  }
}

export default function App() {
  const [preguntaActual, setPreguntaActual] = useState(PREGUNTAS_BASE[0])
  const [posiciones, setPosiciones] = useState(VEGETALES.map(() => ({ x: Math.random() * 80, y: Math.random() * 60 })))
  const [hablando, setHablando] = useState(null)
  const synthRef = useRef(window.speechSynthesis)

  useEffect(() => {
    const interval = setInterval(() => {
      setPosiciones(prev => prev.map(p => ({
        x: Math.max(0, Math.min(90, p.x + (Math.random() - 0.5) * 10)),
        y: Math.max(0, Math.min(80, p.y + (Math.random() - 0.5) * 5))
      })))
    }, 800)
    return () => clearInterval(interval)
  }, [])

  const hablar = (texto, index) => {
    synthRef.current.cancel()
    const utterance = new SpeechSynthesisUtterance(texto)
    utterance.lang = 'es-AR'
    utterance.rate = 1.1
    utterance.pitch = 0.9
    setHablando(index)
    utterance.onend = () => setHablando(null)
    synthRef.current.speak(utterance)
  }

  const siguientePregunta = () => {
    const nueva = Math.random() > 0.3 ? generarPreguntaAleatoria() : PREGUNTAS_BASE[Math.floor(Math.random() * PREGUNTAS_BASE.length)]
    setPreguntaActual(nueva)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#fef9e7', padding: '20px', fontFamily: 'system-ui', position: 'relative', overflow: 'hidden' }}>
      <h1 style={{ textAlign: 'center' }}>🥦 Aprendiendo Nutrición con Vegetales que te putean 🍅</h1>
      
      <div style={{ position: 'relative', height: '300px', border: '3px dashed #4caf50', borderRadius: '20px', margin: '20px 0', background: 'white' }}>
        {VEGETALES.map((v, i) => (
          <div key={i} 
            onClick={() => hablar(preguntaActual.a, i)}
            style={{ 
              position: 'absolute', 
              left: `${posiciones[i].x}%`, 
              top: `${posiciones[i].y}%`,
              fontSize: '50px',
              cursor: 'pointer',
              transition: 'all 0.8s ease-in-out',
              transform: hablando === i ? 'scale(1.3)' : 'scale(1)',
              textAlign: 'center',
              userSelect: 'none'
            }}>
            <div style={{ position: 'relative' }}>
              <span>{v.emoji}</span>
              <span style={{ position: 'absolute', top: '-5px', right: '-10px', fontSize: '20px' }}>{hablando === i ? '🗣️' : v.cara}</span>
            </div>
            <div style={{ fontSize: '12px', background: 'black', color: 'white', borderRadius: '10px', padding: '2px 6px' }}>{v.nombre}</div>
            <div style={{ width: '8px', height: '15px', background: '#795548', margin: '0 auto', borderRadius: '0 0 5px 5px' }}></div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
              <div style={{ width: '10px', height: '3px', background: '#795548' }}></div>
              <div style={{ width: '10px', height: '3px', background: '#795548' }}></div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: 'white', padding: '20px', borderRadius: '20px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', maxWidth: '600px', margin: '0 auto' }}>
        <h2>❓ {preguntaActual.q}</h2>
        <p><b>Respuesta:</b> {preguntaActual.a}</p>
        <p style={{ color: '#4caf50' }}><b>🍽️ Nutrientes:</b> {preguntaActual.nutrientes}</p>
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
          <button onClick={() => hablar(preguntaActual.a, 0)} style={{ flex: 1, padding: '12px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '10px', fontSize: '16px', cursor: 'pointer' }}>🔊 Que me putee el vegetal</button>
          <button onClick={siguientePregunta} style={{ flex: 1, padding: '12px', background: '#ff9800', color: 'white', border: 'none', borderRadius: '10px', fontSize: '16px', cursor: 'pointer' }}>➡️ Otra pregunta infinita</button>
        </div>
        <p style={{ textAlign: 'center', fontSize: '12px', marginTop: '10px', color: '#888' }}>Tocá cualquier vegetal, se mueven solos con cara, cuerpo, brazos y patitas. Preguntas infinitas, siempre distintas.</p>
      </div>
    </div>
  )
}