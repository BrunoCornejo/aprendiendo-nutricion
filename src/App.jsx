import { useState, useEffect } from 'react';

const preguntas = [
  {
    pregunta: "¿La banana de noche engorda?",
    opciones: ["Sí, después de las 18 se hace alfajor", "No, es mito", "Solo si la mirás feo"],
    correcta: 1,
    correctaTxt: "¡Al fin una! No, no engorda de noche. Lo que engorda es comer como si no hubiera mañana.",
    incorrectaTxt: "¿En serio? ¿La banana tiene reloj? ¡Deja de creer en TikTok y comé la banana tranquilo!"
  },
  {
    pregunta: "¿El agua con limón quema grasa?",
    opciones: ["Obvio, es magia", "No, es agua con gusto a limón", "Sí, pero tiene que ser de limón caro"],
    correcta: 1,
    correctaTxt: "¡Bravo! Es solo agua. No es poción mágica de Harry Potter.",
    incorrectaTxt: "¡No! ¡Si quemara grasa ya seríamos todos flacos tomando limonada! ¡Es agua, nada más!"
  },
  {
    pregunta: "¿Hay que dejar el pan?",
    opciones: ["Sí, el pan es el demonio", "No, con moderación se puede", "Solo si es lunes"],
    correcta: 1,
    correctaTxt: "¡Exacto! El problema no es el pan, es comerte la panadería entera.",
    incorrectaTxt: "¡Deja de satanizar el pan! ¡El pan no te hizo nada! ¡El problema sos vos con 3 kilos de pan por día!"
  }
];

export default function App() {
  const [actual, setActual] = useState(0);
  const [puntos, setPuntos] = useState(0);
  const [mostrarFeedback, setMostrarFeedback] = useState(false);
  const [esCorrecta, setEsCorrecta] = useState(false);
  const [textoFeedback, setTextoFeedback] = useState("");

  useEffect(() => {
    const cargarVoces = () => window.speechSynthesis.getVoices();
    cargarVoces();
    window.speechSynthesis.onvoiceschanged = cargarVoces;
    setTimeout(cargarVoces, 300);
  }, []);

  const hablar = (texto, enojado = false) => {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = 'es-AR';
    u.rate = enojado ? 1.0 : 0.88;
    u.pitch = enojado ? 0.85 : 1.15;
    u.volume = 1;
    const voces = window.speechSynthesis.getVoices();
    const vozHumana =
      voces.find(v => v.name.includes('Google') && v.lang.includes('es-US')) ||
      voces.find(v => v.name.includes('Google') && v.lang.includes('es')) ||
      voces.find(v => v.name.includes('Sabina')) ||
      voces.find(v => v.lang === 'es-AR') ||
      voces.find(v => v.lang === 'es-MX') ||
      voces.find(v => v.lang.startsWith('es'));
    if (vozHumana) u.voice = vozHumana;
    window.speechSynthesis.speak(u);
  };

  const responder = (index) => {
    const correcta = index === preguntas[actual].correcta;
    setEsCorrecta(correcta);
    setMostrarFeedback(true);
    if (correcta) {
      setPuntos(p => p + 10);
      setTextoFeedback(preguntas[actual].correctaTxt);
      hablar(preguntas[actual].correctaTxt, false);
    } else {
      setPuntos(p => p - 5);
      setTextoFeedback(preguntas[actual].incorrectaTxt);
      hablar(preguntas[actual].incorrectaTxt, true);
    }
  };

  const siguiente = () => {
    window.speechSynthesis.cancel();
    if (actual < preguntas.length - 1) {
      setActual(a => a + 1);
      setMostrarFeedback(false);
    } else {
      hablar(`Terminaste. Hiciste ${puntos} puntos. ${puntos > 15 ? 'Zafaste.' : 'Un desastre.'}`, puntos < 15);
      setActual(0);
      setPuntos(0);
      setMostrarFeedback(false);
    }
  };

  const q = preguntas[actual];

  return (
    <div style={{ minHeight: '100vh', background: '#fff0f5', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ background: 'white', padding: '30px', borderRadius: '20px', maxWidth: '500px', width: '100%', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', color: '#333' }}>
          <span>🍎 🥦 🍌 {actual + 1} / {preguntas.length}</span>
          <span style={{ color: puntos < 0 ? 'red' : '#4caf50' }}>Puntos: {puntos}</span>
        </div>
        <h2 style={{ textAlign: 'center', color: '#333', marginTop: '20px' }}>{q.pregunta}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
          {q.opciones.map((op, i) => (
            <button key={i} onClick={() => !mostrarFeedback && responder(i)} disabled={mostrarFeedback}
              style={{ padding: '12px', borderRadius: '10px', border: '2px solid #ffc2d1', background: mostrarFeedback ? (i === q.correcta ? '#d4edda' : '#f8d7da') : 'white', cursor: 'pointer', fontSize: '16px' }}>
              {op}
            </button>
          ))}
        </div>
        {mostrarFeedback && (
          <div style={{ marginTop: '20px', background: esCorrecta ? '#e8f5e9' : '#fce4ec', padding: '15px', borderRadius: '10px', textAlign: 'center', border: `2px solid ${esCorrecta ? '#4caf50' : '#ff1744'}` }}>
            <p style={{ fontWeight: 'bold', color: esCorrecta ? 'green' : '#c62828' }}>{textoFeedback}</p>
            <button onClick={siguiente} style={{ marginTop: '10px', background: esCorrecta ? '#4caf50' : '#ff1744', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>
              SIGUIENTE
            </button>
          </div>
        )}
      </div>
    </div>
  );
}