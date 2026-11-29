import { useState, useEffect } from 'react';

const BANCO_PREGUNTAS = [
  { p: "¿La banana de noche engorda?", op: ["Sí, se hace alfajor", "No, es mito", "Solo si es par"], c: 1, ok: "¡Al fin! No engorda de noche. Engorda comer como lima nueva.", mal: "¿La banana tiene reloj? ¡Comela tranquilo!" },
  { p: "¿El agua con limón quema grasa?", op: ["Sí, es magia", "No, es agua con limón", "Solo si es de limón caro"], c: 1, ok: "¡Exacto! Es agua. No es poción de Harry Potter.", mal: "¡Si quemara grasa todos seríamos flacos tomando limonada!" },
  { p: "¿Hay que dejar el pan?", op: ["Sí, es el demonio", "No, con moderación", "Solo los lunes"], c: 1, ok: "¡Bien! El problema no es el pan, es comerte la panadería.", mal: "¡El pan no te hizo nada! ¡Deja de culparlo!" },
  { p: "¿Comer huevo sube el colesterol malísimo?", op: ["Sí, uno por mes nomás", "No, podés comerlo tranquilo", "Solo la clara"], c: 1, ok: "¡Muy bien! El huevo es un super alimento.", mal: "¡Estamos en 2026! ¡El huevo ya fue perdonado hace años!" },
  { p: "¿La palta engorda mucho?", op: ["Sí, prohibida", "No, es grasa buena", "Solo si es grande"], c: 1, ok: "¡Correcto! Es grasa buena, te hace bien.", mal: "¡No! ¡Es grasa buena! ¡No es lo mismo que una hamburguesa!" },
  { p: "¿Tomar agua con comida engorda?", op: ["Sí, te infla", "No, es otro mito", "Solo si es con gas"], c: 1, ok: "¡Obvio que no! Tomá agua tranquilo.", mal: "¿Cómo va a engordar el agua? ¡Tiene cero calorías!" },
  { p: "¿El azúcar moreno es más sano?", op: ["Sí, mucho más", "No, es lo mismo", "Tiene menos calorías"], c: 1, ok: "¡Exacto! Es azúcar igual, solo con otro color.", mal: "¡Es azúcar igual! ¡Te vendieron humo con el color!" },
  { p: "¿Hay que comer cada 3 horas para acelerar metabolismo?", op: ["Sí, si no se para", "No, es mito", "Solo si tenés hambre"], c: 1, ok: "¡Bien! Comé cuando tenés hambre, no por reloj.", mal: "¡Tu metabolismo no es un Tamagotchi que se apaga!" },
  { p: "¿La papa engorda?", op: ["Sí, es veneno", "No, si no la fríes", "Solo de noche"], c: 1, ok: "¡Perfecto! La papa hervida o al horno va re bien.", mal: "¡La papa no engorda, engorda la fuente de crema que le pones!" },
  { p: "¿Los productos light se pueden comer libre?", op: ["Sí, son light", "No, tienen calorías igual", "Sí, pero solo light"], c: 1, ok: "¡Eso! Light no es sin calorías.", mal: "¡Light no significa que podés comerte 10! ¡Tiene calorías igual!" },
  { p: "¿El jugo de naranja es igual que la fruta?", op: ["Sí, es lo mismo", "No, mejor la fruta entera", "El jugo es mejor"], c: 1, ok: "¡Genio! La fruta entera tiene fibra y te llena más.", mal: "¡No! ¡El jugo es azúcar puro sin fibra! ¡Comé la naranja!" },
  { p: "¿Saltarse el desayuno engorda?", op: ["Sí, engordás el doble", "No, no pasa nada", "Solo si lo saltás los lunes"], c: 1, ok: "¡Bien! Si no tenés hambre no pasa nada.", mal: "¡No engordás por no desayunar! ¡Deja de sufrir!" },
  { p: "¿Comer después de entrenar engorda?", op: ["Sí, todo lo que comas", "No, es cuando más necesitas", "Solo proteína"], c: 1, ok: "¡Exacto! Después de entrenar tenés que comer.", mal: "¡Justo después de entrenar tu cuerpo pide comida! ¡Dale de comer!" },
  { p: "¿La miel es mejor que el azúcar?", op: ["Sí, es natural y no engorda", "No, es azúcar igual", "La miel no tiene calorías"], c: 1, ok: "¡Muy bien! Es rica pero sigue siendo azúcar.", mal: "¡Es azúcar igual! ¡Que sea de abeja no la hace dietética!" },
  { p: "¿Comer fruta de postre engorda?", op: ["Sí, se hace azúcar", "No, es perfecto", "Solo la banana"], c: 1, ok: "¡Bien ahí! La fruta de postre es lo mejor.", mal: "¿Cómo va a engordar la fruta de postre? ¡Peor es el flan con dulce!" },
];

function mezclar(array) {
  const nuevo = [...array];
  for (let i = nuevo.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [nuevo[i], nuevo[j]] = [nuevo[j], nuevo[i]];
  }
  return nuevo;
}

export default function App() {
  const [cola, setCola] = useState(() => mezclar(BANCO_PREGUNTAS));
  const [indice, setIndice] = useState(0);
  const [puntos, setPuntos] = useState(0);
  const [feedback, setFeedback] = useState(false);
  const [esCorrecta, setEsCorrecta] = useState(false);
  const [texto, setTexto] = useState("");

  useEffect(() => {
    const c = () => window.speechSynthesis.getVoices();
    c();
    window.speechSynthesis.onvoiceschanged = c;
  }, []);

  const hablar = (t, enojado = false) => {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'es-AR';
    u.rate = enojado ? 1.0 : 0.88;
    u.pitch = enojado ? 0.85 : 1.15;
    const voces = window.speechSynthesis.getVoices();
    const vh = voces.find(v => v.name.includes('Google') && v.lang.includes('es')) || voces.find(v => v.lang === 'es-AR') || voces.find(v => v.lang.startsWith('es'));
    if (vh) u.voice = vh;
    window.speechSynthesis.speak(u);
  };

  const responder = (i) => {
    const q = cola[indice];
    const ok = i === q.c;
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
    setFeedback(false);
    if (indice + 1 >= cola.length) {
      setCola(mezclar(BANCO_PREGUNTAS));
      setIndice(0);
      hablar("¡Mezclamos de nuevo! Siguen más preguntas.", false);
    } else {
      setIndice(indice + 1);
    }
  };

  const q = cola[indice];

  return (
    <div style={{ minHeight: '100vh', background: '#fff0f5', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ background: 'white', padding: '30px', borderRadius: '20px', maxWidth: '500px', width: '100%', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
          <span>🍎 INFINITO {indice + 1}</span>
          <span style={{ color: puntos < 0 ? 'red' : 'green' }}>Puntos: {puntos}</span>
        </div>
        <h2 style={{ textAlign: 'center', marginTop: '20px', minHeight: '60px' }}>{q.p}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
          {q.op.map((op, i) => (
            <button key={i} onClick={() => !feedback && responder(i)} disabled={feedback}
              style={{ padding: '12px', borderRadius: '10px', border: '2px solid #ffc2d1', background: feedback ? (i === q.c ? '#d4edda' : '#f8d7da') : 'white', cursor: 'pointer', fontSize: '16px' }}>
              {op}
            </button>
          ))}
        </div>
        {feedback && (
          <div style={{ marginTop: '20px', background: esCorrecta ? '#e8f5e9' : '#fce4ec', padding: '15px', borderRadius: '10px', textAlign: 'center', border: `2px solid ${esCorrecta ? '#4caf50' : '#ff1744'}` }}>
            <p style={{ fontWeight: 'bold', color: esCorrecta ? 'green' : '#c62828' }}>{texto}</p>
            <button onClick={siguiente} style={{ marginTop: '10px', background: esCorrecta ? '#4caf50' : '#ff1744', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>
              SIGUIENTE ➡️
            </button>
          </div>
        )}
      </div>
    </div>
  );
}