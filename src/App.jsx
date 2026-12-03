import { useState, useEffect } from 'react'

const BANCO = [
  { q: "¿La banana de noche engorda?", opciones: [
      {t:"No, es mito", r:"¡BIEN! ¡EXACTO! ¡Por fin una bien! ¡La banana no tiene reloj pulsera! ¡No engorda de noche!", ok:true},
      {t:"Sí después de las 18", r:"¡¿PERO QUE ESTAS DICIENDO?! ¿La banana mira el reloj y dice uy son las 22 me convierto en grasa? ¡Deja de inventar horarios! ¡MITO!", ok:false},
      {t:"Solo si está madura", r:"¡No! ¿Ahora la banana tiene detector de manchas? ¡Madure o verde es lo mismo! ¡Mito igual!", ok:false}
    ]},
  { q: "Paciente con hipoglucemia, ¿qué le das?", opciones: [
      {t:"Jugo rápido", r:"¡AHORA SI! ¡Jugo rápido! ¡Azúcar que entra ya! ¡Eso es rescate! ¡Muy bien, lo salvaste!", ok:true},
      {t:"Barra light", r:"¡¿BARRA LIGHT?! ¡El paciente se está desmayando, está sudando frío y vos le das una barra light que tarda 2 horas en subir! ¿QUERES QUE SE MUERA?", ok:false},
      {t:"Almendras", r:"¡¿ALMENDRAS?! ¡Almendras tiene grasa y tarda una hora! ¡Necesita azúcar YA, no frutos secos para la tele!", ok:false}
    ]},
  { q: "Pota alto, ¿qué le sacás?", opciones: [
      {t:"Banana, palta, tomate", r:"¡BIEN! ¡Exacto! ¡Eso es una bomba de potasio! ¡Se lo sacás y le salvás el corazón!", ok:true},
      {t:"Manzana y arroz", r:"¡¿MANZANA Y ARROZ?! ¡Pero si eso casi no tiene potasio! ¡No le hace ni cosquillas sacarle eso! ¡Tenés que sacarle banana, palta y tomate!", ok:false},
      {t:"Pollo sin sal", r:"¡¿POLLO SIN SAL?! ¡Pollo sin sal no tiene potasio alto! ¡Le estás sacando lo que no es! ¡El veneno es banana, palta y tomate!", ok:false}
    ]},
  { q: "Anemia, ¿con qué das hierro?", opciones: [
      {t:"Jugo con vitamina C", r:"¡ESO! ¡Con juguito con vitamina C! ¡Así sí se absorbe! ¡Sos una genia! ¡Por fin!", ok:true},
      {t:"Té", r:"¡¿CON TÉ?! ¡CON TÉ NO! ¡El té tiene taninos y le bloquea TODO el hierro! ¿Querés que siga anémico toda la vida? ¡NO!", ok:false},
      {t:"Café con leche", r:"¡¿CAFÉ CON LECHE?! ¡Con café con leche NO! ¡Café y leche le tapan todo el hierro! ¡Tiene que ser con vitamina C, no con café!", ok:false}
    ]},
  { q: "¿Dónde se absorbe la proteína?", opciones: [
      {t:"Intestino delgado", r:"¡BIEN! ¡En el intestino delgado! ¡Ahí se absorbe! ¡Viste que sabes cuando querés!", ok:true},
      {t:"Estómago", r:"¡No! ¡En el estómago empieza pero no se absorbe ahí! ¡No se queda a vivir ahí!", ok:false},
      {t:"Directo en el bíceps", r:"¡Ojalá fuera directo al bíceps! ¡Me como un bife y soy Hulk! ¡Lamentablemente no! ¡Es en el intestino!", ok:false}
    ]},
  { q: "¿Cuánta proteína por día?", opciones: [
      {t:"0.8 a 1g x kg", r:"¡EXACTO! ¡0.8 a 1! ¡Poquito, suficiente y bien! ¡Bien ahí!", ok:true},
      {t:"3g x kg", r:"¡¿3 GRAMOS POR KILO?! ¡Pero qué le querés hacer! ¡Que orine proteína por todos lados!", ok:false},
      {t:"5g x kg", r:"¡¿5 GRAMOS POR KILO?! ¿Querés que le exploten los riñones? ¡Me desmayo! ¡No!", ok:false}
    ]},
  { q: "Diarrea aguda, ¿qué le das?", opciones: [
      {t:"Arroz, manzana, tostada", r:"¡BIEN! ¡Arroz, manzanita y tostada! ¡Astringente! ¡Lo seca! ¡Muy bien!", ok:true},
      {t:"Leche entera", r:"¡¿LECHE ENTERA CON DIARREA?! ¡No! ¡Le va a dar más diarrea todavía! ¡Pobre!", ok:false},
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
  { q: "¿El pan integral engorda menos?", opciones: [
      {t:"Mismas calorías, más fibra y saciedad", r:"¡BIEN! ¡Exacto! ¡No engorda menos, sacia más!", ok:true},
      {t:"No tiene calorías", r:"¡¿SIN CALORÍAS?! ¡Ojalá! ¡Tiene las mismas!", ok:false},
      {t:"Engorda el doble", r:"¡¿EL DOBLE?! ¡No! ¡Mismas calorías!", ok:false}
    ]},
  { q: "¿La fruta engorda?", opciones: [
      {t:"No, tiene fibra y saciedad", r:"¡BIEN! ¡Fruta no engorda! ¡Engorda el exceso total!", ok:true},
      {t:"Sí, prohibida", r:"¡¿PROHIBIDA?! ¡Quién te dijo eso? ¡Fruta es fibra!", ok:false},
      {t:"Solo de noche engorda", r:"¡¿DE NOCHE?! ¡Otra vez con el reloj! ¡No engorda de noche!", ok:false}
    ]},
  { q: "¿Qué es ultraprocesado?", opciones: [
      {t:"Galletita rellena, gaseosa, salchicha", r:"¡BIEN! ¡Paquete con 20 ingredientes raros!", ok:true},
      {t:"Manzana", r:"¡¿MANZANA?! ¡Manzana es comida real!", ok:false},
      {t:"Huevo", r:"¡¿HUEVO?! ¡Huevo es comida real!", ok:false}
    ]},
  { q: "¿Agua con limón quema grasa?", opciones: [
      {t:"No, mito", r:"¡BIEN! ¡Mito! ¡No quema nada!", ok:true},
      {t:"Sí, 5kg por semana", r:"¡¿5KG?! ¡Ojalá fuera tan fácil!", ok:false},
      {t:"Solo en ayunas quema", r:"¡¿EN AYUNAS?! ¡No quema nunca!", ok:false}
    ]},
  { q: "¿Cuánta fibra al día?", opciones: [
      {t:"25 a 35g", r:"¡BIEN! ¡25 a 35g! ¡Meta de fibra!", ok:true},
      {t:"0g", r:"¡¿0G?! ¡Sin fibra no vas al baño!", ok:false},
      {t:"100g de golpe", r:"¡¿100G?! ¡Te explota la panza!", ok:false}
    ]},
  { q: "¿Desayuno obligatorio?", opciones: [
      {t:"No, depende de hambre y rutina", r:"¡BIEN! ¡No es obligatorio para todos!", ok:true},
      {t:"Sí, si no te morís", r:"¡¿TE MORÍS?! ¡No te morís por no desayunar!", ok:false},
      {t:"Si no desayunás engordás 10kg", r:"¡¿10KG?! ¡No engordás por eso!", ok:false}
    ]},
  { q: "¿Cuántas comidas al día?", opciones: [
      {t:"3 a 5 según te sirva", r:"¡BIEN! ¡No hay número mágico!", ok:true},
      {t:"8 obligatorias", r:"¡¿8?! ¡Vivís comiendo!", ok:false},
      {t:"1 sola", r:"¡¿1 SOLA?! ¡Te desmayás!", ok:false}
    ]},
  { q: "¿Aceite oliva o manteca?", opciones: [
      {t:"Aceite oliva", r:"¡BIEN! ¡Grasa buena!", ok:true},
      {t:"Manteca siempre", r:"¡¿MANTECA SIEMPRE?! ¡Saturada!", ok:false},
      {t:"Grasa trans", r:"¡¿TRANS?! ¡Veneno!", ok:false}
    ]},
  { q: "¿Jugo igual que fruta?", opciones: [
      {t:"No, sin fibra sube rápido", r:"¡BIEN! ¡Jugo no es fruta!", ok:true},
      {t:"Sí, igual", r:"¡¿IGUAL?! ¡Sin fibra!", ok:false},
      {t:"Mejor que fruta", r:"¡¿MEJOR?! ¡Peor!", ok:false}
    ]},
  { q: "¿Qué desayuno sacia más?", opciones: [
      {t:"Huevo + avena + fruta", r:"¡BIEN! ¡Proteína, fibra y fruta!", ok:true},
      {t:"Medialuna + café", r:"¡¿MEDIALUNA?! ¡Hambre a la hora!", ok:false},
      {t:"Solo café", r:"¡¿SOLO CAFÉ?! ¡Te caés!", ok:false}
    ]},
  { q: "¿Qué es hambre real?", opciones: [
      {t:"Panza vacía, baja energía", r:"¡BIEN! ¡Se siente en panza!", ok:true},
      {t:"Aburrimiento", r:"¡¿ABURRIMIENTO?! ¡Emocional!", ok:false},
      {t:"Ver comida rica", r:"¡¿VER COMIDA?! ¡Antojo!", ok:false}
    ]},
  { q: "¿Hambre emocional?", opciones: [
      {t:"Comer por estrés o aburrimiento", r:"¡BIEN! ¡Por emoción!", ok:true},
      {t:"Panza rugiendo", r:"¡¿RUGIENDO?! ¡Real!", ok:false},
      {t:"Baja azúcar real", r:"¡¿BAJA REAL?! ¡Real!", ok:false}
    ]},
  { q: "¿Cuánta agua por día?", opciones: [
      {t:"1.5 a 2.5L según vos", r:"¡BIEN! ¡Según peso!", ok:true},
      {t:"0.5L", r:"¡¿0.5L?! ¡Deshidratado!", ok:false},
      {t:"5L obligados", r:"¡¿5L?! ¡No hace falta!", ok:false}
    ]},
  { q: "¿Miel mejor que azúcar?", opciones: [
      {t:"Es azúcar igual", r:"¡BIEN! ¡Azúcar es azúcar!", ok:true},
      {t:"Sin calorías", r:"¡¿SIN CALORÍAS?! ¡Tiene!", ok:false},
      {t:"Cura todo", r:"¡¿CURA TODO?! ¡No!", ok:false}
    ]},
  { q: "¿Qué mirar en etiqueta?", opciones: [
      {t:"Porción, azúcar, fibra, ingredientes", r:"¡BIEN! ¡Leés etiqueta!", ok:true},
      {t:"Solo calorías", r:"¡¿SOLO CALORÍAS?! ¡Mirá todo!", ok:false},
      {t:"Color paquete", r:"¡¿COLOR?! ¡No!", ok:false}
    ]},
  { q: "¿Legumbres cuántas veces?", opciones: [
      {t:"2 a 4 por semana", r:"¡BIEN! ¡Legumbre power!", ok:true},
      {t:"Nunca", r:"¡¿NUNCA?! ¡Te perdés fibra!", ok:false},
      {t:"10 por día", r:"¡¿10 POR DÍA?! ¡Mucho!", ok:false}
    ]},
  { q: "¿Frutos secos engordan?", opciones: [
      {t:"No, sacian, puñado", r:"¡BIEN! ¡Puñado!", ok:true},
      {t:"Prohibidos", r:"¡¿PROHIBIDOS?! ¡Buenísimos!", ok:false},
      {t:"500g libre", r:"¡¿500G?! ¡Calóricos!", ok:false}
    ]},
  { q: "¿Yogur cuál elegir?", opciones: [
      {t:"Natural sin azúcar", r:"¡BIEN! ¡Natural sin azúcar!", ok:true},
      {t:"Con 20g azúcar", r:"¡¿20G?! ¡Postre!", ok:false},
      {t:"Saborizado light", r:"¡¿LIGHT SABORIZADO?! ¡Puro químico!", ok:false}
    ]},
  { q: "¿Avena engorda?", opciones: [
      {t:"No, sacia un montón", r:"¡BIEN! ¡Avena sacia!", ok:true},
      {t:"Sí, prohibida", r:"¡¿PROHIBIDA?! ¡Buenísima!", ok:false},
      {t:"Solo de noche engorda", r:"¡¿DE NOCHE?! ¡Reloj otra vez!", ok:false}
    ]},
  { q: "¿Qué es mindful eating?", opciones: [
      {t:"Comer atento sin celular", r:"¡BIEN! ¡Atento a señales!", ok:true},
      {t:"Comer corriendo", r:"¡¿CORRIENDO?! ¡No sentís saciedad!", ok:false},
      {t:"Comer con culpa", r:"¡¿CULPA?! ¡No! ¡Atento!", ok:false}
    ]},
  { q: "¿Proteína vegetal completa?", opciones: [
      {t:"Legumbre + cereal en el día", r:"¡BIEN! ¡Combinación perfecta!", ok:true},
      {t:"Solo carne tiene proteína", r:"¡¿SOLO CARNE?! ¡Se combina vegetal!", ok:false},
      {t:"No existe proteína vegetal", r:"¡¿NO EXISTE?! ¡Sí existe!", ok:false}
    ]},
  { q: "¿Cuándo comer carbohidratos?", opciones: [
      {t:"Cuando tenés más actividad", r:"¡BIEN! ¡Según gasto!", ok:true},
      {t:"Nunca", r:"¡¿NUNCA?! ¡Necesitás energía!", ok:false},
      {t:"Solo a las 3am", r:"¡¿3AM?! ¡No!", ok:false}
    ]},
  { q: "¿Qué es densidad calórica?", opciones: [
      {t:"Muchas o pocas calorías en poco volumen", r:"¡BIEN! ¡Volumen vs calorías!", ok:true},
      {t:"Peso del plato", r:"¡¿PESO?! ¡No!", ok:false},
      {t:"Color del alimento", r:"¡¿COLOR?! ¡No!", ok:false}
    ]},
  { q: "¿Verduras por día?", opciones: [
      {t:"3 a 5 porciones", r:"¡BIEN! ¡Verdura siempre!", ok:true},
      {t:"0 porciones", r:"¡¿0?! ¡Sin vitaminas!", ok:false},
      {t:"10kg", r:"¡¿10KG?! ¡Tampoco!", ok:false}
    ]},
  { q: "¿Fruta por día?", opciones: [
      {t:"2 a 4 porciones", r:"¡BIEN! ¡2 a 4!", ok:true},
      {t:"0", r:"¡¿0?! ¡Sin fibra!", ok:false},
      {t:"10kg", r:"¡¿10KG?! ¡Mucho!", ok:false}
    ]},
  { q: "¿Qué es efecto rebote?", opciones: [
      {t:"Bajar muy rápido y subir el doble", r:"¡BIEN! ¡Dieta extrema = rebote!", ok:true},
      {t:"Rebotar en la cama", r:"¡¿CAMA?! ¡No!", ok:false},
      {t:"Comer fruta da rebote", r:"¡¿FRUTA?! ¡No!", ok:false}
    ]},
  { q: "¿Ayuno quema grasa solo?", opciones: [
      {t:"Es herramienta, no magia", r:"¡BIEN! ¡Herramienta, no magia!", ok:true},
      {t:"Quema 10kg solo por ayunar", r:"¡¿10KG SOLO?! ¡No!", ok:false},
      {t:"Te hace inmortal", r:"¡¿INMORTAL?! ¡No!", ok:false}
    ]},
  { q: "¿Keto para todos?", opciones: [
      {t:"No, terapéutico específico", r:"¡BIEN! ¡No para todos!", ok:true},
      {t:"Sí, todos siempre", r:"¡¿SIEMPRE?! ¡No!", ok:false},
      {t:"Cura todo", r:"¡¿CURA TODO?! ¡No!", ok:false}
    ]},
  { q: "¿Detox jugos sirve?", opciones: [
      {t:"No, hígado y riñón ya hacen detox", r:"¡BIEN! ¡Tu cuerpo hace detox!", ok:true},
      {t:"Limpia 10kg toxinas", r:"¡¿10KG?! ¡No!", ok:false},
      {t:"Obligatorio", r:"¡¿OBLIGATORIO?! ¡No!", ok:false}
    ]},
  { q: "¿Porción justa?", opciones: [
      {t:"Satisfecho no explotado", r:"¡BIEN! ¡Satisfecho!", ok:true},
      {t:"Hasta reventar", r:"¡¿REVENTAR?! ¡No!", ok:false},
      {t:"Cucharita", r:"¡¿CUCHARITA?! ¡No!", ok:false}
    ]},
  { q: "¿Comer de noche engorda?", opciones: [
      {t:"No, total del día manda", r:"¡BIEN! ¡Total manda!", ok:true},
      {t:"Sí, todo grasa", r:"¡¿TODO GRASA?! ¡Mito!", ok:false},
      {t:"Solo proteína engorda", r:"¡¿SOLO PROTEÍNA?! ¡No!", ok:false}
    ]},
  { q: "¿Huevo sube colesterol?", opciones: [
      {t:"En mayoría no, es nutritivo", r:"¡BIEN! ¡Huevo es bueno!", ok:true},
      {t:"Prohibido", r:"¡¿PROHIBIDO?! ¡No!", ok:false},
      {t:"1 por mes máximo", r:"¡¿1 POR MES?! ¡Podés más!", ok:false}
    ]},
  { q: "¿Leche es mala?", opciones: [
      {t:"No, si te cae bien es buena fuente", r:"¡BIEN! ¡Si te cae bien, va!", ok:true},
      {t:"Veneno para todos", r:"¡¿VENENO?! ¡No!", ok:false},
      {t:"Obligatoria 2L", r:"¡¿2L?! ¡No hace falta!", ok:false}
    ]},
  { q: "¿Gluten hace mal a todos?", opciones: [
      {t:"No, solo celíacos o sensibles", r:"¡BIEN! ¡Solo celíacos!", ok:true},
      {t:"Sí, a todos", r:"¡¿A TODOS?! ¡No!", ok:false},
      {t:"Engorda a todos", r:"¡¿ENGORDA?! ¡No!", ok:false}
    ]},
  { q: "¿NEAT qué es?", opciones: [
      {t:"Movimiento fuera del gym", r:"¡BIEN! ¡Caminar, subir escaleras!", ok:true},
      {t:"Comer sin parar", r:"¡¿SIN PARAR?! ¡No! ¡Movimiento!", ok:false},
      {t:"Dormir 20hs", r:"¡¿20HS?! ¡No!", ok:false}
    ]},
  { q: "¿Suplemento proteína necesario?", opciones: [
      {t:"Solo si no llegás con comida", r:"¡BIEN! ¡Comida primero!", ok:true},
      {t:"Obligatorio siempre", r:"¡¿OBLIGATORIO?! ¡No!", ok:false},
      {t:"Reemplaza comidas", r:"¡¿REEMPLAZA?! ¡No!", ok:false}
    ]},
  { q: "¿Creatina engorda?", opciones: [
      {t:"No, retiene agua muscular", r:"¡BIEN! ¡Agua en músculo!", ok:true},
      {t:"Sí, 10kg grasa", r:"¡¿GRASA?! ¡No es grasa!", ok:false},
      {t:"Te hace daño siempre", r:"¡¿SIEMPRE?! ¡Es segura!", ok:false}
    ]},
  { q: "¿Qué es plato saludable?", opciones: [
      {t:"Mitad verduras, cuarto proteína, cuarto cereal", r:"¡BIEN! ¡Plato ideal!", ok:true},
      {t:"Todo frito", r:"¡¿TODO FRITO?! ¡No!", ok:false},
      {t:"Solo carne", r:"¡¿SOLO CARNE?! ¡No!", ok:false}
    ]},
  { q: "¿Snacks saludables?", opciones: [
      {t:"Fruta, yogur natural, frutos secos", r:"¡BIEN! ¡Snacks reales!", ok:true},
      {t:"Papas fritas de paquete", r:"¡¿PAPAS?! ¡Ultra!", ok:false},
      {t:"Gaseosa", r:"¡¿GASEOSA?! ¡No!", ok:false}
    ]},
  { q: "¿Edulcorante engorda?", opciones: [
      {t:"No, sin calorías", r:"¡BIEN! ¡Sin calorías!", ok:true},
      {t:"Engorda más que azúcar", r:"¡¿MÁS?! ¡No!", ok:false},
      {t:"Te mata al instante", r:"¡¿TE MATA?! ¡No!", ok:false}
    ]},
  { q: "¿Alcohol engorda?", opciones: [
      {t:"Sí, 7kcal por gramo vacío", r:"¡BIEN! ¡Calorías vacías!", ok:true},
      {t:"No, cero", r:"¡¿CERO?! ¡Tiene!", ok:false},
      {t:"Adelgaza", r:"¡¿ADELGAZA?! ¡No!", ok:false}
    ]},
  { q: "¿Qué es comer intuitivo?", opciones: [
      {t:"Escuchar hambre y saciedad", r:"¡BIEN! ¡Escuchar cuerpo!", ok:true},
      {t:"Comer sin parar", r:"¡¿SIN PARAR?! ¡No!", ok:false},
      {t:"Contar todo obsesivo", r:"¡¿CONTAR TODO?! ¡No!", ok:false}
    ]},
  { q: "¿Por qué no dietas extremas?", opciones: [
      {t:"No sostenibles y rebote", r:"¡BIEN! ¡No sostenibles!", ok:true},
      {t:"Son mágicas", r:"¡¿MÁGICAS?! ¡No!", ok:false},
      {t:"Curan todo", r:"¡¿CURAN?! ¡No!", ok:false}
    ]},
  { q: "¿Fibra soluble qué hace?", opciones: [
      {t:"Baja colesterol y sacia", r:"¡BIEN! ¡Fibra soluble power!", ok:true},
      {t:"Nada", r:"¡¿NADA?! ¡Hace!", ok:false},
      {t:"Engorda", r:"¡¿ENGORDA?! ¡No!", ok:false}
    ]},
  { q: "¿Proteína magra?", opciones: [
      {t:"Pollo, pescado, huevo, legumbre", r:"¡BIEN! ¡Magra!", ok:true},
      {t:"Chorizo", r:"¡¿CHORIZO?! ¡Grasa!", ok:false},
      {t:"Panceta", r:"¡¿PANCETA?! ¡Grasa!", ok:false}
    ]},
  { q: "¿Cuándo pesar comida?", opciones: [
      {t:"Al inicio para aprender", r:"¡BIEN! ¡Para aprender!", ok:true},
      {t:"Siempre obsesivo", r:"¡¿SIEMPRE?! ¡Te volvés loco!", ok:false},
      {t:"Nunca", r:"¡¿NUNCA?! ¡A veces ayuda!", ok:false}
    ]},
  { q: "¿Hambre hedónica?", opciones: [
      {t:"Comer por placer sin hambre", r:"¡BIEN! ¡Por placer!", ok:true},
      {t:"Panza vacía", r:"¡¿VACÍA?! ¡Real!", ok:false},
      {t:"Baja azúcar", r:"¡¿BAJA?! ¡Real!", ok:false}
    ]},
  { q: "¿Qué pasa si no desayunás? Caso 61", opciones: [
      {t:"Depende, no pasa nada grave", r:"¡BIEN! ¡Depende!", ok:true},
      {t:"Te morís", r:"¡¿TE MORÍS?! ¡No!", ok:false},
      {t:"Engordás 10kg directo", r:"¡¿10KG?! ¡No!", ok:false}
    ]},
  { q: "¿Qué mirar en etiqueta? Caso 62", opciones: [
      {t:"Porción, azúcar, fibra, ingredientes", r:"¡BIEN! ¡Etiqueta!", ok:true},
      {t:"Solo calorías", r:"¡¿SOLO CALORÍAS?! ¡Todo!", ok:false},
      {t:"Color paquete", r:"¡¿COLOR?! ¡No!", ok:false}
    ]},
  { q: "¿Legumbres cuántas veces? Caso 63", opciones: [
      {t:"2 a 4 por semana", r:"¡BIEN! ¡Legumbres!", ok:true},
      {t:"Nunca", r:"¡¿NUNCA?! ¡Fibra!", ok:false},
      {t:"10 por día", r:"¡¿10 POR DÍA?! ¡Mucho!", ok:false}
    ]},
  { q: "¿Frutos secos engordan? Caso 64", opciones: [
      {t:"No, sacian, puñado", r:"¡BIEN! ¡Puñado!", ok:true},
      {t:"Prohibidos", r:"¡¿PROHIBIDOS?! ¡Buenos!", ok:false},
      {t:"500g libre", r:"¡¿500G?! ¡Calóricos!", ok:false}
    ]},
  { q: "¿Yogur cuál elegir? Caso 65", opciones: [
      {t:"Natural sin azúcar", r:"¡BIEN! ¡Natural!", ok:true},
      {t:"Con 20g azúcar", r:"¡¿20G?! ¡Postre!", ok:false},
      {t:"Saborizado light", r:"¡¿LIGHT?! ¡Químico!", ok:false}
    ]},
  { q: "¿Avena engorda? Caso 66", opciones: [
      {t:"No, sacia un montón", r:"¡BIEN! ¡Sacia!", ok:true},
      {t:"Sí, prohibida", r:"¡¿PROHIBIDA?! ¡Buena!", ok:false},
      {t:"Solo de noche engorda", r:"¡¿DE NOCHE?! ¡Reloj!", ok:false}
    ]},
  { q: "¿Qué es mindful eating? Caso 67", opciones: [
      {t:"Comer atento sin celular", r:"¡BIEN! ¡Atento!", ok:true},
      {t:"Comer corriendo", r:"¡¿CORRIENDO?! ¡No sentís!", ok:false},
      {t:"Comer con culpa", r:"¡¿CULPA?! ¡Atento!", ok:false}
    ]},
  { q: "¿Proteína vegetal completa? Caso 68", opciones: [
      {t:"Legumbre + cereal en el día", r:"¡BIEN! ¡Combinación!", ok:true},
      {t:"Solo carne tiene", r:"¡¿SOLO CARNE?! ¡Se combina!", ok:false},
      {t:"No existe", r:"¡¿NO EXISTE?! ¡Sí!", ok:false}
    ]},
  { q: "¿Cuándo comer carbohidratos? Caso 69", opciones: [
      {t:"Cuando tenés más actividad", r:"¡BIEN! ¡Según gasto!", ok:true},
      {t:"Nunca", r:"¡¿NUNCA?! ¡Energía!", ok:false},
      {t:"Solo a las 3am", r:"¡¿3AM?! ¡No!", ok:false}
    ]},
  { q: "¿Qué es densidad calórica? Caso 70", opciones: [
      {t:"Muchas o pocas calorías en poco volumen", r:"¡BIEN! ¡Volumen vs calorías!", ok:true},
      {t:"Peso del plato", r:"¡¿PESO?! ¡No!", ok:false},
      {t:"Color del alimento", r:"¡¿COLOR?! ¡No!", ok:false}
    ]},
  { q: "¿Verduras por día? Caso 71", opciones: [
      {t:"3 a 5 porciones", r:"¡BIEN! ¡Verdura!", ok:true},
      {t:"0 porciones", r:"¡¿0?! ¡Sin vitaminas!", ok:false},
      {t:"10kg", r:"¡¿10KG?! ¡Tampoco!", ok:false}
    ]},
  { q: "¿Fruta por día? Caso 72", opciones: [
      {t:"2 a 4 porciones", r:"¡BIEN! ¡2 a 4!", ok:true},
      {t:"0", r:"¡¿0?! ¡Sin fibra!", ok:false},
      {t:"10kg", r:"¡¿10KG?! ¡Mucho!", ok:false}
    ]},
  { q: "¿Qué es efecto rebote? Caso 73", opciones: [
      {t:"Bajar muy rápido y subir el doble", r:"¡BIEN! ¡Rebote!", ok:true},
      {t:"Rebotar en la cama", r:"¡¿CAMA?! ¡No!", ok:false},
      {t:"Comer fruta da rebote", r:"¡¿FRUTA?! ¡No!", ok:false}
    ]},
  { q: "¿Ayuno quema grasa solo? Caso 74", opciones: [
      {t:"Es herramienta, no magia", r:"¡BIEN! ¡Herramienta!", ok:true},
      {t:"Quema 10kg solo", r:"¡¿10KG SOLO?! ¡No!", ok:false},
      {t:"Te hace inmortal", r:"¡¿INMORTAL?! ¡No!", ok:false}
    ]},
  { q: "¿Keto para todos? Caso 75", opciones: [
      {t:"No, terapéutico específico", r:"¡BIEN! ¡No para todos!", ok:true},
      {t:"Sí, todos siempre", r:"¡¿SIEMPRE?! ¡No!", ok:false},
      {t:"Cura todo", r:"¡¿CURA TODO?! ¡No!", ok:false}
    ]},
  { q: "¿Detox jugos sirve? Caso 76", opciones: [
      {t:"No, hígado y riñón ya hacen", r:"¡BIEN! ¡Tu cuerpo hace!", ok:true},
      {t:"Limpia 10kg toxinas", r:"¡¿10KG?! ¡No!", ok:false},
      {t:"Obligatorio", r:"¡¿OBLIGATORIO?! ¡No!", ok:false}
    ]},
  { q: "¿Porción justa? Caso 77", opciones: [
      {t:"Satisfecho no explotado", r:"¡BIEN! ¡Satisfecho!", ok:true},
      {t:"Hasta reventar", r:"¡¿REVENTAR?! ¡No!", ok:false},
      {t:"Cucharita", r:"¡¿CUCHARITA?! ¡No!", ok:false}
    ]},
  { q: "¿Comer de noche engorda? Caso 78", opciones: [
      {t:"No, total del día manda", r:"¡BIEN! ¡Total manda!", ok:true},
      {t:"Sí, todo grasa", r:"¡¿TODO GRASA?! ¡Mito!", ok:false},
      {t:"Solo proteína engorda", r:"¡¿SOLO PROTEÍNA?! ¡No!", ok:false}
    ]},
  { q: "¿Huevo sube colesterol? Caso 79", opciones: [
      {t:"En mayoría no, es nutritivo", r:"¡BIEN! ¡Huevo bueno!", ok:true},
      {t:"Prohibido", r:"¡¿PROHIBIDO?! ¡No!", ok:false},
      {t:"1 por mes máximo", r:"¡¿1 POR MES?! ¡Más!", ok:false}
    ]},
  { q: "¿Leche es mala? Caso 80", opciones: [
      {t:"No, si te cae bien es buena fuente", r:"¡BIEN! ¡Si cae bien!", ok:true},
      {t:"Veneno para todos", r:"¡¿VENENO?! ¡No!", ok:false},
      {t:"Obligatoria 2L", r:"¡¿2L?! ¡No!", ok:false}
    ]},
  { q: "¿Gluten hace mal a todos? Caso 81", opciones: [
      {t:"No, solo celíacos o sensibles", r:"¡BIEN! ¡Solo celíacos!", ok:true},
      {t:"Sí, a todos", r:"¡¿A TODOS?! ¡No!", ok:false},
      {t:"Engorda a todos", r:"¡¿ENGORDA?! ¡No!", ok:false}
    ]},
  { q: "¿NEAT qué es? Caso 82", opciones: [
      {t:"Movimiento fuera del gym", r:"¡BIEN! ¡Caminar!", ok:true},
      {t:"Comer sin parar", r:"¡¿SIN PARAR?! ¡No!", ok:false},
      {t:"Dormir 20hs", r:"¡¿20HS?! ¡No!", ok:false}
    ]},
  { q: "¿Suplemento proteína necesario? Caso 83", opciones: [
      {t:"Solo si no llegás con comida", r:"¡BIEN! ¡Comida primero!", ok:true},
      {t:"Obligatorio siempre", r:"¡¿OBLIGATORIO?! ¡No!", ok:false},
      {t:"Reemplaza comidas", r:"¡¿REEMPLAZA?! ¡No!", ok:false}
    ]},
  { q: "¿Creatina engorda? Caso 84", opciones: [
      {t:"No, retiene agua muscular", r:"¡BIEN! ¡Agua muscular!", ok:true},
      {t:"Sí, 10kg grasa", r:"¡¿GRASA?! ¡No!", ok:false},
      {t:"Te hace daño siempre", r:"¡¿SIEMPRE?! ¡Segura!", ok:false}
    ]},
  { q: "¿Qué es plato saludable? Caso 85", opciones: [
      {t:"Mitad verduras, cuarto proteína, cuarto cereal", r:"¡BIEN! ¡Plato ideal!", ok:true},
      {t:"Todo frito", r:"¡¿TODO FRITO?! ¡No!", ok:false},
      {t:"Solo carne", r:"¡¿SOLO CARNE?! ¡No!", ok:false}
    ]},
  { q: "¿Snacks saludables? Caso 86", opciones: [
      {t:"Fruta, yogur natural, frutos secos", r:"¡BIEN! ¡Snacks reales!", ok:true},
      {t:"Papas fritas de paquete", r:"¡¿PAPAS?! ¡Ultra!", ok:false},
      {t:"Gaseosa", r:"¡¿GASEOSA?! ¡No!", ok:false}
    ]},
  { q: "¿Edulcorante engorda? Caso 87", opciones: [
      {t:"No, sin calorías", r:"¡BIEN! ¡Sin calorías!", ok:true},
      {t:"Engorda más que azúcar", r:"¡¿MÁS?! ¡No!", ok:false},
      {t:"Te mata al instante", r:"¡¿TE MATA?! ¡No!", ok:false}
    ]},
  { q: "¿Alcohol engorda? Caso 88", opciones: [
      {t:"Sí, 7kcal por gramo vacío", r:"¡BIEN! ¡Vacías!", ok:true},
      {t:"No, cero", r:"¡¿CERO?! ¡Tiene!", ok:false},
      {t:"Adelgaza", r:"¡¿ADELGAZA?! ¡No!", ok:false}
    ]},
  { q: "¿Qué es comer intuitivo? Caso 89", opciones: [
      {t:"Escuchar hambre y saciedad", r:"¡BIEN! ¡Escuchar cuerpo!", ok:true},
      {t:"Comer sin parar", r:"¡¿SIN PARAR?! ¡No!", ok:false},
      {t:"Contar todo obsesivo", r:"¡¿CONTAR TODO?! ¡No!", ok:false}
    ]},
  { q: "¿Por qué no dietas extremas? Caso 90", opciones: [
      {t:"No sostenibles y rebote", r:"¡BIEN! ¡No sostenibles!", ok:true},
      {t:"Son mágicas", r:"¡¿MÁGICAS?! ¡No!", ok:false},
      {t:"Curan todo", r:"¡¿CURAN?! ¡No!", ok:false}
    ]},
  { q: "¿Fibra soluble qué hace? Caso 91", opciones: [
      {t:"Baja colesterol y sacia", r:"¡BIEN! ¡Soluble power!", ok:true},
      {t:"Nada", r:"¡¿NADA?! ¡Hace!", ok:false},
      {t:"Engorda", r:"¡¿ENGORDA?! ¡No!", ok:false}
    ]},
  { q: "¿Proteína magra? Caso 92", opciones: [
      {t:"Pollo, pescado, huevo, legumbre", r:"¡BIEN! ¡Magra!", ok:true},
      {t:"Chorizo", r:"¡¿CHORIZO?! ¡Grasa!", ok:false},
      {t:"Panceta", r:"¡¿PANCETA?! ¡Grasa!", ok:false}
    ]},
  { q: "¿Cuándo pesar comida? Caso 93", opciones: [
      {t:"Al inicio para aprender", r:"¡BIEN! ¡Para aprender!", ok:true},
      {t:"Siempre obsesivo", r:"¡¿SIEMPRE?! ¡Loco!", ok:false},
      {t:"Nunca", r:"¡¿NUNCA?! ¡A veces ayuda!", ok:false}
    ]},
  { q: "¿Hambre hedónica? Caso 94", opciones: [
      {t:"Comer por placer sin hambre", r:"¡BIEN! ¡Por placer!", ok:true},
      {t:"Panza vacía", r:"¡¿VACÍA?! ¡Real!", ok:false},
      {t:"Baja azúcar", r:"¡¿BAJA?! ¡Real!", ok:false}
    ]},
  { q: "¿Qué pasa si no desayunás? Caso 95", opciones: [
      {t:"Depende, no pasa nada grave", r:"¡BIEN! ¡Depende!", ok:true},
      {t:"Te morís", r:"¡¿TE MORÍS?! ¡No!", ok:false},
      {t:"Engordás 10kg directo", r:"¡¿10KG?! ¡No!", ok:false}
    ]},
  { q: "¿Qué mirar en etiqueta? Caso 96", opciones: [
      {t:"Porción, azúcar, fibra, ingredientes", r:"¡BIEN! ¡Etiqueta!", ok:true},
      {t:"Solo calorías", r:"¡¿SOLO CALORÍAS?! ¡Todo!", ok:false},
      {t:"Color paquete", r:"¡¿COLOR?! ¡No!", ok:false}
    ]},
  { q: "¿Legumbres cuántas veces? Caso 97", opciones: [
      {t:"2 a 4 por semana", r:"¡BIEN! ¡Legumbres!", ok:true},
      {t:"Nunca", r:"¡¿NUNCA?! ¡Fibra!", ok:false},
      {t:"10 por día", r:"¡¿10 POR DÍA?! ¡Mucho!", ok:false}
    ]},
  { q: "¿Frutos secos engordan? Caso 98", opciones: [
      {t:"No, sacian, puñado", r:"¡BIEN! ¡Puñado!", ok:true},
      {t:"Prohibidos", r:"¡¿PROHIBIDOS?! ¡Buenos!", ok:false},
      {t:"500g libre", r:"¡¿500G?! ¡Calóricos!", ok:false}
    ]},
  { q: "¿Yogur cuál elegir? Caso 99", opciones: [
      {t:"Natural sin azúcar", r:"¡BIEN! ¡Natural!", ok:true},
      {t:"Con 20g azúcar", r:"¡¿20G?! ¡Postre!", ok:false},
      {t:"Saborizado light", r:"¡¿LIGHT?! ¡Químico!", ok:false}
    ]},
  { q: "¿Avena engorda? Caso 100", opciones: [
      {t:"No, sacia un montón", r:"¡BIEN! ¡Sacia!", ok:true},
      {t:"Sí, prohibida", r:"¡¿PROHIBIDA?! ¡Buena!", ok:false},
      {t:"Solo de noche engorda", r:"¡¿DE NOCHE?! ¡Reloj!", ok:false}
    ]},
  { q: "¿Qué es mindful eating? Caso 101", opciones: [
      {t:"Comer atento sin celular", r:"¡BIEN! ¡Atento!", ok:true},
      {t:"Comer corriendo", r:"¡¿CORRIENDO?! ¡No sentís!", ok:false},
      {t:"Comer con culpa", r:"¡¿CULPA?! ¡Atento!", ok:false}
    ]},
  { q: "¿Proteína vegetal completa? Caso 102", opciones: [
      {t:"Legumbre + cereal en el día", r:"¡BIEN! ¡Combinación!", ok:true},
      {t:"Solo carne tiene", r:"¡¿SOLO CARNE?! ¡Se combina!", ok:false},
      {t:"No existe", r:"¡¿NO EXISTE?! ¡Sí!", ok:false}
    ]},
  { q: "¿Cuándo comer carbohidratos? Caso 103", opciones: [
      {t:"Cuando tenés más actividad", r:"¡BIEN! ¡Según gasto!", ok:true},
      {t:"Nunca", r:"¡¿NUNCA?! ¡Energía!", ok:false},
      {t:"Solo a las 3am", r:"¡¿3AM?! ¡No!", ok:false}
    ]},
  { q: "¿Qué es densidad calórica? Caso 104", opciones: [
      {t:"Muchas o pocas calorías en poco volumen", r:"¡BIEN! ¡Volumen vs calorías!", ok:true},
      {t:"Peso del plato", r:"¡¿PESO?! ¡No!", ok:false},
      {t:"Color del alimento", r:"¡¿COLOR?! ¡No!", ok:false}
    ]},
  { q: "¿Verduras por día? Caso 105", opciones: [
      {t:"3 a 5 porciones", r:"¡BIEN! ¡Verdura!", ok:true},
      {t:"0 porciones", r:"¡¿0?! ¡Sin vitaminas!", ok:false},
      {t:"10kg", r:"¡¿10KG?! ¡Tampoco!", ok:false}
    ]},
  { q: "¿Fruta por día? Caso 106", opciones: [
      {t:"2 a 4 porciones", r:"¡BIEN! ¡2 a 4!", ok:true},
      {t:"0", r:"¡¿0?! ¡Sin fibra!", ok:false},
      {t:"10kg", r:"¡¿10KG?! ¡Mucho!", ok:false}
    ]},
  { q: "¿Qué es efecto rebote? Caso 107", opciones: [
      {t:"Bajar muy rápido y subir el doble", r:"¡BIEN! ¡Rebote!", ok:true},
      {t:"Rebotar en la cama", r:"¡¿CAMA?! ¡No!", ok:false},
      {t:"Comer fruta da rebote", r:"¡¿FRUTA?! ¡No!", ok:false}
    ]},
  { q: "¿Ayuno quema grasa solo? Caso 108", opciones: [
      {t:"Es herramienta, no magia", r:"¡BIEN! ¡Herramienta!", ok:true},
      {t:"Quema 10kg solo", r:"¡¿10KG SOLO?! ¡No!", ok:false},
      {t:"Te hace inmortal", r:"¡¿INMORTAL?! ¡No!", ok:false}
    ]},
  { q: "¿Keto para todos? Caso 109", opciones: [
      {t:"No, terapéutico específico", r:"¡BIEN! ¡No para todos!", ok:true},
      {t:"Sí, todos siempre", r:"¡¿SIEMPRE?! ¡No!", ok:false},
      {t:"Cura todo", r:"¡¿CURA TODO?! ¡No!", ok:false}
    ]},
  { q: "¿Detox jugos sirve? Caso 110", opciones: [
      {t:"No, hígado y riñón ya hacen", r:"¡BIEN! ¡Tu cuerpo hace!", ok:true},
      {t:"Limpia 10kg toxinas", r:"¡¿10KG?! ¡No!", ok:false},
      {t:"Obligatorio", r:"¡¿OBLIGATORIO?! ¡No!", ok:false}
    ]},
  { q: "¿Porción justa? Caso 111", opciones: [
      {t:"Satisfecho no explotado", r:"¡BIEN! ¡Satisfecho!", ok:true},
      {t:"Hasta reventar", r:"¡¿REVENTAR?! ¡No!", ok:false},
      {t:"Cucharita", r:"¡¿CUCHARITA?! ¡No!", ok:false}
    ]},
  { q: "¿Comer de noche engorda? Caso 112", opciones: [
      {t:"No, total del día manda", r:"¡BIEN! ¡Total manda!", ok:true},
      {t:"Sí, todo grasa", r:"¡¿TODO GRASA?! ¡Mito!", ok:false},
      {t:"Solo proteína engorda", r:"¡¿SOLO PROTEÍNA?! ¡No!", ok:false}
    ]},
  { q: "¿Huevo sube colesterol? Caso 113", opciones: [
      {t:"En mayoría no, es nutritivo", r:"¡BIEN! ¡Huevo bueno!", ok:true},
      {t:"Prohibido", r:"¡¿PROHIBIDO?! ¡No!", ok:false},
      {t:"1 por mes máximo", r:"¡¿1 POR MES?! ¡Más!", ok:false}
    ]},
  { q: "¿Leche es mala? Caso 114", opciones: [
      {t:"No, si te cae bien es buena fuente", r:"¡BIEN! ¡Si cae bien!", ok:true},
      {t:"Veneno para todos", r:"¡¿VENENO?! ¡No!", ok:false},
      {t:"Obligatoria 2L", r:"¡¿2L?! ¡No!", ok:false}
    ]},
  { q: "¿Gluten hace mal a todos? Caso 115", opciones: [
      {t:"No, solo celíacos o sensibles", r:"¡BIEN! ¡Solo celíacos!", ok:true},
      {t:"Sí, a todos", r:"¡¿A TODOS?! ¡No!", ok:false},
      {t:"Engorda a todos", r:"¡¿ENGORDA?! ¡No!", ok:false}
    ]},
  { q: "¿NEAT qué es? Caso 116", opciones: [
      {t:"Movimiento fuera del gym", r:"¡BIEN! ¡Caminar!", ok:true},
      {t:"Comer sin parar", r:"¡¿SIN PARAR?! ¡No!", ok:false},
      {t:"Dormir 20hs", r:"¡¿20HS?! ¡No!", ok:false}
    ]},
  { q: "¿Suplemento proteína necesario? Caso 117", opciones: [
      {t:"Solo si no llegás con comida", r:"¡BIEN! ¡Comida primero!", ok:true},
      {t:"Obligatorio siempre", r:"¡¿OBLIGATORIO?! ¡No!", ok:false},
      {t:"Reemplaza comidas", r:"¡¿REEMPLAZA?! ¡No!", ok:false}
    ]},
  { q: "¿Creatina engorda? Caso 118", opciones: [
      {t:"No, retiene agua muscular", r:"¡BIEN! ¡Agua muscular!", ok:true},
      {t:"Sí, 10kg grasa", r:"¡¿GRASA?! ¡No!", ok:false},
      {t:"Te hace daño siempre", r:"¡¿SIEMPRE?! ¡Segura!", ok:false}
    ]},
  { q: "¿Qué es plato saludable? Caso 119", opciones: [
      {t:"Mitad verduras, cuarto proteína, cuarto cereal", r:"¡BIEN! ¡Plato ideal!", ok:true},
      {t:"Todo frito", r:"¡¿TODO FRITO?! ¡No!", ok:false},
      {t:"Solo carne", r:"¡¿SOLO CARNE?! ¡No!", ok:false}
    ]},
  { q: "¿Snacks saludables? Caso 120", opciones: [
      {t:"Fruta, yogur natural, frutos secos", r:"¡BIEN! ¡Snacks reales!", ok:true},
      {t:"Papas fritas de paquete", r:"¡¿PAPAS?! ¡Ultra!", ok:false},
      {t:"Gaseosa", r:"¡¿GASEOSA?! ¡No!", ok:false}
    ]},
  { q: "¿Edulcorante engorda? Caso 121", opciones: [
      {t:"No, sin calorías", r:"¡BIEN! ¡Sin calorías!", ok:true},
      {t:"Engorda más que azúcar", r:"¡¿MÁS?! ¡No!", ok:false},
      {t:"Te mata al instante", r:"¡¿TE MATA?! ¡No!", ok:false}
    ]},
  { q: "¿Alcohol engorda? Caso 122", opciones: [
      {t:"Sí, 7kcal por gramo vacío", r:"¡BIEN! ¡Vacías!", ok:true},
      {t:"No, cero", r:"¡¿CERO?! ¡Tiene!", ok:false},
      {t:"Adelgaza", r:"¡¿ADELGAZA?! ¡No!", ok:false}
    ]},
  { q: "¿Qué es comer intuitivo? Caso 123", opciones: [
      {t:"Escuchar hambre y saciedad", r:"¡BIEN! ¡Escuchar cuerpo!", ok:true},
      {t:"Comer sin parar", r:"¡¿SIN PARAR?! ¡No!", ok:false},
      {t:"Contar todo obsesivo", r:"¡¿CONTAR TODO?! ¡No!", ok:false}
    ]},
  { q: "¿Por qué no dietas extremas? Caso 124", opciones: [
      {t:"No sostenibles y rebote", r:"¡BIEN! ¡No sostenibles!", ok:true},
      {t:"Son mágicas", r:"¡¿MÁGICAS?! ¡No!", ok:false},
      {t:"Curan todo", r:"¡¿CURAN?! ¡No!", ok:false}
    ]},
  { q: "¿Fibra soluble qué hace? Caso 125", opciones: [
      {t:"Baja colesterol y sacia", r:"¡BIEN! ¡Soluble power!", ok:true},
      {t:"Nada", r:"¡¿NADA?! ¡Hace!", ok:false},
      {t:"Engorda", r:"¡¿ENGORDA?! ¡No!", ok:false}
    ]},
  { q: "¿Proteína magra? Caso 126", opciones: [
      {t:"Pollo, pescado, huevo, legumbre", r:"¡BIEN! ¡Magra!", ok:true},
      {t:"Chorizo", r:"¡¿CHORIZO?! ¡Grasa!", ok:false},
      {t:"Panceta", r:"¡¿PANCETA?! ¡Grasa!", ok:false}
    ]},
  { q: "¿Cuándo pesar comida? Caso 127", opciones: [
      {t:"Al inicio para aprender", r:"¡BIEN! ¡Para aprender!", ok:true},
      {t:"Siempre obsesivo", r:"¡¿SIEMPRE?! ¡Loco!", ok:false},
      {t:"Nunca", r:"¡¿NUNCA?! ¡A veces ayuda!", ok:false}
    ]},
  { q: "¿Hambre hedónica? Caso 128", opciones: [
      {t:"Comer por placer sin hambre", r:"¡BIEN! ¡Por placer!", ok:true},
      {t:"Panza vacía", r:"¡¿VACÍA?! ¡Real!", ok:false},
      {t:"Baja azúcar", r:"¡¿BAJA?! ¡Real!", ok:false}
    ]},
  { q: "¿Qué pasa si no desayunás? Caso 129", opciones: [
      {t:"Depende, no pasa nada grave", r:"¡BIEN! ¡Depende!", ok:true},
      {t:"Te morís", r:"¡¿TE MORÍS?! ¡No!", ok:false},
      {t:"Engordás 10kg directo", r:"¡¿10KG?! ¡No!", ok:false}
    ]},
  { q: "¿Qué mirar en etiqueta? Caso 130", opciones: [
      {t:"Porción, azúcar, fibra, ingredientes", r:"¡BIEN! ¡Etiqueta!", ok:true},
      {t:"Solo calorías", r:"¡¿SOLO CALORÍAS?! ¡Todo!", ok:false},
      {t:"Color paquete", r:"¡¿COLOR?! ¡No!", ok:false}
    ]},
  { q: "¿Legumbres cuántas veces? Caso 131", opciones: [
      {t:"2 a 4 por semana", r:"¡BIEN! ¡Legumbres!", ok:true},
      {t:"Nunca", r:"¡¿NUNCA?! ¡Fibra!", ok:false},
      {t:"10 por día", r:"¡¿10 POR DÍA?! ¡Mucho!", ok:false}
    ]},
  { q: "¿Frutos secos engordan? Caso 132", opciones: [
      {t:"No, sacian, puñado", r:"¡BIEN! ¡Puñado!", ok:true},
      {t:"Prohibidos", r:"¡¿PROHIBIDOS?! ¡Buenos!", ok:false},
      {t:"500g libre", r:"¡¿500G?! ¡Calóricos!", ok:false}
    ]},
  { q: "¿Yogur cuál elegir? Caso 133", opciones: [
      {t:"Natural sin azúcar", r:"¡BIEN! ¡Natural!", ok:true},
      {t:"Con 20g azúcar", r:"¡¿20G?! ¡Postre!", ok:false},
      {t:"Saborizado light", r:"¡¿LIGHT?! ¡Químico!", ok:false}
    ]},
  { q: "¿Avena engorda? Caso 134", opciones: [
      {t:"No, sacia un montón", r:"¡BIEN! ¡Sacia!", ok:true},
      {t:"Sí, prohibida", r:"¡¿PROHIBIDA?! ¡Buena!", ok:false},
      {t:"Solo de noche engorda", r:"¡¿DE NOCHE?! ¡Reloj!", ok:false}
    ]},
  { q: "¿Qué es mindful eating? Caso 135", opciones: [
      {t:"Comer atento sin celular", r:"¡BIEN! ¡Atento!", ok:true},
      {t:"Comer corriendo", r:"¡¿CORRIENDO?! ¡No sentís!", ok:false},
      {t:"Comer con culpa", r:"¡¿CULPA?! ¡Atento!", ok:false}
    ]},
  { q: "¿Proteína vegetal completa? Caso 136", opciones: [
      {t:"Legumbre + cereal en el día", r:"¡BIEN! ¡Combinación!", ok:true},
      {t:"Solo carne tiene", r:"¡¿SOLO CARNE?! ¡Se combina!", ok:false},
      {t:"No existe", r:"¡¿NO EXISTE?! ¡Sí!", ok:false}
    ]},
  { q: "¿Cuándo comer carbohidratos? Caso 137", opciones: [
      {t:"Cuando tenés más actividad", r:"¡BIEN! ¡Según gasto!", ok:true},
      {t:"Nunca", r:"¡¿NUNCA?! ¡Energía!", ok:false},
      {t:"Solo a las 3am", r:"¡¿3AM?! ¡No!", ok:false}
    ]},
  { q: "¿Qué es densidad calórica? Caso 138", opciones: [
      {t:"Muchas o pocas calorías en poco volumen", r:"¡BIEN! ¡Volumen vs calorías!", ok:true},
      {t:"Peso del plato", r:"¡¿PESO?! ¡No!", ok:false},
      {t:"Color del alimento", r:"¡¿COLOR?! ¡No!", ok:false}
    ]},
  { q: "¿Verduras por día? Caso 139", opciones: [
      {t:"3 a 5 porciones", r:"¡BIEN! ¡Verdura!", ok:true},
      {t:"0 porciones", r:"¡¿0?! ¡Sin vitaminas!", ok:false},
      {t:"10kg", r:"¡¿10KG?! ¡Tampoco!", ok:false}
    ]},
  { q: "¿Fruta por día? Caso 140", opciones: [
      {t:"2 a 4 porciones", r:"¡BIEN! ¡2 a 4!", ok:true},
      {t:"0", r:"¡¿0?! ¡Sin fibra!", ok:false},
      {t:"10kg", r:"¡¿10KG?! ¡Mucho!", ok:false}
    ]},
  { q: "¿Qué es efecto rebote? Caso 141", opciones: [
      {t:"Bajar muy rápido y subir el doble", r:"¡BIEN! ¡Rebote!", ok:true},
      {t:"Rebotar en la cama", r:"¡¿CAMA?! ¡No!", ok:false},
      {t:"Comer fruta da rebote", r:"¡¿FRUTA?! ¡No!", ok:false}
    ]},
  { q: "¿Ayuno quema grasa solo? Caso 142", opciones: [
      {t:"Es herramienta, no magia", r:"¡BIEN! ¡Herramienta!", ok:true},
      {t:"Quema 10kg solo", r:"¡¿10KG SOLO?! ¡No!", ok:false},
      {t:"Te hace inmortal", r:"¡¿INMORTAL?! ¡No!", ok:false}
    ]},
  { q: "¿Keto para todos? Caso 143", opciones: [
      {t:"No, terapéutico específico", r:"¡BIEN! ¡No para todos!", ok:true},
      {t:"Sí, todos siempre", r:"¡¿SIEMPRE?! ¡No!", ok:false},
      {t:"Cura todo", r:"¡¿CURA TODO?! ¡No!", ok:false}
    ]},
  { q: "¿Detox jugos sirve? Caso 144", opciones: [
      {t:"No, hígado y riñón ya hacen", r:"¡BIEN! ¡Tu cuerpo hace!", ok:true},
      {t:"Limpia 10kg toxinas", r:"¡¿10KG?! ¡No!", ok:false},
      {t:"Obligatorio", r:"¡¿OBLIGATORIO?! ¡No!", ok:false}
    ]},
  { q: "¿Porción justa? Caso 145", opciones: [
      {t:"Satisfecho no explotado", r:"¡BIEN! ¡Satisfecho!", ok:true},
      {t:"Hasta reventar", r:"¡¿REVENTAR?! ¡No!", ok:false},
      {t:"Cucharita", r:"¡¿CUCHARITA?! ¡No!", ok:false}
    ]},
  { q: "¿Comer de noche engorda? Caso 146", opciones: [
      {t:"No, total del día manda", r:"¡BIEN! ¡Total manda!", ok:true},
      {t:"Sí, todo grasa", r:"¡¿TODO GRASA?! ¡Mito!", ok:false},
      {t:"Solo proteína engorda", r:"¡¿SOLO PROTEÍNA?! ¡No!", ok:false}
    ]},
  { q: "¿Huevo sube colesterol? Caso 147", opciones: [
      {t:"En mayoría no, es nutritivo", r:"¡BIEN! ¡Huevo bueno!", ok:true},
      {t:"Prohibido", r:"¡¿PROHIBIDO?! ¡No!", ok:false},
      {t:"1 por mes máximo", r:"¡¿1 POR MES?! ¡Más!", ok:false}
    ]},
  { q: "¿Leche es mala? Caso 148", opciones: [
      {t:"No, si te cae bien es buena fuente", r:"¡BIEN! ¡Si cae bien!", ok:true},
      {t:"Veneno para todos", r:"¡¿VENENO?! ¡No!", ok:false},
      {t:"Obligatoria 2L", r:"¡¿2L?! ¡No!", ok:false}
    ]},
  { q: "¿Gluten hace mal a todos? Caso 149", opciones: [
      {t:"No, solo celíacos o sensibles", r:"¡BIEN! ¡Solo celíacos!", ok:true},
      {t:"Sí, a todos", r:"¡¿A TODOS?! ¡No!", ok:false},
      {t:"Engorda a todos", r:"¡¿ENGORDA?! ¡No!", ok:false}
    ]},
  { q: "¿NEAT qué es? Caso 150", opciones: [
      {t:"Movimiento fuera del gym", r:"¡BIEN! ¡Caminar, subir escaleras! ¡Llegaste a 150!", ok:true},
      {t:"Comer sin parar", r:"¡¿SIN PARAR?! ¡No! ¡Movimiento!", ok:false},
      {t:"Dormir 20hs", r:"¡¿20HS?! ¡No! ¡Movimiento!", ok:false}
    ]},
]

function mezclar(arr){ return [...arr].sort(()=>Math.random()-0.5) }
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
  const [orden,setOrden]=useState(()=>mezclar(BANCO))
  const [pos,setPos]=useState(0)
  const [show,setShow]=useState(false)
  const [hablando,setHablando]=useState(false)
  const [resp,setResp]=useState(null)
  const [score,setScore]=useState(0)
  const [terminado,setTerminado]=useState(false)
  useEffect(()=>{ window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged = ()=>window.speechSynthesis.getVoices() },[])
  const p = orden[pos]
  const seleccion = resp !== null && p ? p.opciones[resp] : null
  const siguiente = () => {
    window.speechSynthesis.cancel()
    setResp(null); setShow(false); setHablando(false)
    if(pos+1 >= orden.length) setTerminado(true)
    else setPos(pos+1)
  }
  const reiniciar = () => {
    window.speechSynthesis.cancel()
    setOrden(mezclar(BANCO))
    setPos(0); setResp(null); setShow(false); setScore(0); setTerminado(false); setInicio(false)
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
          <p style={{fontSize:11, color:'#888', marginTop:10}}>{BANCO.length} preguntas, sin repetidas</p>
        </div>
      </div>
    )
  }
  if(terminado){
    return(
      <div style={{minHeight:'100vh', background:'#fff7ed', display:'flex', alignItems:'center', justifyContent:'center', padding:16, fontFamily:'system-ui'}}>
        <div style={{maxWidth:420, width:'100%', background:'white', padding:24, borderRadius:28, border:'3px solid #fecdd3', textAlign:'center'}}>
          <div style={{fontSize:60}}>🍅🥦</div>
          <h2 style={{margin:'10px 0 0'}}>¡Terminaste!</h2>
          <p style={{fontSize:18, fontWeight:800}}>Sacaste {score} de {BANCO.length} 🍅</p>
          <button onClick={reiniciar} style={{width:'100%', marginTop:10, padding:14, borderRadius:16, border:'none', background:'#f43f5e', color:'white', fontWeight:800, cursor:'pointer'}}>JUGAR DE NUEVO →</button>
        </div>
      </div>
    )
  }
  return(
    <div style={{minHeight:'100vh', background:'#fff7ed', padding:16, fontFamily:'system-ui', display:'flex', justifyContent:'center'}}>
      <style>{`@keyframes flotar{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}} @keyframes enojado{0%{transform:translateX(0)}20%{transform:translateX(-12px) rotate(-6deg)}40%{transform:translateX(12px) rotate(6deg)}60%{transform:translateX(-12px)}80%{transform:translateX(12px)}100%{transform:translateX(0)}} @keyframes feliz{0%{transform:scale(1)}50%{transform:scale(1.35)}100%{transform:scale(1)}} .vegetal{animation:flotar 1.6s ease-in-out infinite} .gritando-enojado{animation:enojado 0.12s infinite} .gritando-feliz{animation:feliz 0.2s infinite}`}</style>
      <div style={{maxWidth:460, width:'100%'}}>
        <div style={{textAlign:'center'}}><div style={{display:'inline-block', background:'white', padding:'8px 16px', borderRadius:20, fontWeight:800, boxShadow:'0 2px 8px rgba(0,0,0,0.06)', border:'1px solid #ffe4e6'}}>Pregunta {pos+1} de {BANCO.length} • 🥦 {score} 🍅</div></div>
        <div style={{background:'white', padding:22, borderRadius:28, marginTop:12, border:'3px solid #fecdd3', boxShadow:'0 8px 20px rgba(0,0,0,0.05)'}}>
          <p style={{fontSize:19, lineHeight:1.3, margin:0}}><b>{p.q}</b></p>
          <div style={{marginTop:14}}>
            {p.opciones.map((op,idx)=><button key={idx} disabled={show} onClick={()=>{setResp(idx); setShow(true); if(op.ok) setScore(s=>s+1); hablar(op.r,setHablando)}} style={{display:'block', width:'100%', padding:14, margin:'10px 0', borderRadius:16, border:'2.5px solid #fecdd3', fontWeight:600, textAlign:'left', background: show && idx===resp ? (op.ok?'#dcfce7':'#fee2e2') : 'white', cursor:'pointer'}}>{op.t}</button>)}
          </div>
        </div>
        {show && seleccion && <div style={{marginTop:18, background:'white', border:`4px solid ${seleccion.ok?'#86efac':'#fca5a5'}`, padding:18, borderRadius:28, display:'flex', gap:14, boxShadow:'0 8px 20px rgba(0,0,0,0.06)', alignItems:'center'}}>
          <div style={{fontSize:72, flexShrink:0}} className={hablando ? (seleccion.ok ? 'gritando-feliz vegetal' : 'gritando-enojado vegetal') : 'vegetal'}>{seleccion.ok?'🍅':'🥦'}</div>
          <div style={{flex:1, minWidth:0}}><div style={{fontSize:11, fontWeight:900, color: seleccion.ok?'#16a34a':'#ef4444'}}>{hablando ? (seleccion.ok ? '🍅 HABLANDO...' : '🥦 GRITANDO ENOJADO...') : ''} {seleccion.ok?'TOMATITO FELIZ':'BROCOLI ENOJADO'}</div><p style={{fontWeight:800, fontSize:16, marginTop:6, lineHeight:1.25, wordBreak:'break-word'}}>{seleccion.r}</p><button onClick={siguiente} style={{display:'block', width:'100%', padding:14, borderRadius:16, border:'none', background:'#f43f5e', color:'white', fontWeight:800, marginTop:12, cursor:'pointer'}}>{pos+1 >= BANCO.length ? 'VER RESULTADO →' : 'SIGUIENTE →'}</button></div>
        </div>}
      </div>
    </div>
  )
}