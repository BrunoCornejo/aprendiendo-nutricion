import { useState, useEffect } from 'react';

const BANCO = [
  { p: "¿La banana de noche engorda?", op: ["Sí, se hace alfajor", "No, es mito", "Solo si es par"], c: 1, ok: "¡Al fin una! No engorda de noche. Engorda comer como lima nueva.", mal: "¿La banana tiene reloj? ¡Comela tranquilo, che!" },
  { p: "¿El agua con limón quema grasa?", op: ["Sí, es magia", "No, es agua con limón", "Solo si es caro"], c: 1, ok: "¡Exacto! Es agua. No es poción de Harry Potter.", mal: "¡Si quemara grasa ya seríamos todos flacos tomando limonada!" },
  { p: "¿Hay que dejar el pan?", op: ["Sí, es el demonio", "No, con moderación", "Solo los lunes"], c: 1, ok: "¡Bien! El problema no es el pan, es comerte la panadería.", mal: "¡El pan no te hizo nada! ¡Basta de culparlo!" },
  { p: "¿El huevo hace mal?", op: ["Sí, uno al mes", "No, es super sano", "Solo la clara"], c: 1, ok: "¡Genio! El huevo es proteína pura.", mal: "¡Estamos en 2026! ¡El huevo ya fue perdonado!" },
  { p: "¿La palta engorda?", op: ["Sí, prohibida", "No, es grasa buena", "Solo si es grande"], c: 1, ok: "¡Bien! Es grasa buena, te hace bien al corazón.", mal: "¡No es lo mismo que una hamburguesa! ¡Es grasa buena!" },
  { p: "¿El jugo es igual que la fruta?", op: ["Sí, igual", "No, mejor la fruta", "El jugo es mejor"], c: 1, ok: "¡Perfecto! La fruta entera te llena y tiene fibra.", mal: "¡El jugo es azúcar sin fibra! ¡Comete la naranja entera!" },
  { p: "¿La papa engorda?", op: ["Sí, veneno", "No, si no la fríes", "Solo de noche"], c: 1, ok: "¡Eso! Hervida o al horno va de diez.", mal: "¡No engorda la papa! ¡Engorda la fuente de crema que le pones!" },
  { p: "¿Lo light es libre?", op: ["Sí, es light", "No, tiene calorías", "Sí, todo lo que quieras"], c: 1, ok: "¡Exacto! Light no es libre.", mal: "¡Light no es que podés comerte 10! ¡Ojo!" },
  { p: "¿Saltarse desayuno engorda?", op: ["Sí, el doble", "No, no pasa nada", "Solo lunes"], c: 1, ok: "¡Bien! Si no tenés hambre, no pasa nada.", mal: "¡No engordás por no desayunar! ¡Deja de sufrir al pedo!" },
  { p: "¿La miel es dietética?", op: ["Sí, no engorda", "No, es azúcar igual", "No tiene calorías"], c: 1, ok: "¡Muy bien! Es rica pero es azúcar igual.", mal: "¡Que sea de abeja no la hace dietética! ¡Es azúcar!" },
];

function mezclar(a) { return [...a].sort(() => Math.random() - 0.5); }

export default function App() {
  const [cola, setCola] = useState(() => mezclar(BANCO));
  const [i, setI] = useState(0);
  const [puntos, setPuntos] = useState(0);
  const [feedback, setFeedback] = useState(false);
  const [esCorrecta, setEsCorrecta] = useState(false);
  const [texto, setTexto] = useState("");
  const [hablando, setHablando] = useState(false);
  const [enojado, setEnojado] = useState(false);

  useEffect(() => {
    const cargar = () => window.speechSynthesis.getVoices();
    cargar();
    window.speechSynthesis.onvoiceschanged = cargar;
  }, []);

  const hablar = (t, esEnojado = false) => {
    window.speechSynthesis.cancel();
    setHablando(true);
    setEnojado(esEnojado);
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'es-AR';
    u.rate = esEnojado ? 0.95 : 0.88;
    u.pitch = esEnojado ? 0.7 : 1.25;
    const voces = window.speechSynthesis.getVoices();
    // ESTA ES LA VOZ MÁS HUMANA QUE EXISTE EN EL NAVEGADOR
    const vh = voces.find(v => v.name === 'Google español de EE. UU.') ||
               voces.find(v => v.name.includes('Google') && v.lang.includes('es-US')) ||
               voces.find(v => v.name.includes('Natural') && v.lang.includes('es')) ||
               voces.find(v => v.name.includes('Sabina')) ||
               voces.find(v => v.name.includes('Google') && v.lang.includes('es')) ||
               voces.find(v => v.lang === 'es-AR') ||
               voces.find(v => v.lang.startsWith('es'));
    if (vh) u.voice = vh;
    u.onend = () => setHablando(false);
    window.speechSynthesis.speak(u);
  };

  const responder = (idx) => {
    const q = cola[i];
    const ok = idx === q.c;
    setEsCorrecta(ok);
    setFeedback(true);
    if (ok) {
      setPuntos(p => p + 10);
      setTexto(q.ok);
      hablar(q.ok, false);
    } else {
      setPuntos(p => p - 5);
      setTexto(q.mal);
      hablar(q.mal, true);
    }
  };

  const siguiente = () => {
    window.speechSynthesis.cancel();
    setHablando(false);
    setFeedback(false);
    if (i + 1 >= cola.length) {
      setCola(mezclar(BANCO));
      setI(0);
    } else setI(i + 1);
  };

  const q = cola[i];

  return (
    <div style={{ minHeight: '100vh', background: '#fff0f5', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '15px', fontFamily: 'Fredoka, sans-serif' }}>
      <style>{`
        @keyframes flotar { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes hablar { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(0.3)} }
        .verdura { animation: flotar 2.5s ease-in-out infinite; }
        .boca-hablando { animation: hablar 0.15s infinite; }
      `}</style>

      <div style={{ background: 'white', padding: '25px', borderRadius: '25px', maxWidth: '420px', width: '100%', boxShadow: '0 15px 35px rgba(0,0,0,0.1)', textAlign: 'center' }}>
        
        {/* VERDURAS CON CARA */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '10px' }}>
          {/* BROCOLI */}
          <div className="verdura" style={{ width: '70px', height: '70px', background: '#4caf50', borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', border: enojado && hablando ? '3px solid red' : '3px solid #388e3c' }}>
            <div style={{ position: 'absolute', top: '18px', display: 'flex', gap: '12px' }}>
              <div style={{ width: '8px', height: '8px', background: 'black', borderRadius: '50%' }}></div>
              <div style={{ width: '8px', height: '8px', background: 'black', borderRadius: '50%' }}></div>
            </div>
            <div className={hablando ? 'boca-hablando' : ''} style={{ position: 'absolute', top: '38px', width: enojado ? '22px' : '14px', height: enojado ? '6px' : '10px', background: enojado ? '#b71c1c' : '#3e2723', borderRadius: enojado ? '2px' : '0 0 10px 10px', transformOrigin: 'center' }}></div>
            <div style={{ position: 'absolute', bottom: '-8px', width: '12px', height: '15px', background: '#8bc34a', borderRadius: '3px' }}></div>
          </div>

          {/* ZANAHORIA */}
          <div className="verdura" style={{ width: '50px', height: '70px', background: '#ff9800', borderRadius: '50% 50% 50% 50% / 20% 20% 80% 80%', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', animationDelay: '0.5s', border: !enojado && hablando ? '3px solid #ff5722' : '3px solid #ef6c00' }}>
            <div style={{ position: 'absolute', top: '20px', display: 'flex', gap: '10px' }}>
              <div style={{ width: '6px', height: '6px', background: 'black', borderRadius: '50%' }}></div>
              <div style={{ width: '6px', height: '6px', background: 'black', borderRadius: '50%' }}></div>
            </div>
            <div className={hablando ? 'boca-hablando' : ''} style={{ position: 'absolute', top: '35px', width: '10px', height: '8px', background: '#3e2723', borderRadius: '0 0 10px 10px' }}></div>
            <div style={{ position: 'absolute', top: '-10px', fontSize: '20px' }}>🌿</div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '14px' }}>
          <span>🥦 INFINITO</span>
          <span style={{ background: puntos < 0 ? '#ffcdd2' : '#c8e6c9', padding: '4px 10px', borderRadius: '20px', color: puntos < 0 ? '#c62828' : '#2e7d32' }}>⭐ {puntos} pts</span>
        </div>

        <h2 style={{ marginTop: '15px', color: '#333', minHeight: '55px' }}>{q.p}</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px' }}>
          {q.op.map((op, idx) => (
            <button key={idx} onClick={() => !feedback && responder(idx)} disabled={feedback}
              style={{ padding: '13px', borderRadius: '12px', border: '2px solid #ffc2d1', background: feedback ? (idx === q.c ? '#d4edda' : '#f8d7da') : 'white', cursor: 'pointer', fontSize: '15px', fontWeight: '500' }}>
              {op}
            </button>
          ))}
        </div>

        {feedback && (
          <div style={{ marginTop: '18px', background: esCorrecta ? '#e8f5e9' : '#fce4ec', padding: '14px', borderRadius: '14px', border: `2px solid ${esCorrecta ? '#4caf50' : '#ff1744'}` }}>
            <p style={{ fontWeight: 'bold', color: esCorrecta ? '#2e7d32' : '#c62828', margin: 0 }}>{texto}</p>
            <button onClick={siguiente} style={{ marginTop: '12px', background: esCorrecta ? '#4caf50' : '#ff1744', color: 'white', border: 'none', padding: '12px 28px', borderRadius: '25px', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px' }}>
              SIGUIENTE ➡️
            </button>
          </div>
        )}
        <p style={{ fontSize: '11px', color: '#bbb', marginTop: '12px' }}>Usá Chrome en el celu para voz 100% humana</p>
      </div>
    </div>
  );
}