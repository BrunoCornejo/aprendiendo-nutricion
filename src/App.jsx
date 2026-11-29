import { useState, useEffect } from 'react';

const preguntas = [
  {
    pregunta: "¿La banana de noche engorda?",
    opciones: ["Sí, después de las 18", "No, es mito", "Solo si es madura"],
    correcta: 1,
    explicacion: "¡Muy bien! La banana no engorda de noche. Lo que importa es cuántas calorías comes en todo el día, no la hora. Es un mito muy común."
  },
  {
    pregunta: "¿El agua con limón en ayunas quema grasa?",
    opciones: ["Sí, muchísima", "No, solo te hidrata", "Solo si es tibia"],
    correcta: 1,
    explicacion: "¡Exacto! El agua con limón no quema grasa mágicamente. Solo te ayuda a hidratarte, que es muy bueno, pero no es milagrosa."
  },
  {
    pregunta: "¿Hay que dejar de comer pan para adelgazar?",
    opciones: ["Sí, totalmente", "No, se puede comer con moderación", "Solo integral"],
    correcta: 1,
    explicacion: "¡Correcto! No hace falta dejar el pan. Se puede comer una porción moderada dentro de una dieta equilibrada."
  }
];

export default function App() {
  const [actual, setActual] = useState(0);
  const [mostrarFeedback, setMostrarFeedback] = useState(false);
  const [esCorrecta, setEsCorrecta] = useState(false);

  // Cargar voces al iniciar
  useEffect(() => {
    const cargarVoces = () => {
      window.speechSynthesis.getVoices();
    };
    cargarVoces();
    window.speechSynthesis.onvoiceschanged = cargarVoces;
  }, []);

  const hablar = (texto) => {
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = 'es-AR';
    utterance.rate = 0.85; // Más lento para que se entienda
    utterance.pitch = 1.1;
    utterance.volume = 1;

    const voces = window.speechSynthesis.getVoices();
    const vozIdeal = 
      voces.find(v => v.name.includes('Google') && v.lang.includes('es')) ||
      voces.find(v => v.lang === 'es-AR') ||
      voces.find(v => v.lang === 'es-MX') ||
      voces.find(v => v.lang.startsWith('es'));

    if (vozIdeal) {
      utterance.voice = vozIdeal;
    }

    window.speechSynthesis.speak(utterance);
  };

  const responder = (index) => {
    const correcta = index === preguntas[actual].correcta;
    setEsCorrecta(correcta);
    setMostrarFeedback(true);
    
    if (correcta) {
      hablar(preguntas[actual].explicacion);
    } else {
      hablar("No es esa. " + preguntas[actual].explicacion);
    }
  };

  const siguiente = () => {
    window.speechSynthesis.cancel();
    if (actual < preguntas.length - 1) {
      setActual(actual + 1);
      setMostrarFeedback(false);
    } else {
      setActual(0);
      setMostrarFeedback(false);
      hablar("¡Felicitaciones! Terminaste el juego. ¡Sos un genio de la nutrición!");
    }
  };

  const q = preguntas[actual];

  return (
    <div style={{ minHeight: '100vh', background: '#fff0f5', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ background: 'white', padding: '30px', borderRadius: '20px', maxWidth: '500px', width: '100%', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: '15px' }}>🍎 🥦 🍌 {actual + 1} / {preguntas.length}</div>
        
        <h2 style={{ textAlign: 'center', color: '#333' }}>{q.pregunta}</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
          {q.opciones.map((op, i) => (
            <button
              key={i}
              onClick={() => !mostrarFeedback && responder(i)}
              disabled={mostrarFeedback}
              style={{
                padding: '12px',
                borderRadius: '10px',
                border: '2px solid #ffc2d1',
                background: mostrarFeedback ? (i === q.correcta ? '#d4edda' : '#f8d7da') : 'white',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              {op}
            </button>
          ))}
        </div>

        {mostrarFeedback && (
          <div style={{ marginTop: '20px', background: '#f8f9fa', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
            <p style={{ color: esCorrecta ? 'green' : '#d63384' }}>
              {q.explicacion}
            </p>
            <button
              onClick={siguiente}
              style={{ marginTop: '10px', background: '#ff69a6', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              SIGUIENTE
            </button>
          </div>
        )}
      </div>
    </div>
  );
}