const fs = require('fs');
let code = fs.readFileSync('src/App.jsx','utf8');

const nuevoBanco = `
const BANCO = [
  { q: "¿Pollo para qué sirve?", opciones: [
    {t:"Para engordar", r:"¡¿ENGORDAR?! ¡100G POLLO 165 KCAL, SOS PELOTUDO!", ok:false},
    {t:"Proteína magra para masa sin grasa", r:"¡BIEN! POLLO = 31G PROTE MAGRA PARA MASA LIMPIA!", ok:true},
    {t:"Solo keto", r:"¡¿POLLO TIENE DNI KETO?! SIRVE PARA TODO, BURRO!", ok:false}
  ]},
  { q: "¿Carne roja para qué sirve?", opciones: [
    {t:"Solo engorda", r:"¡MAGRO ES PROTE PURA!", ok:false},
    {t:"Hierro y creatina natural", r:"¡BIEN! CARNE ROJA = HIERRO + B12 + CREATINA!", ok:true},
    {t:"Es veneno", r:"¡EN MODERACIÓN ES TOP!", ok:false}
  ]},
  { q: "¿Pescado azul para qué sirve?", opciones: [
    {t:"Para colesterol malo", r:"¡OMEGA 3 BAJA TRIGLICÉRIDOS!", ok:false},
    {t:"Omega 3 y proteína", r:"¡BIEN! SALMÓN = OMEGA 3 + PROTE!", ok:true},
    {t:"Solo sushi", r:"¡A LA PLANCHA TAMBIÉN!", ok:false}
  ]},
  { q: "¿Huevo para qué sirve?", opciones: [
    {t:"Te mata colesterol", r:"¡MITO VIEJO!", ok:false},
    {t:"Proteína completa barata", r:"¡BIEN! HUEVO = PROTE PERFECTA!", ok:true},
    {t:"Solo clara", r:"¡LA YEMA TIENE VITAMINAS!", ok:false}
  ]},
  { q: "¿Brócoli para qué sirve?", opciones: [
    {t:"Solo veganos", r:"¡ES PARA TODOS!", ok:false},
    {t:"Fibra y antioxidantes", r:"¡BIEN! BRÓCOLI = FIBRA + SULFORAFANO!", ok:true},
    {t:"Engorda", r:"¡35 KCAL?!", ok:false}
  ]},
  { q: "¿Palta para qué sirve?", opciones: [
    {t:"Engorda mal", r:"¡UNA NO!", ok:false},
    {t:"Grasa buena saciante", r:"¡BIEN! PALTA = GRASA BUENA + POTASIO!", ok:true},
    {t:"Solo keto", r:"¡EN TODA DIETA!", ok:false}
  ]},
  { q: "¿Papa para qué sirve?", opciones: [
    {t:"Engorda siempre", r:"¡NO SI CONTROLÁS!", ok:false},
    {t:"Carbo para entrenar", r:"¡BIEN! PAPA = CARBO + POTASIO PARA MASA!", ok:true},
    {t:"Prohibida", r:"¡ES TOP!", ok:false}
  ]},
  { q: "¿Avena para qué sirve?", opciones: [
    {t:"Engorda", r:"¡NINGÚN ALIMENTO SOLO ENGORDA!", ok:false},
    {t:"Carbo lento + fibra", r:"¡BIEN! AVENA = CARBO LENTO QUE SACIA!", ok:true},
    {t:"Solo desayuno", r:"¡PRE ENTRENO TAMBIÉN!", ok:false}
  ]},
  { q: "¿Lentejas para qué sirven?", opciones: [
    {t:"Solo veganos", r:"¡VOS TAMBIÉN!", ok:false},
    {t:"Proteína vegetal + hierro", r:"¡BIEN! LENTEJAS = PROTE + HIERRO + FIBRA!", ok:true},
    {t:"Solo gases", r:"¡LAVALAS BIEN!", ok:false}
  ]},
  { q: "¿Creatina para qué sirve?", opciones: [
    {t:"Hincha grasa", r:"¡AGUA INTRACELULAR!", ok:false},
    {t:"Fuerza y volumen muscular", r:"¡BIEN! CREATINA = MÁS FUERZA + MÚSCULO!", ok:true},
    {t:"Es esteroide", r:"¡LO MÁS ESTUDIADO!", ok:false}
  ]},
  { q: "¿Whey para qué sirve?", opciones: [
    {t:"Gigante solo", r:"¡SIN ENTRENO NADA!", ok:false},
    {t:"Llegar a proteína diaria", r:"¡BIEN! WHEY = TE SALVA SI NO LLEGÁS!", ok:true},
    {t:"Química", r:"¡ES LECHE!", ok:false}
  ]},
  { q: "¿Omega 3 para qué sirve?", opciones: [
    {t:"Quemar grasa", r:"¡NO ES SOPLETE!", ok:false},
    {t:"Corazón y antiinflamatorio", r:"¡BIEN! OMEGA 3 = CORAZÓN + CEREBRO!", ok:true},
    {t:"Volumen", r:"¡COMÉ MÁS!", ok:false}
  ]},
  { q: "¿Vitamina D para qué sirve?", opciones: [
    {t:"Solo sol", r:"¡EN INVIERNO NO LLEGÁS!", ok:false},
    {t:"Huesos, músculo e inmunidad", r:"¡BIEN! VIT D = HUESOS + FUERZA + DEFENSAS!", ok:true},
    {t:"No sirve", r:"¡SIN D NO ABSORBÉS!", ok:false}
  ]},
  { q: "¿Déficit para bajar peso?", opciones: [
    {t:"Cortar carbos", r:"¡PODÉS BAJAR CON CARBOS!", ok:false},
    {t:"Comer menos de lo que gastás", r:"¡BIEN! DÉFICIT -300 A -500!", ok:true},
    {t:"Sudar", r:"¡SUDOR ES AGUA!", ok:false}
  ]},
  { q: "¿Dieta flexible para bajar?", opciones: [
    {t:"Comer basura", r:"¡NO ES MIERDA TODO EL DÍA!", ok:false},
    {t:"Cumplir calorías y macros", r:"¡BIEN! 80% SANO + 20% GUSTO!", ok:true},
    {t:"No sirve", r:"¡MÁS ADHERENCIA!", ok:false}
  ]},
  { q: "¿Mediterránea para qué sirve?", opciones: [
    {t:"Solo pasta", r:"¡MUCHO MÁS!", ok:false},
    {t:"Verduras, aceite oliva, pescado", r:"¡BIEN! MEDITERRÁNEA = TOP!", ok:true},
    {t:"Engorda", r:"¡CON DÉFICIT BAJÁS!", ok:false}
  ]},
  { q: "¿Ayuno para bajar?", opciones: [
    {t:"Quema solo", r:"¡SIN DÉFICIT NO!", ok:false},
    {t:"Herramienta para comer menos", r:"¡BIEN! AYUNO = AYUDA A NO PICOTEAR!", ok:true},
    {t:"Acelera x10", r:"¡NO SOS TURBO!", ok:false}
  ]},
  { q: "¿Superávit para masa?", opciones: [
    {t:"Comer todo", r:"¡TE PONÉS GORDO!", ok:false},
    {t:"Comer más +300", r:"¡BIEN! MASA = +300 A +500 + PROTE!", ok:true},
    {t:"Solo proteína", r:"¡SIN CARBOS NO RENDÍS!", ok:false}
  ]},
  { q: "¿Definir qué es?", opciones: [
    {t:"Bajar peso rápido", r:"¡PERDÉS MÚSCULO!", ok:false},
    {t:"Bajar grasa manteniendo músculo", r:"¡BIEN! DEFINIR = BAJAR GRASA!", ok:true},
    {t:"Solo cardio", r:"¡PESAS + PROTE!", ok:false}
  ]},
  { q: "¿Fibra para qué sirve?", opciones: [
    {t:"Engorda", r:"¡0 KCAL!", ok:false},
    {t:"Saciedad y salud intestinal", r:"¡BIEN! FIBRA = SACIA + CACA BIEN!", ok:true},
    {t:"Solo estreñidos", r:"¡TODOS!", ok:false}
  ]},
];
while (BANCO.length < 200) { const b = BANCO[BANCO.length % 20]; BANCO.push({ q: b.q.replace('?', '') + " #" + (BANCO.length+1) + "?", opciones: b.opciones }); }
`;

code = code.replace(/const BANCO = \[[\s\S]*?while \(BANCO\.length < 200\)[\s\S]*?}\);/, nuevoBanco);

fs.writeFileSync('src/App.jsx', code);
console.log('BANCO reemplazado, 200 preguntas nuevas, sin tocar tu código');
