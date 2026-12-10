// Content module for Conjuga: i18n, grammar exercises, phrases, article words.

export const I18N = {
  es: {
    tagline: "rebana · practica · domina",
    modeAfirm: "Afirmativo", modeNeg: "Negativo",
    tabConjugar: "Conjugar", tabArticulos: "Artículos", tabPreposiciones: "Preposiciones", tabVocabulario: "Vocabulario", tabFrases: "Frases rápidas", tabAlgun: "Algún vs Ningún", tabSerEstar: "Ser vs Estar", tabNormas: "Cap. 2 — Normas y hábitos", tabPerifrasis: "Cap. 3 — Perífrasis", tabImpPron: "Cap. 5 — Imperativo + pronombres", tabPronombres: "Cap. 8 — Pronombres", tabExamen: "Examen",
    tabSentir: "Sentir / Parecer", tabMapas: "Mapas de conjugación", tabCambio: "Verbos de cambio", tabTampoco: "También / Tampoco",
    tpTheory: "Teoría", tpRule: "Regla", tpCorrection: "Corrección",
    mapTitle: "Mapas de conjugación", mapBody: "Una tarjeta por tiempo verbal con todas las terminaciones de un vistazo. Útil para repasar antes de practicar.", mapPerson: "Persona", irrTapHint: "Toca un verbo para ver su conjugación irregular en este tiempo.", irrLabel: "Irregulares más comunes",
    svTitle: "Sentir vs Sentirse · Parecer vs Parecerse",
    svBody: "Cuatro verbos que se confunden todo el tiempo. Sentir y parecer miran hacia fuera; sentirse y parecerse miran hacia dentro y hacia el parecido.",
    svRefTitle: "Tarjeta de referencia",
    svColVerb: "Verbo", svColUse: "Uso", svColEx: "Ejemplo",
    svFillTitle: "Completa la frase", svFillSentir: "Sentir / Sentirse", svFillParecer: "Parecer / Parecerse", svFillMix: "Mezcla de los cuatro",
    svMcTitle: "Elige la forma correcta", svTransTitle: "Traduce al español", svChatTitle: "Conversación guiada (IA)",
    svChatIntro: "Charla con el tutor y usa los cuatro verbos de forma natural. Los verbos que ya has usado se marcan en verde.",
    svChatStart: "Empezar conversación", svChatPh: "Escribe en español…",
    svCheck: "Comprobar", svReset: "Reiniciar", svScore: "Aciertos", svAnswered: "respondidas",
    svGen: "✦ Nuevas preguntas (IA)", svGenBusy: "Generando…",
    svRight: "¡Correcto!", svWrongWas: "Era:", svTransPh: "Escribe la frase en español…", svHintNote: "Pista",
    greetingM: "¡Buenos días!", greetingT: "¡Buenas tardes!", greetingN: "¡Buenas noches!",
    heroTitle: "¿Listo para conjugar?",
    heroBody: "La tabla muestra las conjugaciones para estudiar. Cuando quieras jugar, toca una casilla: se ocultan las respuestas y te toca escribirlas.",
    mastered: "dominadas", learning: "en marcha", ofTotal: "del total", quickRound: "Ronda rápida ▸",
    searchPh: "Buscar verbo… (hablar, to eat)", order: "Orden", orderFreq: "Frecuencia", orderAZ: "A–Z", orderWeak: "Más flojos",
    tensesLabel: "Tiempos (columnas)", nonPersonalLabel: "Formas no personales", participioLabel: "Participio", gerundioLabel: "Gerundio", statusLabel: "Estado", filterAll: "Todos", filterMyList: "★ Mi lista", filterLearning: "Aprendiendo", filterMastered: "Dominados", filterNew: "Nuevos",
    typeLabel: "Tipo de verbo", typeAll: "Todos", typeRegular: "Regulares", typeIrregular: "Irregulares", typeReflexive: "Reflexivos", typeGustar: "Como gustar",
    showing: "Mostrando", verbsWord: "verbos", legendNew: "Nuevo", legendLearning: "Aprendiendo", legendMastered: "Dominado", showAllBtn: "Mostrar todos", showLess: "Mostrar menos",
    noVerbs: "Sin verbos aquí", noVerbsHint: "Prueba otro filtro o limpia la búsqueda.", verbCol: "Verbo",
    playHint: "toca para jugar",
    back: "‹ Volver al tablero", backToDrill: "‹ Volver al ejercicio", checkAll: "Comprobar todo", hintBtn: "💡 Pista", reveal: "Mostrar",
    pressEnter: "Pulsa", toCheck: "para comprobar cada respuesta", solved: "resueltas", was: "era", nice: "¡bien!",
    clozeTitle: "Frases con espacios", clozeBtnTitle: "Generar frases con espacios en blanco (IA)", clozeIntro: "Completa cada frase con la forma correcta:", clozeRegen: "↻ Nuevas frases", clozeBusy: "Escribiendo frases…", clozeFallback: "Sin conexión con la IA — aquí tienes práctica extra del mismo tiempo:",
    perfectMsg: "¡Perfecto! Lo dominaste 🌟", greatMsg: "¡Muy bien! Casi lo tienes 💪", keepMsg: "¡Sigue practicando, vas bien! 🌱",
    addToList: "¿Te costó? ★ Añádelo a tu lista", inList: "★ En tu lista de repaso", again: "↻ Otra vez", nextVerb: "Siguiente verbo ▸", backBoard: "Volver al tablero", streakWord: "racha",
    level: "Nivel",
    artTitle: "¿El o la?", artBody: "El género en español engaña: el mapa, la mano, el agua. Elige el artículo correcto. ¿Se acaban? Genera palabras nuevas con la IA.",
    artGenerate: "✦ Nuevas palabras (IA)", artGenerating: "Buscando palabras traicioneras…", artAddPh: "palabra (ej. mapa)", artAddBtn: "Añadir", artMyWords: "★ Mis palabras difíciles", artMyEmpty: "Guarda aquí las palabras que te confunden — desde el juego o escríbelas tú.", artSeeDict: "Ver en SpanishDict ↗", artStar: "★ Guardar palabra", artStarred: "★ Guardada",
    prepTitle: "Preposiciones", prepBody: "El eterno por vs para, las preposiciones de tiempo, y las combinaciones que hay que memorizar.", prepPorPara: "Por vs Para", prepTiempo: "Tiempo (desde hace…)", prepComunes: "Comunes (a, de, en…)",
    vocTitle: "Vocabulario por tema", vocBody: "Escribe un tema y la IA genera vocabulario útil con ejemplos.", vocPh: "ej. en el aeropuerto, cocina, negocios…", vocGen: "✦ Generar", vocBusy: "Generando vocabulario…", vocSave: "★ Guardar lista", vocSaved: "Guardada ✓", vocMyLists: "Mis listas", vocOpen: "Abrir", vocDel: "Borrar", vocEmpty: "Tus listas guardadas aparecerán aquí.",
    frTitle: "Frases rápidas", frBody: "Para cuando el cerebro se congela: muletillas, cortesía y reacciones. Toca una frase para copiarla.", frSearchPh: "Buscar frase…", frCopied: "Copiada ✓",
    algTitle: "Algún vs Ningún", algBody: "Los indefinidos: cuándo hay algo, cuándo no hay nada, y la famosa doble negación.",
    seTitle: "Ser vs Estar", seBody: "Los dos verbos «to be». Qué eres vs cómo estás — con los casos que engañan.",
    normTitle: "Normas, hábitos y consejos", normBody: "Expresa prohibición, obligación, impersonalidad y hábitos: se prohíbe, es obligatorio, se + verbo, soler + infinitivo.",
    periTitle: "Perífrasis y duración", periBody: "Construcciones con gerundio e infinitivo para hablar de duración, continuidad, inicio, repetición y acciones recientes.",
    impTitle: "Imperativo y colocación de pronombres", impBody: "En el imperativo afirmativo los pronombres van detrás y unidos al verbo; en el negativo van delante y separados.",
    proTitle: "Pronombres: lo · la · le · los · las · les", proBody: "Objeto directo, objeto indirecto, y el misterioso «se lo dije».",
    exTitle: "Examen general", exBody: "35 preguntas mezclando todo: conjugación, artículos, preposiciones, indefinidos, ser/estar, normas, perífrasis, imperativo y pronombres.", exStart: "Empezar examen ▸", exQuestion: "Pregunta", exRetake: "↻ Otro examen", exScoreMsg: "Tu resultado",
    quizNext: "Siguiente ▸", quizFinish: "Ver resultado ▸", quizCorrect: "¡Bien!", quizWrong: "La respuesta era", quizRetry: "↻ Otra ronda", quizOf: "de", quizDoneTitle: "¡Ronda completada!",
    rules: "Las reglas", examples: "Ejemplos",
    nbTitle: "Cuaderno", nbNotes: "Notas", nbChat: "Asistente", nbNotesPh: "Apunta aquí tus dudas, reglas, trucos…\n\n— se guarda solo", nbSaved: "Guardado ✓", nbChatPh: "Pregúntame cualquier duda…", nbSend: "Enviar", nbThinking: "Pensando…", nbHello: "¡Hola! Soy tu tutor de español. Pregúntame lo que sea: una regla, una palabra, o por qué «se lo dije» lleva «se». 🌱", nbError: "No pude conectar con la IA. Inténtalo de nuevo en un momento.",
    aiOffline: "La IA no está disponible ahora — usando el modo sin conexión.",
    langToggleTitle: "Change interface to English",
    micTitle: "Practicar en voz alta", noVoice: "Tu navegador no soporta reconocimiento de voz — prueba en Chrome.",
    quizGenBtn: "✦ Preguntas nuevas (IA)", quizGenBusy: "Generando…", examGenBtn: "✦ Examen nuevo (IA)", artViewAll: "Ver todas mis palabras ›", artListTitle: "Mis palabras difíciles"
  },
  en: {
    tagline: "slice · practice · master",
    modeAfirm: "Affirmative", modeNeg: "Negative",
    tabConjugar: "Conjugate", tabArticulos: "Articles", tabPreposiciones: "Prepositions", tabVocabulario: "Vocabulary", tabFrases: "Quick phrases", tabAlgun: "Algún vs Ningún", tabSerEstar: "Ser vs Estar", tabNormas: "Ch. 2 — Rules & habits", tabPerifrasis: "Ch. 3 — Verbal periphrases", tabImpPron: "Ch. 5 — Imperative + pronouns", tabPronombres: "Ch. 8 — Pronouns", tabExamen: "Exam",
    tabSentir: "Sentir / Parecer", tabMapas: "Conjugation maps", tabCambio: "Verbos de cambio", tabTampoco: "También / Tampoco",
    tpTheory: "Theory", tpRule: "Rule", tpCorrection: "Correction",
    mapTitle: "Conjugation maps", mapBody: "One card per tense with every ending at a glance. Handy for a quick review before you practise.", mapPerson: "Person", irrTapHint: "Tap a verb to see how it looks when it's irregular in this tense.", irrLabel: "Most common irregulars",
    svTitle: "Sentir vs Sentirse · Parecer vs Parecerse",
    svBody: "Four verbs that get mixed up constantly. Sentir and parecer look outward; sentirse and parecerse look inward and at resemblance.",
    svRefTitle: "Quick reference",
    svColVerb: "Verb", svColUse: "Use", svColEx: "Example",
    svFillTitle: "Fill in the blank", svFillSentir: "Sentir / Sentirse", svFillParecer: "Parecer / Parecerse", svFillMix: "All four mixed",
    svMcTitle: "Choose the right form", svTransTitle: "Translate into Spanish", svChatTitle: "Guided conversation (AI)",
    svChatIntro: "Chat with the tutor and use all four verbs naturally. Verbs you've already used turn green.",
    svChatStart: "Start conversation", svChatPh: "Write in Spanish…",
    svCheck: "Check", svReset: "Reset", svScore: "Correct", svAnswered: "answered",
    svGen: "✦ New questions (AI)", svGenBusy: "Generating…",
    svRight: "Correct!", svWrongWas: "Answer:", svTransPh: "Write the sentence in Spanish…", svHintNote: "Hint",
    greetingM: "Good morning!", greetingT: "Good afternoon!", greetingN: "Good evening!",
    heroTitle: "Ready to conjugate?",
    heroBody: "The table shows all conjugations for studying. When you want to play, tap a cell: answers hide and you type them from memory.",
    mastered: "mastered", learning: "in progress", ofTotal: "overall", quickRound: "Quick round ▸",
    searchPh: "Search verbs… (hablar, to eat)", order: "Sort", orderFreq: "Frequency", orderAZ: "A–Z", orderWeak: "Weakest first",
    tensesLabel: "Tenses (columns)", nonPersonalLabel: "Non-personal forms", participioLabel: "Participle", gerundioLabel: "Gerund", statusLabel: "Status", filterAll: "All", filterMyList: "★ My list", filterLearning: "Learning", filterMastered: "Mastered", filterNew: "New",
    typeLabel: "Verb type", typeAll: "All", typeRegular: "Regular", typeIrregular: "Irregular", typeReflexive: "Reflexive", typeGustar: "Gustar-like",
    showing: "Showing", verbsWord: "verbs", legendNew: "New", legendLearning: "Learning", legendMastered: "Mastered", showAllBtn: "Show all", showLess: "Show fewer",
    noVerbs: "No verbs here", noVerbsHint: "Try another filter or clear the search.", verbCol: "Verb",
    playHint: "tap to play",
    back: "‹ Back to board", backToDrill: "‹ Back to exercise", checkAll: "Check all", hintBtn: "💡 Hint", reveal: "Reveal",
    pressEnter: "Press", toCheck: "to check each answer", solved: "solved", was: "it was", nice: "nice!",
    clozeTitle: "Fill-in-the-blank sentences", clozeBtnTitle: "Generate fill-in-the-blank sentences (AI)", clozeIntro: "Complete each sentence with the correct form:", clozeRegen: "↻ New sentences", clozeBusy: "Writing sentences…", clozeFallback: "Couldn't reach the AI — here's extra practice of the same tense instead:",
    perfectMsg: "Perfect! You've mastered it 🌟", greatMsg: "Great job! Almost there 💪", keepMsg: "Keep practicing, you're on track 🌱",
    addToList: "Was it tough? ★ Add it to your list", inList: "★ On your review list", again: "↻ Again", nextVerb: "Next verb ▸", backBoard: "Back to board", streakWord: "streak",
    level: "Level",
    artTitle: "¿El or la?", artBody: "Spanish gender is sneaky: el mapa, la mano, el agua. Pick the right article. Run out? Generate fresh words with AI.",
    artGenerate: "✦ New words (AI)", artGenerating: "Finding treacherous words…", artAddPh: "word (e.g. mapa)", artAddBtn: "Add", artMyWords: "★ My tricky words", artMyEmpty: "Save the words that confuse you here — from the game, or type them in.", artSeeDict: "See on SpanishDict ↗", artStar: "★ Save word", artStarred: "★ Saved",
    prepTitle: "Prepositions", prepBody: "The eternal por vs para, time prepositions, and the combos you just have to memorize.", prepPorPara: "Por vs Para", prepTiempo: "Time (desde hace…)", prepComunes: "Common (a, de, en…)",
    vocTitle: "Vocabulary by topic", vocBody: "Type any topic and the AI generates useful vocabulary with examples.", vocPh: "e.g. at the airport, cooking, business…", vocGen: "✦ Generate", vocBusy: "Generating vocabulary…", vocSave: "★ Save list", vocSaved: "Saved ✓", vocMyLists: "My lists", vocOpen: "Open", vocDel: "Delete", vocEmpty: "Your saved lists will appear here.",
    frTitle: "Quick phrases", frBody: "For when your brain freezes: fillers, courtesy and reactions. Tap a phrase to copy it.", frSearchPh: "Search phrases…", frCopied: "Copied ✓",
    algTitle: "Algún vs Ningún", algBody: "The indefinites: when there's something, when there's nothing, and the famous double negative.",
    seTitle: "Ser vs Estar", seBody: "The two verbs «to be». What you are vs how you are — with the cases that trick you.",
    normTitle: "Rules, habits & advice", normBody: "Express prohibition, obligation, impersonality, and habits: se prohíbe, es obligatorio, se + verb, soler + infinitive.",
    periTitle: "Periphrases & duration", periBody: "Gerund and infinitive constructions to talk about duration, continuity, starting, repeating, and recent actions.",
    impTitle: "Imperative & pronoun placement", impBody: "In the affirmative imperative pronouns attach after the verb; in the negative they go before it, separately.",
    proTitle: "Pronouns: lo · la · le · los · las · les", proBody: "Direct object, indirect object, and the mysterious «se lo dije».",
    exTitle: "General exam", exBody: "35 questions mixing everything: conjugation, articles, prepositions, indefinites, ser/estar, rules, periphrases, imperative and pronouns.", exStart: "Start exam ▸", exQuestion: "Question", exRetake: "↻ New exam", exScoreMsg: "Your result",
    quizNext: "Next ▸", quizFinish: "See result ▸", quizCorrect: "Correct!", quizWrong: "The answer was", quizRetry: "↻ Another round", quizOf: "of", quizDoneTitle: "Round complete!",
    rules: "The rules", examples: "Examples",
    nbTitle: "Notebook", nbNotes: "Notes", nbChat: "Assistant", nbNotesPh: "Jot down doubts, rules, tricks…\n\n— saves automatically", nbSaved: "Saved ✓", nbChatPh: "Ask me anything…", nbSend: "Send", nbThinking: "Thinking…", nbHello: "Hi! I'm your Spanish tutor. Ask me anything: a rule, a word, or why «se lo dije» uses «se». 🌱", nbError: "Couldn't reach the AI. Please try again in a moment.",
    aiOffline: "AI isn't available right now — using offline mode.",
    langToggleTitle: "Cambiar la interfaz a español",
    micTitle: "Practice out loud", noVoice: "Your browser doesn't support voice recognition — try Chrome.",
    quizGenBtn: "✦ New questions (AI)", quizGenBusy: "Generating…", examGenBtn: "✦ New exam (AI)", artViewAll: "View all my words ›", artListTitle: "My tricky words"
  }
};

// ---------- Articles (gender) ----------
export const ARTICLE_SEED = [
  {w:"mapa",art:"el",en:"map",note:{es:"Muchas palabras en -ma (de origen griego) son masculinas.",en:"Many -ma words (Greek origin) are masculine."}},
  {w:"mano",art:"la",en:"hand",note:{es:"Excepción clásica: termina en -o pero es femenina.",en:"Classic exception: ends in -o but is feminine."}},
  {w:"problema",art:"el",en:"problem",note:{es:"-ma griego → masculino: el problema, el tema, el sistema.",en:"Greek -ma → masculine: el problema, el tema, el sistema."}},
  {w:"foto",art:"la",en:"photo",note:{es:"Abreviatura de «la fotografía» — conserva el género.",en:"Short for «la fotografía» — keeps its gender."}},
  {w:"día",art:"el",en:"day",note:{es:"Termina en -a pero es masculina: el día, buenos días.",en:"Ends in -a but is masculine: el día."}},
  {w:"moto",art:"la",en:"motorbike",note:{es:"Abreviatura de «la motocicleta».",en:"Short for «la motocicleta»."}},
  {w:"idioma",art:"el",en:"language",note:{es:"-ma griego → masculino.",en:"Greek -ma → masculine."}},
  {w:"radio",art:"la",en:"radio",note:{es:"«La radio» (el aparato/medio) en España y gran parte de América.",en:"«La radio» (the medium/device) in most regions."}},
  {w:"agua",art:"el",en:"water",note:{es:"Femenina, pero lleva «el» por la a- tónica: el agua fría.",en:"Feminine, but takes «el» for the stressed a-: el agua fría."}},
  {w:"clima",art:"el",en:"climate",note:{es:"-ma griego → masculino.",en:"Greek -ma → masculine."}},
  {w:"flor",art:"la",en:"flower",note:{es:"Termina en consonante y es femenina: la flor, la sal.",en:"Ends in a consonant, feminine: la flor, la sal."}},
  {w:"corazón",art:"el",en:"heart",note:{es:"-ón suele ser masculino: el corazón, el balón.",en:"-ón is usually masculine: el corazón."}},
  {w:"gente",art:"la",en:"people",note:{es:"Femenina y singular: la gente es amable.",en:"Feminine and singular: la gente es amable."}},
  {w:"planeta",art:"el",en:"planet",note:{es:"Termina en -a pero es masculina.",en:"Ends in -a but is masculine."}},
];
export const ARTICLE_POOL = [
  {w:"tema",art:"el",en:"topic",note:{es:"-ma griego → masculino.",en:"Greek -ma → masculine."}},
  {w:"sistema",art:"el",en:"system",note:{es:"-ma griego → masculino.",en:"Greek -ma → masculine."}},
  {w:"programa",art:"el",en:"program",note:{es:"-ma griego → masculino.",en:"Greek -ma → masculine."}},
  {w:"sofá",art:"el",en:"sofa",note:{es:"Masculina a pesar de la -á.",en:"Masculine despite the -á."}},
  {w:"noche",art:"la",en:"night",note:{es:"La noche, la tarde — femeninas.",en:"La noche, la tarde — feminine."}},
  {w:"leche",art:"la",en:"milk",note:{es:"Femenina: la leche fría.",en:"Feminine: la leche fría."}},
  {w:"sal",art:"la",en:"salt",note:{es:"Femenina: pásame la sal.",en:"Feminine: pásame la sal."}},
  {w:"miel",art:"la",en:"honey",note:{es:"Femenina: la miel dulce.",en:"Feminine: la miel."}},
  {w:"águila",art:"el",en:"eagle",note:{es:"Femenina con «el» por la a- tónica: el águila blanca.",en:"Feminine with «el» (stressed a-): el águila blanca."}},
  {w:"alma",art:"el",en:"soul",note:{es:"Femenina con «el» por la a- tónica.",en:"Feminine with «el» (stressed a-)."}},
  {w:"costumbre",art:"la",en:"custom/habit",note:{es:"-umbre → femenino: la costumbre, la legumbre.",en:"-umbre → feminine: la costumbre."}},
  {w:"nube",art:"la",en:"cloud",note:{es:"Femenina: la nube gris.",en:"Feminine: la nube."}},
  {w:"pie",art:"el",en:"foot",note:{es:"Masculina: el pie izquierdo.",en:"Masculine: el pie."}},
  {w:"carne",art:"la",en:"meat",note:{es:"Femenina: la carne asada.",en:"Feminine: la carne."}},
  {w:"diente",art:"el",en:"tooth",note:{es:"Masculina: el diente, los dientes.",en:"Masculine: el diente."}},
  {w:"suerte",art:"la",en:"luck",note:{es:"Femenina: ¡buena suerte!",en:"Feminine: ¡buena suerte!"}},
  {w:"viaje",art:"el",en:"trip",note:{es:"-aje → masculino: el viaje, el paisaje, el garaje.",en:"-aje → masculine: el viaje, el paisaje."}},
  {w:"paisaje",art:"el",en:"landscape",note:{es:"-aje → masculino.",en:"-aje → masculine."}},
  {w:"ciudad",art:"la",en:"city",note:{es:"-dad → femenino: la ciudad, la verdad.",en:"-dad → feminine: la ciudad, la verdad."}},
  {w:"canción",art:"la",en:"song",note:{es:"-ción/-sión → femenino: la canción, la televisión.",en:"-ción/-sión → feminine: la canción."}},
  {w:"avión",art:"el",en:"airplane",note:{es:"¡Trampa! -ón masculino: el avión (pero la canción).",en:"Tricky! -ón masculine: el avión (but la canción)."}},
  {w:"mar",art:"el",en:"sea",note:{es:"Normalmente masculino: el mar (poético: la mar).",en:"Usually masculine: el mar (poetic: la mar)."}},
];

// ---------- Prepositions ----------
export const POR_PARA_RULES = {
  es: [["por","causa · movimiento a través · precio · medio · duración · intercambio · gracias por"],["para","destino · destinatario · propósito · fecha límite · opinión · empleador"]],
  en: [["por","cause · through · price · means · duration · exchange · gracias por"],["para","destination · recipient · purpose · deadline · opinion · employer"]]
};
export const POR_PARA = [
  {q:"Gracias ___ tu ayuda.",o:["por","para"],a:"por",ex:{es:"Agradecimiento → por.",en:"Thanks/gratitude → por."}},
  {q:"Este regalo es ___ ti.",o:["por","para"],a:"para",ex:{es:"Destinatario → para.",en:"Recipient → para."}},
  {q:"Caminamos ___ el parque.",o:["por","para"],a:"por",ex:{es:"Movimiento a través de un lugar → por.",en:"Movement through a place → por."}},
  {q:"Salimos ___ Madrid mañana.",o:["por","para"],a:"para",ex:{es:"Destino → para.",en:"Destination → para."}},
  {q:"Lo compré ___ veinte euros.",o:["por","para"],a:"por",ex:{es:"Precio/intercambio → por.",en:"Price/exchange → por."}},
  {q:"Estudio ___ aprobar el examen.",o:["por","para"],a:"para",ex:{es:"Propósito (para + infinitivo).",en:"Purpose (para + infinitive)."}},
  {q:"Viajé ___ México durante dos semanas.",o:["por","para"],a:"por",ex:{es:"Viajar por = recorrer un lugar.",en:"Travel around a place → por."}},
  {q:"La tarea es ___ el lunes.",o:["por","para"],a:"para",ex:{es:"Fecha límite → para.",en:"Deadline → para."}},
  {q:"Hablamos ___ teléfono anoche.",o:["por","para"],a:"por",ex:{es:"Medio de comunicación → por.",en:"Means of communication → por."}},
  {q:"___ mí, el español es precioso.",o:["Por","Para"],a:"Para",ex:{es:"Opinión → para mí.",en:"Opinion → para mí."}},
  {q:"Cambié mi coche ___ una moto.",o:["por","para"],a:"por",ex:{es:"Intercambio → por.",en:"Exchange → por."}},
  {q:"Trabajo ___ una empresa española.",o:["por","para"],a:"para",ex:{es:"Empleador → para.",en:"Employer → para."}},
  {q:"Llegamos tarde ___ el tráfico.",o:["por","para"],a:"por",ex:{es:"Causa → por.",en:"Cause/reason → por."}},
  {q:"Necesito el informe ___ mañana.",o:["por","para"],a:"para",ex:{es:"Fecha límite → para.",en:"Deadline → para."}},
];
export const TIEMPO_RULES = {
  es: [["desde","punto de inicio: desde 2020"],["desde hace","duración hasta ahora: desde hace 3 años"],["hace … que","hace 2 años que no fumo"],["durante","duración cerrada: durante 5 años"],["dentro de","futuro: dentro de 10 minutos"],["en","tiempo que tardas: lo hice en 2 días"]],
  en: [["desde","starting point: desde 2020 (since)"],["desde hace","duration up to now: desde hace 3 años (for)"],["hace … que","hace 2 años que no fumo (it's been…)"],["durante","closed duration: durante 5 años (for/during)"],["dentro de","future: dentro de 10 minutos (in)"],["en","time it takes: lo hice en 2 días (in)"]]
};
export const TIEMPO = [
  {q:"Vivo en Madrid ___ tres años.",o:["desde hace","desde","durante","dentro de"],a:"desde hace",ex:{es:"Duración que continúa ahora → desde hace.",en:"Duration continuing now → desde hace."}},
  {q:"Estudio español ___ 2020.",o:["desde","desde hace","durante","en"],a:"desde",ex:{es:"Punto de inicio concreto → desde.",en:"Specific starting point → desde."}},
  {q:"¿___ cuánto tiempo vives aquí?",o:["Desde hace","Durante","Dentro de","En"],a:"Desde hace",ex:{es:"Preguntar por duración hasta ahora.",en:"Asking for duration up to now."}},
  {q:"Trabajé en esa oficina ___ cinco años.",o:["durante","desde hace","dentro de","desde"],a:"durante",ex:{es:"Duración terminada → durante.",en:"Finished duration → durante."}},
  {q:"El tren sale ___ diez minutos.",o:["dentro de","desde hace","durante","desde"],a:"dentro de",ex:{es:"Momento futuro → dentro de.",en:"Future moment → dentro de."}},
  {q:"___ dos años que no veo a mi familia.",o:["Hace","Desde","Durante","Dentro de"],a:"Hace",ex:{es:"Hace + tiempo + que + presente.",en:"Hace + time + que + present."}},
  {q:"Terminé el proyecto ___ dos días.",o:["en","dentro de","desde","por"],a:"en",ex:{es:"Tiempo que tardaste → en.",en:"Time it took you → en."}},
  {q:"No como carne ___ enero.",o:["desde","desde hace","durante","dentro de"],a:"desde",ex:{es:"Punto de inicio (enero) → desde.",en:"Starting point (January) → desde."}},
  {q:"Nos vemos ___ las ocho.",o:["a","en","por","de"],a:"a",ex:{es:"Hora exacta → a las ocho.",en:"Clock time → a las ocho."}},
  {q:"Estudio mejor ___ la mañana.",o:["por","a","en","desde"],a:"por",ex:{es:"Parte del día → por la mañana.",en:"Part of the day → por la mañana."}},
];
export const COMUNES_RULES = {
  es: [["a","dirección, hora, persona (OD): voy a casa, veo a Ana"],["de","origen, posesión, material: soy de Perú, la casa de Ana"],["en","lugar, transporte: en casa, en tren"],["con","compañía, instrumento: con mi madre"],["verbos + prep","soñar con · pensar en · depender de · casarse con"]],
  en: [["a","direction, time, person (DO): voy a casa, veo a Ana"],["de","origin, possession, material: soy de Perú"],["en","location, transport: en casa, en tren"],["con","company, instrument: con mi madre"],["verbs + prep","soñar con · pensar en · depender de · casarse con"]]
};
export const COMUNES = [
  {q:"Voy ___ la escuela en autobús.",o:["a","en","de","con"],a:"a",ex:{es:"Dirección → a.",en:"Direction → a."}},
  {q:"El libro está ___ la mesa.",o:["en","a","de","con"],a:"en",ex:{es:"Ubicación → en (o sobre).",en:"Location → en (or sobre)."}},
  {q:"Vengo ___ trabajar, estoy agotado.",o:["de","a","en","por"],a:"de",ex:{es:"Venir de + infinitivo = acabar de hacer algo.",en:"Venir de + infinitive = just did something."}},
  {q:"Sueño ___ viajar a España.",o:["con","de","en","a"],a:"con",ex:{es:"Soñar con — combinación fija.",en:"Soñar con — fixed combo."}},
  {q:"La casa ___ mis abuelos es antigua.",o:["de","a","en","con"],a:"de",ex:{es:"Posesión → de.",en:"Possession → de."}},
  {q:"Pienso ___ ti todos los días.",o:["en","de","con","a"],a:"en",ex:{es:"Pensar en — combinación fija.",en:"Pensar en — fixed combo."}},
  {q:"Se casó ___ su mejor amiga.",o:["con","de","a","en"],a:"con",ex:{es:"Casarse con — combinación fija.",en:"Casarse con — fixed combo."}},
  {q:"Todo depende ___ tiempo.",o:["del","en el","al","con el"],a:"del",ex:{es:"Depender de (+ el = del).",en:"Depender de (+ el = del)."}},
  {q:"Prefiero ir ___ pie.",o:["a","en","de","por"],a:"a",ex:{es:"A pie — pero «en coche, en tren».",en:"A pie — but «en coche, en tren»."}},
  {q:"Un café ___ leche, por favor.",o:["con","de","a","en"],a:"con",ex:{es:"Acompañamiento → con.",en:"Accompaniment → con."}},
  {q:"Estoy enamorada ___ esta ciudad.",o:["de","con","en","por"],a:"de",ex:{es:"Enamorarse de — combinación fija.",en:"Enamorarse de — fixed combo."}},
  {q:"Llegamos ___ aeropuerto a las dos.",o:["al","en el","del","a la"],a:"al",ex:{es:"Llegar a (+ el = al).",en:"Llegar a (+ el = al)."}},
];

// ---------- Algún vs Ningún ----------
export const ALGUN_RULES = {
  es: [["algún / alguna","+ sustantivo singular: ¿tienes algún libro?"],["algunos / algunas","plural: algunas personas"],["ningún / ninguna","negación, casi siempre singular: no hay ningún problema"],["doble negación","No tengo ningún problema — obligatoria y correcta"],["alguien / nadie · algo / nada","personas y cosas indefinidas"]],
  en: [["algún / alguna","+ singular noun: ¿tienes algún libro? (any)"],["algunos / algunas","plural: algunas personas (some)"],["ningún / ninguna","negative, almost always singular: no hay ningún problema"],["double negative","No tengo ningún problema — required and correct"],["alguien / nadie · algo / nada","indefinite people and things"]]
};
export const ALGUN = [
  {q:"¿Tienes ___ pregunta?",o:["alguna","algún","ninguna","ningún"],a:"alguna",ex:{es:"Pregunta es femenina → alguna.",en:"Pregunta is feminine → alguna."}},
  {q:"No hay ___ problema.",o:["ningún","ninguna","algún","alguna"],a:"ningún",ex:{es:"Negación + masculino singular → ningún.",en:"Negative + masculine singular → ningún."}},
  {q:"¿Hay ___ restaurante cerca?",o:["algún","alguna","ningún","algunos"],a:"algún",ex:{es:"Masculino singular → algún (se pierde la -o).",en:"Masculine singular → algún (drops the -o)."}},
  {q:"No tengo ___ idea.",o:["ninguna","ningún","alguna","ninguna s"],a:"ninguna",ex:{es:"Idea es femenina → ninguna.",en:"Idea is feminine → ninguna."}},
  {q:"___ día visitaré Argentina.",o:["Algún","Alguna","Ningún","Algunos"],a:"Algún",ex:{es:"El día es masculino → algún día.",en:"Día is masculine → algún día."}},
  {q:"¿Conoces ___ buenas películas españolas?",o:["algunas","algunos","alguna","ningunas"],a:"algunas",ex:{es:"Plural femenino → algunas.",en:"Feminine plural → algunas."}},
  {q:"No queda ___ entrada para el concierto.",o:["ninguna","ningún","alguna","ningunas"],a:"ninguna",ex:{es:"Negación + femenino singular.",en:"Negative + feminine singular."}},
  {q:"___ estudiantes llegaron tarde hoy.",o:["Algunos","Algún","Ningunos","Alguna"],a:"Algunos",ex:{es:"Plural masculino → algunos.",en:"Masculine plural → algunos."}},
  {q:"¿Viste a ___ en la fiesta?",o:["alguien","nadie","algo","nada"],a:"alguien",ex:{es:"Pregunta sobre personas → alguien.",en:"Question about people → alguien."}},
  {q:"No hay ___ en la nevera.",o:["nada","algo","nadie","ningún"],a:"nada",ex:{es:"Negación sobre cosas → nada.",en:"Negative about things → nada."}},
  {q:"¿Quieres ___ de beber?",o:["algo","nada","alguien","algún"],a:"algo",ex:{es:"Ofrecimiento → algo.",en:"Offering → algo."}},
  {q:"No vino ___ a la reunión.",o:["nadie","alguien","ninguno","nada"],a:"nadie",ex:{es:"Negación sobre personas → nadie.",en:"Negative about people → nadie."}},
];

// ---------- Ser vs Estar ----------
export const SER_ESTAR_RULES = {
  es: [["SER — lo que eres","identidad, origen, profesión, personalidad, material, hora y fecha, eventos (la fiesta es en…)"],["ESTAR — cómo/dónde estás","ubicación, estados y emociones temporales, resultado de un cambio, estar + gerundio"],["parejas trampa","es aburrido (persona aburrida) / está aburrido (se aburre) · es listo (inteligente) / está listo (preparado) · es rico (dinero) / está rico (sabroso)"]],
  en: [["SER — what you are","identity, origin, profession, personality, material, time & date, events (la fiesta es en…)"],["ESTAR — how/where you are","location, temporary states & emotions, result of change, estar + gerund"],["trap pairs","es aburrido (boring) / está aburrido (bored) · es listo (clever) / está listo (ready) · es rico (rich) / está rico (tasty)"]]
};
export const SER_ESTAR = [
  {q:"Mi hermana ___ médica.",o:["es","está"],a:"es",ex:{es:"Profesión → ser.",en:"Profession → ser."}},
  {q:"El café ___ frío, ¿lo caliento?",o:["está","es"],a:"está",ex:{es:"Estado temporal → estar.",en:"Temporary state → estar."}},
  {q:"¿Dónde ___ el baño?",o:["está","es"],a:"está",ex:{es:"Ubicación → estar.",en:"Location → estar."}},
  {q:"La fiesta ___ en mi casa.",o:["es","está"],a:"es",ex:{es:"¡Trampa! Eventos → ser (tener lugar).",en:"Tricky! Events → ser (take place)."}},
  {q:"Mis padres ___ de Colombia.",o:["son","están"],a:"son",ex:{es:"Origen → ser.",en:"Origin → ser."}},
  {q:"Los niños ___ cansados después del partido.",o:["están","son"],a:"están",ex:{es:"Estado físico temporal → estar.",en:"Temporary physical state → estar."}},
  {q:"Esta mesa ___ de madera.",o:["es","está"],a:"es",ex:{es:"Material → ser.",en:"Material → ser."}},
  {q:"¡Qué guapa ___ hoy con ese vestido!",o:["estás","eres"],a:"estás",ex:{es:"Aspecto de hoy (cambio) → estar. «Eres guapa» = siempre.",en:"Today's look (change) → estar. «Eres guapa» = always."}},
  {q:"La sopa ___ riquísima, ¿qué le pusiste?",o:["está","es"],a:"está",ex:{es:"Sabor de este plato → estar rico.",en:"This dish's taste → estar rico."}},
  {q:"Ya ___ las tres de la tarde.",o:["son","están"],a:"son",ex:{es:"La hora → ser.",en:"Time of day → ser."}},
  {q:"El museo ___ cerrado los lunes.",o:["está","es"],a:"está",ex:{es:"Resultado/estado → estar cerrado.",en:"Resulting state → estar cerrado."}},
  {q:"Juan ___ muy listo, aprende rápido.",o:["es","está"],a:"es",ex:{es:"Ser listo = inteligente. Estar listo = preparado.",en:"Ser listo = clever. Estar listo = ready."}},
  {q:"¿Ya ___ listos? El taxi llegó.",o:["están","son"],a:"están",ex:{es:"Estar listo = preparado.",en:"Estar listo = ready."}},
  {q:"Ana ___ aburrida: no hay nada que hacer.",o:["está","es"],a:"está",ex:{es:"Estar aburrida = se aburre ahora. Ser aburrida = persona sosa.",en:"Está aburrida = bored now. Es aburrida = a boring person."}},
];

// ---------- Pronouns ----------
export const PRONOMBRES_RULES = {
  es: [["objeto directo — lo · la · los · las","reemplaza la cosa/persona que recibe la acción: ¿Viste la película? → Sí, la vi."],["objeto indirecto — le · les","a quién / para quién: Le di el libro (a María)."],["le/les + lo/la → se","dos pronombres de 3ª persona: Le lo di ✗ → Se lo di ✓"],["posición","antes del verbo conjugado (lo veo) o pegado al infinitivo/gerundio/imperativo (verlo, dámelo)"],["sustituir frases completas","reemplaza un objeto ya mencionado: ¿Has visto la peli? → Sí, la he visto."]],
  en: [["direct object — lo · la · los · las","replaces the thing/person receiving the action: ¿Viste la película? → Sí, la vi."],["indirect object — le · les","to whom / for whom: Le di el libro (a María)."],["le/les + lo/la → se","two 3rd-person pronouns: Le lo di ✗ → Se lo di ✓"],["position","before a conjugated verb (lo veo) or attached to infinitive/gerund/imperative (verlo, dámelo)"],["substituting whole phrases","replaces an object already mentioned: ¿Has visto la peli? → Sí, la he visto."]]
};
export const PRONOMBRES = [
  {q:"¿Has visto mis llaves? No ___ encuentro.",o:["las","los","les","la"],a:"las",ex:{es:"Las llaves (OD femenino plural) → las.",en:"Las llaves (feminine plural DO) → las."}},
  {q:"A mi madre ___ regalé flores.",o:["le","la","lo","les"],a:"le",ex:{es:"¿A quién? → objeto indirecto → le.",en:"To whom? → indirect object → le."}},
  {q:"El libro ___ leí en un solo día.",o:["lo","le","la","los"],a:"lo",ex:{es:"El libro (OD masculino) → lo.",en:"El libro (masculine DO) → lo."}},
  {q:"A mis amigos ___ escribo cada semana.",o:["les","los","le","las"],a:"les",ex:{es:"A ellos (OI plural) → les.",en:"To them (plural IO) → les."}},
  {q:"¿Le diste la carta a Ana? — Sí, ___ la di.",o:["se","le","lo","la"],a:"se",ex:{es:"le + la → se la (nunca «le la»).",en:"le + la → se la (never «le la»)."}},
  {q:"Compré manzanas y ___ comí todas.",o:["las","los","les","la"],a:"las",ex:{es:"Las manzanas (OD fem. plural) → las.",en:"Las manzanas (fem. plural DO) → las."}},
  {q:"¿Me prestas tu boli? — Sí, te ___ presto.",o:["lo","la","le","los"],a:"lo",ex:{es:"El boli (OD masculino) → lo.",en:"El boli (masculine DO) → lo."}},
  {q:"A Juan ___ duele la cabeza.",o:["le","lo","la","se"],a:"le",ex:{es:"Doler funciona como gustar → OI: le duele.",en:"Doler works like gustar → IO: le duele."}},
  {q:"Esas canciones ___ escucho cada mañana.",o:["las","los","les","la"],a:"las",ex:{es:"Las canciones (OD fem. plural) → las.",en:"Las canciones (fem. plural DO) → las."}},
  {q:"¿Quién ___ dijo eso a ellos?",o:["les","los","le","se"],a:"les",ex:{es:"A ellos (OI plural) → les.",en:"To them (plural IO) → les."}},
  {q:"Nunca ___ digo mentiras a mi jefe.",o:["le","lo","les","la"],a:"le",ex:{es:"A mi jefe (OI singular) → le.",en:"To my boss (singular IO) → le."}},
  {q:"El regalo, ___ lo daré mañana (a ella).",o:["se","le","la","les"],a:"se",ex:{es:"le + lo → se lo.",en:"le + lo → se lo."}},
  {q:"¿Le diste el mensaje a Juan? — Sí, ___ di.",o:["se lo","le lo","se la","les lo"],a:"se lo",ex:{es:"le + lo → se lo (nunca «le lo»).",en:"le + lo → se lo (never «le lo»)."}},
  {q:"¿Mandaste la carta a tus padres? — Sí, ___ mandé.",o:["se la","se lo","les la","le la"],a:"se la",ex:{es:"les + la → se la.",en:"les + la → se la."}},
  {q:"¿Has visto la película? — Sí, ___ he visto.",o:["la","lo","le","se"],a:"la",ex:{es:"«La película» ya mencionada → la sustituye directamente.",en:"«La película» already mentioned → replace it directly."}},
  {q:"¿Diste los regalos a los niños? — Sí, ___ di.",o:["se los","se las","les los","los se"],a:"se los",ex:{es:"les + los → se los.",en:"les + los → se los."}},
  {q:"¿Le prestaste el coche a tu hermana? — Sí, ___ presté.",o:["se lo","se la","le lo","les lo"],a:"se lo",ex:{es:"le + lo (el coche, masc.) → se lo.",en:"le + lo (el coche, masc.) → se lo."}},
];

// ---------- Ch. 2 — Normas, hábitos y consejos ----------
export const NORMAS_RULES = {
  es: [["Se prohíbe / No se permite / No se admite","prohibición: Se prohíbe fumar aquí."],["Es obligatorio + inf. / Obligar a + inf.","obligación: Es obligatorio llevar casco."],["Se + 3ª persona","impersonalidad: aquí se come bien, se vive tranquilo."],["Soler + infinitivo","hábito: Suelo desayunar a las ocho. La gente suele dormir la siesta."]],
  en: [["Se prohíbe / No se permite / No se admite","prohibition: Se prohíbe fumar aquí. (smoking is forbidden)"],["Es obligatorio + inf. / Obligar a + inf.","obligation: Es obligatorio llevar casco. (it's mandatory to wear a helmet)"],["Se + 3rd person","impersonality: aquí se come bien, se vive tranquilo. (people eat well here)"],["Soler + infinitive","habit: Suelo desayunar a las ocho. La gente suele dormir la siesta. (I usually…)"]]
};
export const NORMAS = [
  {q:"___ fumar en el hospital.",o:["Se prohíbe","Se permite","Suele","Es obligatorio"],a:"Se prohíbe",ex:{es:"Prohibición → se prohíbe.",en:"Prohibition → se prohíbe."}},
  {q:"___ llevar cinturón de seguridad en el coche.",o:["Es obligatorio","Se prohíbe","Suelo","Se admite"],a:"Es obligatorio",ex:{es:"Obligación → es obligatorio.",en:"Obligation → es obligatorio."}},
  {q:"En España ___ cenar tarde.",o:["se suele","se prohíbe","es obligatorio","obliga a"],a:"se suele",ex:{es:"Impersonal se + soler → hábito general.",en:"Impersonal se + soler → general habit."}},
  {q:"No ___ entrar con comida.",o:["se permite","se suele","es obligatorio","acaba de"],a:"se permite",ex:{es:"Prohibición → no se permite.",en:"Prohibition → no se permite."}},
  {q:"Aquí ___ mucho café por las mañanas.",o:["se bebe","bebe","bebo","beben"],a:"se bebe",ex:{es:"Impersonalidad → se + 3ª persona.",en:"Impersonality → se + 3rd person."}},
  {q:"___ presentar el DNI para votar.",o:["Es obligatorio","Se prohíbe","Suelo","Se admite a"],a:"Es obligatorio",ex:{es:"Obligación → es obligatorio.",en:"Obligation → es obligatorio."}},
  {q:"Mi abuela ___ acostarse temprano.",o:["suele","se prohíbe","es obligatorio","obliga"],a:"suele",ex:{es:"Hábito personal → soler + inf.",en:"Personal habit → soler + inf."}},
  {q:"___ pisar el césped.",o:["Se prohíbe","Se suele","Es obligatorio a","Obliga"],a:"Se prohíbe",ex:{es:"Prohibición → se prohíbe.",en:"Prohibition → se prohíbe."}},
  {q:"En esta oficina no ___ llegar tarde.",o:["se admite","se suele","es obligatorio","acaba"],a:"se admite",ex:{es:"Prohibición suave → no se admite.",en:"Soft prohibition → no se admite."}},
  {q:"Los domingos ___ dormir hasta tarde.",o:["solemos","nos prohibimos","es obligatorio","se admite"],a:"solemos",ex:{es:"Hábito de grupo → soler (nosotros).",en:"Group habit → soler (nosotros)."}},
];

// ---------- Ch. 3 — Perífrasis y duración ----------
export const PERIFRASIS_RULES = {
  es: [["Llevar + gerundio","duración desde el pasado hasta ahora: Llevo dos años estudiando español."],["Seguir + gerundio","continuidad: Sigo viviendo en Madrid."],["Dejar de + inf.","fin de un hábito: Dejé de fumar hace un año."],["Empezar a + inf.","inicio de una acción: Empecé a trabajar en enero."],["Volver a + inf.","repetición: Volvió a llamarme por la noche."],["Acabar de + inf.","acción muy reciente: Acabo de llegar (= hace muy poco)."],["Haber estado + gerundio","actividad reciente o terminada: He estado estudiando toda la tarde."]],
  en: [["Llevar + gerund","duration from the past until now: Llevo dos años estudiando español. (I've been…)"],["Seguir + gerund","continuity: Sigo viviendo en Madrid. (I'm still…)"],["Dejar de + inf.","end of a habit: Dejé de fumar hace un año. (I quit…)"],["Empezar a + inf.","starting an action: Empecé a trabajar en enero. (I started…)"],["Volver a + inf.","repetition: Volvió a llamarme por la noche. (…again)"],["Acabar de + inf.","very recent action: Acabo de llegar. (I just…)"],["Haber estado + gerund","recent/finished activity: He estado estudiando toda la tarde. (I've been…)"]]
};
export const PERIFRASIS = [
  {q:"___ tres años trabajando aquí.",o:["Llevo","Sigo","Dejo de","Vuelvo a"],a:"Llevo",ex:{es:"Duración con cifra → llevar + gerundio.",en:"Duration with a number → llevar + gerund."}},
  {q:"___ viviendo en la misma casa: nunca me mudé.",o:["Sigo","Llevo","Acabo de","Empiezo a"],a:"Sigo",ex:{es:"Continuidad sin cifra → seguir + gerundio.",en:"Continuity without a figure → seguir + gerund."}},
  {q:"___ fumar hace un año y me siento mejor.",o:["Dejé de","Empecé a","Volví a","Acabo de"],a:"Dejé de",ex:{es:"Fin de hábito → dejar de + inf.",en:"End of habit → dejar de + inf."}},
  {q:"___ trabajar en esta empresa en enero.",o:["Empecé a","Dejé de","Sigo","Llevo"],a:"Empecé a",ex:{es:"Inicio de acción → empezar a + inf.",en:"Start of action → empezar a + inf."}},
  {q:"Se fue enfadado pero ___ llamarme por la noche.",o:["volvió a","dejó de","acaba de","lleva"],a:"volvió a",ex:{es:"Repetición → volver a + inf.",en:"Repetition → volver a + inf."}},
  {q:"___ llegar, todavía tengo la maleta en la mano.",o:["Acabo de","Llevo","Sigo","Empiezo a"],a:"Acabo de",ex:{es:"Acción muy reciente → acabar de + inf.",en:"Very recent action → acabar de + inf."}},
  {q:"___ dos horas esperando el autobús.",o:["Llevo","Acabo de","Dejo de","Vuelvo a"],a:"Llevo",ex:{es:"Duración → llevar + gerundio.",en:"Duration → llevar + gerund."}},
  {q:"___ estudiando toda la tarde, por eso estoy cansado.",o:["He estado","Llevo a","Sigo de","Empiezo"],a:"He estado",ex:{es:"Actividad reciente → haber estado + gerundio.",en:"Recent activity → haber estado + gerund."}},
  {q:"Antes fumaba, pero ___ hace dos años.",o:["dejé de fumar","empecé a fumar","sigo fumando","vuelvo a fumar"],a:"dejé de fumar",ex:{es:"Fin de hábito → dejar de + inf.",en:"End of habit → dejar de + inf."}},
  {q:"Mi hermano ___ tarde otra vez; siempre pasa lo mismo.",o:["volvió a llegar","dejó de llegar","acaba de llegar","empieza a llegar"],a:"volvió a llegar",ex:{es:"Repetición → volver a + inf.",en:"Repetition → volver a + inf."}},
];

// ---------- Ch. 5 — Imperativo y colocación de pronombres ----------
export const IMPPRON_RULES = {
  es: [["Afirmativo → pronombre detrás","unido al verbo: Dímelo. / Tráemelo. / Cómpratelo."],["Negativo → pronombre delante","separado del verbo: No me lo digas. / No te lo lleves."],["Orden: OI + OD","el indirecto va antes del directo: se lo, me lo, te lo."]],
  en: [["Affirmative → pronoun after","attached to the verb: Dímelo. / Tráemelo. / Cómpratelo."],["Negative → pronoun before","separate from the verb: No me lo digas. / No te lo lleves."],["Order: IO + DO","indirect goes before direct: se lo, me lo, te lo."]]
};
export const IMPPRON = [
  {q:"¿El secreto? ¡___!",o:["Dímelo","Me lo di","No dímelo","Lo dime"],a:"Dímelo",ex:{es:"Afirmativo → pronombres detrás y unidos.",en:"Affirmative → pronouns attach after."}},
  {q:"No quiero que se entere. ¡___!",o:["No se lo digas","Díselo","No dísela","Se lo no digas"],a:"No se lo digas",ex:{es:"Negativo → pronombres delante y separados.",en:"Negative → pronouns go before, separately."}},
  {q:"Este bolígrafo es tuyo, ___.",o:["cómpratelo","te lo compra","no cómpratelo","cómpralote"],a:"cómpratelo",ex:{es:"Afirmativo → pronombres unidos al final.",en:"Affirmative → pronouns attach at the end."}},
  {q:"Es peligroso, ___.",o:["no te lo lleves","llévatelo no","te no lo lleves","no lo te lleves"],a:"no te lo lleves",ex:{es:"Negativo → pronombres delante.",en:"Negative → pronouns go before."}},
  {q:"¿Tienes las llaves? ___, por favor.",o:["tráemelas","me las trae","no tráemelas","tráelasme"],a:"tráemelas",ex:{es:"Afirmativo → OI+OD unidos: tráemelas.",en:"Affirmative → IO+DO attached: tráemelas."}},
  {q:"Ese chiste es buenísimo, ___ a tu hermana.",o:["cuéntaselo","cuéntamelo no","no selo cuentes","lo cuenta se"],a:"cuéntaselo",ex:{es:"Afirmativo → le+lo→se lo, unido: cuéntaselo.",en:"Affirmative → le+lo→se lo, attached: cuéntaselo."}},
  {q:"No te gusta el plan, pues ___.",o:["no lo hagas","hazlo no","no hazlo","lo no hagas"],a:"no lo hagas",ex:{es:"Negativo → pronombre delante.",en:"Negative → pronoun before."}},
  {q:"¿Mis gafas? ___, las necesito.",o:["dámelas","me las da","no dámelas","dalasme"],a:"dámelas",ex:{es:"Afirmativo → OI+OD unidos: dámelas.",en:"Affirmative → IO+DO attached: dámelas."}},
  {q:"Es un regalo para ella, ___ mañana.",o:["dáselo","daselo no","no dásela","se lo da"],a:"dáselo",ex:{es:"Afirmativo → le+lo→se lo: dáselo.",en:"Affirmative → le+lo→se lo: dáselo."}},
  {q:"No confío en él, ___ tu número.",o:["no le des","dale no","no des le","le no des"],a:"no le des",ex:{es:"Negativo → pronombre delante: no le des.",en:"Negative → pronoun before: no le des."}},
];

// ---------- Quick phrases ----------
export const FRASES = [
  {cat:{es:"Para ganar tiempo",en:"Buying time"},items:[
    {es:"Bueno…",en:"Well…"},{es:"Pues…",en:"Well… / So…"},{es:"A ver…",en:"Let's see…"},
    {es:"Déjame pensar",en:"Let me think"},{es:"Un momento, por favor",en:"One moment, please"},
    {es:"Es que…",en:"The thing is…"},{es:"O sea…",en:"I mean… / That is…"},{es:"¿Cómo te lo explico?",en:"How do I explain it?"}]},
  {cat:{es:"Cuando no entiendes",en:"When you don't understand"},items:[
    {es:"¿Puedes repetir, por favor?",en:"Can you repeat, please?"},{es:"Más despacio, por favor",en:"Slower, please"},
    {es:"¿Cómo se dice … en español?",en:"How do you say … in Spanish?"},{es:"¿Qué significa …?",en:"What does … mean?"},
    {es:"No te entendí bien",en:"I didn't quite understand you"},{es:"¿En serio? Explícame",en:"Really? Explain it to me"}]},
  {cat:{es:"Reacciones",en:"Reactions"},items:[
    {es:"¡Vale!",en:"OK! / Got it!"},{es:"¡Claro!",en:"Of course!"},{es:"¡Qué bien!",en:"How nice!"},
    {es:"¡No me digas!",en:"No way! / You don't say!"},{es:"¡Qué pena!",en:"What a shame!"},
    {es:"Depende",en:"It depends"},{es:"Ni idea",en:"No idea"},{es:"¡Ojalá!",en:"I hope so! / If only!"}]},
  {cat:{es:"Cortesía",en:"Courtesy"},items:[
    {es:"¿Me puedes ayudar?",en:"Can you help me?"},{es:"Con permiso",en:"Excuse me (passing by)"},
    {es:"No te preocupes",en:"Don't worry"},{es:"Lo siento mucho",en:"I'm very sorry"},
    {es:"De nada",en:"You're welcome"},{es:"Igualmente",en:"Likewise"}]},
  {cat:{es:"En la conversación",en:"In conversation"},items:[
    {es:"¿Y tú qué opinas?",en:"And what do you think?"},{es:"Tienes razón",en:"You're right"},
    {es:"Estoy de acuerdo",en:"I agree"},{es:"No estoy seguro/a",en:"I'm not sure"},
    {es:"Me da igual",en:"I don't mind either way"},{es:"Vamos a ver",en:"Let's see / We'll see"}]},
];


// ---------- Sentir vs Sentirse / Parecer vs Parecerse ----------
export const SENTIR_REF = [
  {v:"sentir", use:{es:"percepción externa: notar algo físico, o lamentar algo (+ sustantivo o + que)", en:"external perception: noticing something physical, or regretting something (+ noun or + que)"},
   ex:{es:"Siento un dolor en la espalda.", en:"I feel a pain in my back."}},
  {v:"sentirse", use:{es:"estado interno: cómo estás (+ adjetivo o adverbio)", en:"internal state: how you are (+ adjective or adverb)"},
   ex:{es:"Hoy me siento cansado.", en:"Today I feel tired."}},
  {v:"parecer", use:{es:"opinión o impresión: dar la sensación de (+ adjetivo, sustantivo o que)", en:"opinion or impression: to seem, to look like (+ adjective, noun or que)"},
   ex:{es:"Me parece una buena idea.", en:"It seems like a good idea to me."}},
  {v:"parecerse (a)", use:{es:"parecido físico o de carácter entre personas o cosas", en:"physical or character resemblance between people or things"},
   ex:{es:"Se parece a su padre.", en:"He looks like his father."}},
];

export const SENTIR_FILL = [
  {q:"Hoy ___ muy cansado.", hint:"(sentir/sentirse)", a:"me siento", ex:{es:"Estado interno + adjetivo → sentirse.",en:"Internal state + adjective → sentirse."}},
  {q:"___ mucho frío en esta habitación.", hint:"(sentir/sentirse, yo)", a:"siento", ex:{es:"Percibir algo físico (el frío) → sentir.",en:"Perceiving something physical (cold) → sentir."}},
  {q:"¿Cómo ___ después del examen?", hint:"(sentir/sentirse, tú)", a:"te sientes", ex:{es:"¿Cómo estás? → sentirse.",en:"How are you? → sentirse."}},
  {q:"___ mucho tu pérdida.", hint:"(sentir/sentirse, yo)", a:"siento", ex:{es:"Lamentar algo → sentir + sustantivo.",en:"To regret something → sentir + noun."}},
  {q:"Mi madre ___ mejor desde que hace yoga.", hint:"(sentir/sentirse)", a:"se siente", ex:{es:"Estado interno + adverbio (mejor) → sentirse.",en:"Internal state + adverb (mejor) → sentirse."}},
  {q:"No ___ las piernas después de correr.", hint:"(sentir/sentirse, nosotros)", a:"sentimos", ex:{es:"Percepción física de una parte del cuerpo → sentir.",en:"Physical perception of a body part → sentir."}},
  {q:"Cuando estoy con ella, ___ feliz.", hint:"(sentir/sentirse, yo)", a:"me siento", ex:{es:"+ adjetivo (feliz) → sentirse.",en:"+ adjective (feliz) → sentirse."}},
  {q:"¿___ ese olor a quemado?", hint:"(sentir/sentirse, vosotros)", a:"sentís", ex:{es:"Percibir con los sentidos → sentir.",en:"Perceiving with the senses → sentir."}},
  {q:"Los niños ___ seguros en casa.", hint:"(sentir/sentirse)", a:"se sienten", ex:{es:"+ adjetivo (seguros) → sentirse.",en:"+ adjective (seguros) → sentirse."}},
  {q:"Ayer ___ un dolor fuerte en el pecho.", hint:"(sentir/sentirse, yo, pretérito)", a:"sentí", ex:{es:"Dolor físico → sentir, pretérito: sentí.",en:"Physical pain → sentir, preterite: sentí."}},
];

export const PARECER_FILL = [
  {q:"Tu hermana ___ a tu madre.", hint:"(parecer/parecerse)", a:"se parece", ex:{es:"Parecido entre personas → parecerse a.",en:"Resemblance between people → parecerse a."}},
  {q:"Esta película me ___ aburrida.", hint:"(parecer/parecerse)", a:"parece", ex:{es:"Opinión → parecer.",en:"Opinion → parecer."}},
  {q:"¿Qué te ___ mi idea?", hint:"(parecer/parecerse)", a:"parece", ex:{es:"Pedir opinión → ¿qué te parece?",en:"Asking an opinion → ¿qué te parece?"}},
  {q:"Los gemelos ___ mucho.", hint:"(parecer/parecerse)", a:"se parecen", ex:{es:"Parecido físico → parecerse.",en:"Physical resemblance → parecerse."}},
  {q:"___ cansado hoy.", hint:"(parecer/parecerse, tú)", a:"pareces", ex:{es:"Impresión que das → parecer + adjetivo.",en:"Impression you give → parecer + adjective."}},
  {q:"No ___ a nadie de mi familia.", hint:"(parecer/parecerse, yo)", a:"me parezco", ex:{es:"Parecerse a alguien; yo → me parezco.",en:"To resemble someone; yo → me parezco."}},
  {q:"Me ___ que va a llover.", hint:"(parecer/parecerse)", a:"parece", ex:{es:"Impresión personal → me parece que.",en:"Personal impression → me parece que."}},
  {q:"Ese edificio ___ un castillo.", hint:"(parecer/parecerse)", a:"parece", ex:{es:"Parecer + sustantivo = dar la impresión de ser.",en:"Parecer + noun = to look like being."}},
  {q:"Nos ___ mucho en el carácter.", hint:"(parecer/parecerse, nosotros)", a:"parecemos", ex:{es:"Parecido recíproco → nos parecemos.",en:"Mutual resemblance → nos parecemos."}},
  {q:"Sus hijos ___ mucho a él.", hint:"(parecer/parecerse)", a:"se parecen", ex:{es:"Parecerse a + persona.",en:"Parecerse a + person."}},
];

export const SENTIR_MIX_FILL = [
  {q:"Hoy ___ con mucha energía.", hint:"(sentir/sentirse, yo)", a:"me siento", ex:{es:"Estado propio → sentirse.",en:"Your own state → sentirse."}},
  {q:"Tu voz ___ a la de tu padre.", hint:"(parecer/parecerse)", a:"se parece", ex:{es:"Parecido → parecerse a.",en:"Resemblance → parecerse a."}},
  {q:"___ mucho no poder ir a tu boda.", hint:"(sentir/sentirse, nosotros)", a:"sentimos", ex:{es:"Lamentar → sentir.",en:"To regret → sentir."}},
  {q:"Este restaurante me ___ carísimo.", hint:"(parecer/parecerse)", a:"parece", ex:{es:"Opinión → parecer.",en:"Opinion → parecer."}},
  {q:"¿___ el ruido de la calle?", hint:"(sentir/sentirse, tú)", a:"sientes", ex:{es:"Percibir un ruido → sentir (u oír).",en:"Perceiving a noise → sentir (or oír)."}},
  {q:"Ella ___ nerviosa antes de hablar en público.", hint:"(sentir/sentirse)", a:"se siente", ex:{es:"+ adjetivo → sentirse.",en:"+ adjective → sentirse."}},
  {q:"Estos zapatos ___ nuevos, pero son viejos.", hint:"(parecer/parecerse)", a:"parecen", ex:{es:"Impresión → parecer + adjetivo.",en:"Impression → parecer + adjective."}},
  {q:"Mi perro y yo nos ___ un poco.", hint:"(parecer/parecerse, nosotros)", a:"parecemos", ex:{es:"Parecido → nos parecemos.",en:"Resemblance → nos parecemos."}},
  {q:"Después de la siesta ___ mucho mejor.", hint:"(sentir/sentirse, yo)", a:"me siento", ex:{es:"+ adverbio (mejor) → sentirse.",en:"+ adverb (mejor) → sentirse."}},
  {q:"___ a vuestros primos.", hint:"(parecer/parecerse, vosotros)", a:"os parecéis", ex:{es:"Parecerse a; vosotros → os parecéis.",en:"Parecerse a; vosotros → os parecéis."}},
];

export const SENTIR_MC = [
  {q:"Me ___ que deberías descansar.", o:["parece","pareces","me parezco","siento"], a:"parece", ex:{es:"Me parece que = en mi opinión.",en:"Me parece que = in my opinion."}},
  {q:"Después de la operación no ___ el brazo.", o:["siento","me siento","parezco","me parezco"], a:"siento", ex:{es:"Percepción física → sentir.",en:"Physical perception → sentir."}},
  {q:"¿Tú ___ a tu hermano?", o:["te pareces","pareces","te sientes","sientes"], a:"te pareces", ex:{es:"Parecido entre personas → parecerse a.",en:"Resemblance between people → parecerse a."}},
  {q:"Los invitados ___ incómodos en la fiesta.", o:["se sintieron","sintieron","se parecieron","parecieron a"], a:"se sintieron", ex:{es:"+ adjetivo → sentirse.",en:"+ adjective → sentirse."}},
  {q:"Esa chaqueta ___ cara, pero costó poco.", o:["parece","se parece","siente","se siente"], a:"parece", ex:{es:"Dar impresión → parecer.",en:"Giving an impression → parecer."}},
  {q:"___ mucho lo que pasó ayer.", o:["Siento","Me siento","Parezco","Me parezco"], a:"Siento", ex:{es:"Lamentar → sentir.",en:"To regret → sentir."}},
  {q:"Mi ciudad ___ a un pueblo grande.", o:["se parece","parece","se siente","siente"], a:"se parece", ex:{es:"Parecerse a + lugar o cosa.",en:"Parecerse a + place or thing."}},
  {q:"¿Cómo ___ hoy, mejor?", o:["te sientes","sientes","te pareces","pareces"], a:"te sientes", ex:{es:"Estado personal → sentirse.",en:"Personal state → sentirse."}},
  {q:"Nosotros no ___ nada, ni en la cara ni en el carácter.", o:["nos parecemos","parecemos","nos sentimos","sentimos"], a:"nos parecemos", ex:{es:"Parecido recíproco → parecerse.",en:"Mutual resemblance → parecerse."}},
  {q:"Al oír la noticia, ella ___ un escalofrío.", o:["sintió","se sintió","pareció","se pareció"], a:"sintió", ex:{es:"Sentir + sustantivo (un escalofrío).",en:"Sentir + noun (a shiver)."}},
];

export const SENTIR_TRANS = [
  {en:"I feel tired today.", a:"Hoy me siento cansado.", alt:["Me siento cansado hoy.","Me siento cansada hoy.","Hoy me siento cansada."], ex:{es:"sentirse + adjetivo.",en:"sentirse + adjective."}},
  {en:"She looks like her mother.", a:"Se parece a su madre.", alt:["Ella se parece a su madre."], ex:{es:"parecerse a + persona.",en:"parecerse a + person."}},
  {en:"It seems like a good idea to me.", a:"Me parece una buena idea.", alt:["Me parece buena idea."], ex:{es:"parecer para opiniones.",en:"parecer for opinions."}},
  {en:"I'm very sorry.", a:"Lo siento mucho.", alt:["Lo siento muchísimo."], ex:{es:"Lamentar → lo siento.",en:"To regret → lo siento."}},
  {en:"Do you feel better?", a:"¿Te sientes mejor?", alt:["Te sientes mejor"], ex:{es:"sentirse + adverbio.",en:"sentirse + adverb."}},
  {en:"They look alike.", a:"Se parecen.", alt:["Ellos se parecen.","Se parecen mucho."], ex:{es:"parecerse sin complemento = parecerse entre ellos.",en:"parecerse with no object = they resemble each other."}},
  {en:"This house seems very old.", a:"Esta casa parece muy vieja.", alt:["Esta casa parece muy antigua."], ex:{es:"parecer + adjetivo.",en:"parecer + adjective."}},
  {en:"I feel a pain in my back.", a:"Siento un dolor en la espalda.", alt:["Siento dolor en la espalda."], ex:{es:"sentir + sustantivo físico.",en:"sentir + physical noun."}},
  {en:"We don't look like each other at all.", a:"No nos parecemos nada.", alt:["No nos parecemos en nada."], ex:{es:"parecerse recíproco.",en:"reciprocal parecerse."}},
  {en:"The children feel safe here.", a:"Los niños se sienten seguros aquí.", alt:["Aquí los niños se sienten seguros."], ex:{es:"sentirse + adjetivo.",en:"sentirse + adjective."}},
];


// ---------- Topic tabs (generic engine): verbos de cambio · también/tampoco ----------
export const TOPICS = {
  cambio: {
    title: {es:"Verbos de cambio: ponerse · quedarse · hacerse", en:"Change verbs: ponerse · quedarse · hacerse"},
    body: {es:"Los tres marcan el momento del cambio. Ponerse es repentino y pasajero, quedarse viene de un shock o de un proceso que deja huella, hacerse es voluntario y duradero.", en:"All three mark the moment of change. Ponerse is sudden and short-lived, quedarse comes from a shock or a long process that leaves a mark, hacerse is voluntary and lasting."},
    theory: [
      {v:"ponerse", sub:{es:"+ adjetivo · como «estar»", en:"+ adjective · like «estar»"}, color:"var(--terra)", bg:"var(--terra-soft)", fg:"var(--terra-d)", rules:[
        {es:"Como «estar», pero marca el momento del cambio: Paco se ha puesto nervioso.", en:"Like «estar», but marks the moment of change: Paco se ha puesto nervioso."},
        {es:"Cambio repentino e involuntario, poco duradero. Se usa con adjetivos de color.", en:"Sudden, involuntary, short-lived change. Used with colour adjectives."},
        {es:"Nunca con participios -ado/-ido: ✗ «se puso callado».", en:"Never with -ado/-ido participles: ✗ «se puso callado»."},
        {es:"Admite expresiones que funcionan como adjetivo: «se puso como una fiera».", en:"Takes expressions working as adjectives: «se puso como una fiera»."}
      ]},
      {v:"quedarse", sub:{es:"+ adjetivo / complemento · como «estar»", en:"+ adjective / complement · like «estar»"}, color:"var(--gold)", bg:"var(--gold-soft)", fg:"var(--gold-d)", rules:[
        {es:"Como «estar», pero marca el momento del cambio: Paco se quedó callado.", en:"Like «estar», but marks the moment of change: Paco se quedó callado."},
        {es:"Cambio por un shock o por un proceso largo; suele ser involuntario y duradero.", en:"Change from a shock or a long process; usually involuntary and lasting."},
        {es:"Frecuente con adjetivos -ado/-ido y expresiones fijas («se quedó con la boca abierta»).", en:"Common with -ado/-ido adjectives and fixed expressions («se quedó con la boca abierta»)."},
        {es:"Para algo que se pierde: ciego, sordo, afónico, viudo, calvo, huérfano («se quedó sordo»).", en:"For something lost: ciego, sordo, afónico, viudo, calvo, huérfano («se quedó sordo»)."}
      ]},
      {v:"hacerse", sub:{es:"+ adjetivo / sustantivo · como «ser»", en:"+ adjective / noun · like «ser»"}, color:"var(--sage)", bg:"var(--sage-soft)", fg:"var(--sage-d)", rules:[
        {es:"Como «ser», pero marca el momento del cambio: Paco se ha hecho budista.", en:"Like «ser», but marks the moment of change: Paco se ha hecho budista."},
        {es:"Cambio voluntario y duradero: profesión, religión, ideología («se hizo famoso»).", en:"Voluntary, lasting change: profession, religion, ideology («se hizo famoso»)."},
        {es:"Cambio gradual: «hacerse mayor», «hacerse tarde».", en:"Gradual change: «hacerse mayor», «hacerse tarde»."},
        {es:"Estructura fija «hacerse el/la sueco / sordo / tonto / dormido» = fingir.", en:"Fixed structure «hacerse el/la sueco / sordo / tonto / dormido» = to pretend."}
      ]}
    ],
    extra: {
      title: {es:"Expresiones fijas (significado no literal)", en:"Fixed expressions (non-literal meaning)"},
      note: {es:"No se traducen palabra por palabra: tienen un sentido propio.", en:"They aren't translated word by word: they carry their own meaning."},
      items: [
        {ex:"ponerse como una fiera / hecho una fiera", mean:{es:"enfadarse muchísimo", en:"to get absolutely furious"}},
        {ex:"hacerse el sueco / el sordo / el tonto / el dormido", mean:{es:"fingir que no te enteras, disimular", en:"to pretend you don't notice, to play dumb"}},
        {ex:"quedarse con la boca abierta", mean:{es:"quedarse muy sorprendido, asombrado", en:"to be astonished, jaw-dropped"}},
        {ex:"quedarse en blanco", mean:{es:"quedarse sin saber qué decir, mente en blanco", en:"to draw a blank, mind goes empty"}},
        {ex:"quedarse sin palabras", mean:{es:"no saber qué responder por la sorpresa o la emoción", en:"to be speechless from surprise or emotion"}},
        {ex:"quedarse en los huesos", mean:{es:"adelgazar muchísimo", en:"to get extremely thin"}},
        {ex:"quedarse de piedra", mean:{es:"quedarse impactado por una sorpresa", en:"to be stunned by a surprise"}},
        {ex:"hacerse tarde", mean:{es:"ir pasando el tiempo, empezar a ser tarde", en:"to be getting late"}}
      ]
    },
    mcTitle: {es:"Tipo A — Elige el verbo correcto", en:"Type A — Choose the right verb"},
    fillTitle: {es:"Tipo B — Completa y conjuga", en:"Type B — Complete and conjugate"},
    fillNote: {es:"Rellena el hueco con ponerse / quedarse / hacerse en el tiempo correcto de indicativo o en imperativo.", en:"Fill the gap with ponerse / quedarse / hacerse in the right indicative tense or the imperative."},
    mc: [
      {q:"¿Estás bien? De repente, ___ pálido.", o:["te has puesto","te has hecho"], a:"te has puesto", ex:{es:"Cambio repentino de color → ponerse.", en:"Sudden change of colour → ponerse."}},
      {q:"No puedo comer marisco: una vez ___ enfermo.", o:["me quedé","me puse"], a:"me puse", ex:{es:"Malestar repentino y pasajero → ponerse enfermo.", en:"Sudden, temporary illness → ponerse enfermo."}},
      {q:"Si Paco pregunta por mí, ___ el sueco.", o:["ponte","hazte"], a:"hazte", ex:{es:"Estructura fija: hacerse el sueco = fingir que no te enteras.", en:"Fixed structure: hacerse el sueco = pretend you don't notice."}},
      {q:"Todos ___ viejos cada día.", o:["nos hacemos","nos ponemos"], a:"nos hacemos", ex:{es:"Cambio gradual → hacerse (hacerse mayor/viejo).", en:"Gradual change → hacerse (hacerse mayor/viejo)."}},
      {q:"¿Cuándo ___ vegano?", o:["te hiciste","te quedaste"], a:"te hiciste", ex:{es:"Ideología o creencia, voluntaria y duradera → hacerse.", en:"Voluntary, lasting ideology or belief → hacerse."}},
      {q:"___ con la boca abierta.", o:["Me hice","Me quedé"], a:"Me quedé", ex:{es:"Expresión fija: quedarse con la boca abierta = quedarse muy sorprendido.", en:"Fixed expression: quedarse con la boca abierta = to be astonished."}},
      {q:"¡No ___ nerviosa, el examen será fácil!", o:["te hagas","te pongas"], a:"te pongas", ex:{es:"Estado repentino e involuntario → ponerse nervioso.", en:"Sudden, involuntary state → ponerse nervioso."}},
      {q:"Si viene el revisor, ___ la dormida.", o:["quédate","hazte"], a:"hazte", ex:{es:"Estructura fija: hacerse el/la dormido/a = fingir que duermes.", en:"Fixed structure: hacerse el/la dormido/a = pretend to be asleep."}}
    ],
    fill: [
      {q:"Paco ___ huérfano a los 20 años.", hint:"(indefinido, él)", a:"se quedó", alt:["se quedo"], ex:{es:"Algo que se pierde y es duradero → quedarse.", en:"Something lost, lasting → quedarse."}},
      {q:"Cuando le dije la verdad, ___ completamente blanco.", hint:"(indefinido, él)", a:"se puso", alt:["se quedó","se quedo"], ex:{es:"Adjetivo de color y cambio repentino → ponerse.", en:"Colour adjective, sudden change → ponerse."}},
      {q:"¿Sabes que Juan ___ psicólogo? Siempre quiso estudiar psicología.", hint:"(perfecto, él)", a:"se ha hecho", alt:["se hizo"], ex:{es:"Profesión elegida, voluntaria y duradera → hacerse.", en:"Chosen profession, voluntary and lasting → hacerse."}},
      {q:"Mi prima ___ coja después del accidente de moto.", hint:"(indefinido, ella)", a:"se quedó", alt:["se quedo","se ha quedado"], ex:{es:"Consecuencia de un shock, involuntaria y duradera → quedarse.", en:"Result of a shock, involuntary and lasting → quedarse."}},
      {q:"¿Este es Pedrito? ¡___ muy mayor!", hint:"(perfecto, él)", a:"se ha hecho", alt:["se hizo"], ex:{es:"Cambio gradual: hacerse mayor.", en:"Gradual change: hacerse mayor."}},
      {q:"No ___ el sordo, Luis, que te estoy hablando a ti.", hint:"(imperativo negativo, tú)", a:"te hagas", ex:{es:"Estructura fija: hacerse el sordo = fingir que no oyes ni te enteras.", en:"Fixed structure: hacerse el sordo = pretend you can't hear."}},
      {q:"¡Maribel, no ___ callada, dime algo!", hint:"(imperativo negativo, tú)", a:"te quedes", ex:{es:"Adjetivo -ado/-ido → quedarse (nunca ponerse callado).", en:"-ado/-ido adjective → quedarse (never ponerse callado)."}},
      {q:"Siempre que cojo un avión ___ histérica.", hint:"(presente, yo)", a:"me pongo", ex:{es:"Reacción repentina y pasajera → ponerse.", en:"Sudden, temporary reaction → ponerse."}},
      {q:"…pero cuando aterrizo ___ relajada.", hint:"(presente, yo)", a:"me quedo", ex:{es:"Estado que se instala tras el proceso → quedarse.", en:"State that settles in after the process → quedarse."}}
    ],
    ai: "Genera un set COMPLETAMENTE NUEVO de ejercicios (nivel B1-B2, frases originales, naturales y variadas) sobre los verbos de cambio PONERSE, QUEDARSE y HACERSE. Reglas: ponerse + adjetivo = cambio repentino, involuntario, poco duradero, colores, nunca participios -ado/-ido; quedarse = cambio por shock o proceso largo, duradero, frecuente con -ado/-ido y con algo que se pierde (ciego, sordo, viudo, calvo, huérfano); hacerse = cambio voluntario y duradero (profesión, religión, ideología), cambio gradual (hacerse mayor, hacerse tarde) y la estructura fija hacerse el sueco/sordo/tonto/dormido = fingir. Incluye OBLIGATORIAMENTE 2 o 3 expresiones fijas (ponerse como una fiera, hacerse el sueco, quedarse con la boca abierta, quedarse en blanco, quedarse sin palabras, quedarse de piedra, quedarse en los huesos, hacerse tarde) repartidas entre los dos tipos, y en su explicación di su significado NO literal. Devuelve JSON: {\"mc\":[{\"q\":\"frase con ___\",\"o\":[\"opción1\",\"opción2\"],\"a\":\"opción correcta\",\"ex\":\"explicación breve de la regla\"}], \"fill\":[{\"q\":\"frase con ___\",\"hint\":\"(tiempo, persona)\",\"a\":\"forma conjugada correcta\",\"ex\":\"explicación breve de la regla\"}]}. 8 items en mc y 8 en fill. En mc las opciones son formas ya conjugadas de dos verbos de cambio distintos."
  },

  tampoco: {
    title: {es:"Yo también / yo tampoco · A mí también / a mí tampoco", en:"Yo también / yo tampoco · A mí también / a mí tampoco"},
    body: {es:"La elección depende de una sola cosa: si en la frase del otro TÚ eres el sujeto, respondes «yo»; si eres complemento indirecto (gustar, doler, apetecer…), respondes «a mí».", en:"The choice depends on one thing: if you are the subject of the other person's sentence, answer with «yo»; if you are the indirect object (gustar, doler, apetecer…), answer with «a mí»."},
    theory: [
      {v:"yo también / yo tampoco", sub:{es:"tú eres el SUJETO del verbo", en:"you are the SUBJECT of the verb"}, color:"var(--terra)", bg:"var(--terra-soft)", fg:"var(--terra-d)", rules:[
        {es:"Verbos con sujeto normal: tener, ir, vivir, estudiar, querer, hablar, comer…", en:"Verbs with a normal subject: tener, ir, vivir, estudiar, querer, hablar, comer…"},
        {es:"Frase afirmativa → yo también: «Tengo hambre.» → «Yo también.»", en:"Affirmative sentence → yo también: «Tengo hambre.» → «Yo también.»"},
        {es:"Frase negativa → yo tampoco: «No tengo hambre.» → «Yo tampoco.»", en:"Negative sentence → yo tampoco: «No tengo hambre.» → «Yo tampoco.»"},
        {es:"Para no estar de acuerdo: yo sí (a una negativa) / yo no (a una afirmativa).", en:"To disagree: yo sí (to a negative) / yo no (to an affirmative)."}
      ]},
      {v:"a mí también / a mí tampoco", sub:{es:"tú eres COMPLEMENTO INDIRECTO", en:"you are the INDIRECT OBJECT"}, color:"var(--blue)", bg:"var(--blue-soft)", fg:"var(--blue-d)", rules:[
        {es:"Verbos tipo gustar: gustar, encantar, apetecer, doler, interesar, molestar, parecer, importar…", en:"Gustar-type verbs: gustar, encantar, apetecer, doler, interesar, molestar, parecer, importar…"},
        {es:"Afirmativa → a mí también: «Me gusta el jazz.» → «A mí también.»", en:"Affirmative → a mí también: «Me gusta el jazz.» → «A mí también.»"},
        {es:"Negativa → a mí tampoco: «No me gusta el jazz.» → «A mí tampoco.»", en:"Negative → a mí tampoco: «No me gusta el jazz.» → «A mí tampoco.»"},
        {es:"Para no estar de acuerdo: a mí sí / a mí no.", en:"To disagree: a mí sí / a mí no."}
      ]},
      {v:"el truco", sub:{es:"mira el pronombre de la otra frase", en:"look at the pronoun in the other sentence"}, color:"var(--gold)", bg:"var(--gold-soft)", fg:"var(--gold-d)", rules:[
        {es:"Si la frase lleva me / te / le (Me duele, Te encanta), la respuesta lleva «a mí».", en:"If the sentence has me / te / le (Me duele, Te encanta), the answer takes «a mí»."},
        {es:"Si no lleva pronombre (Vivo aquí, No fumo), la respuesta es «yo».", en:"If there is no pronoun (Vivo aquí, No fumo), the answer is «yo»."},
        {es:"Funciona igual con otras personas: a ti también, a él tampoco / tú también, ella tampoco.", en:"Same with other people: a ti también, a él tampoco / tú también, ella tampoco."},
        {es:"«También» responde a lo afirmativo; «tampoco» responde siempre a lo negativo.", en:"«También» answers affirmatives; «tampoco» always answers negatives."}
      ]}
    ],
    extra: {
      title: {es:"10 pares contrastados", en:"10 contrasting pairs"},
      note: {es:"La misma idea, dos estructuras: mismo significado, respuesta distinta.", en:"The same idea in two structures: same meaning, different answer."},
      items: [
        {ex:"— Tengo sueño. → Yo también.  ·  — Me apetece dormir. → A mí también.", mean:{es:"tener: yo soy el sujeto. apetecer: el sujeto es «dormir» y yo soy complemento indirecto.", en:"tener: I am the subject. apetecer: «dormir» is the subject and I am the indirect object."}},
        {ex:"— No hablo alemán. → Yo tampoco.  ·  — No me sale el alemán. → A mí tampoco.", mean:{es:"hablar lleva sujeto; salir lleva «me».", en:"hablar has a subject; salir takes «me»."}},
        {ex:"— Quiero café. → Yo también.  ·  — Me encanta el café. → A mí también.", mean:{es:"querer: sujeto yo. encantar: el café es el sujeto.", en:"querer: I am the subject. encantar: coffee is the subject."}},
        {ex:"— No entiendo la lección. → Yo tampoco.  ·  — No me queda claro. → A mí tampoco.", mean:{es:"entender: sujeto yo. quedar claro: «me».", en:"entender: I am the subject. quedar claro: takes «me»."}},
        {ex:"— Estudio por la noche. → Yo también.  ·  — Me viene bien la noche. → A mí también.", mean:{es:"estudiar: sujeto yo. venir bien: «me».", en:"estudiar: I am the subject. venir bien: takes «me»."}},
        {ex:"— No he dormido nada. → Yo tampoco.  ·  — No me ha dejado dormir el ruido. → A mí tampoco.", mean:{es:"dormir: sujeto yo. dejar: el sujeto es el ruido.", en:"dormir: I am the subject. dejar: the noise is the subject."}},
        {ex:"— Voy al cine el viernes. → Yo también.  ·  — Me interesa esa película. → A mí también.", mean:{es:"ir: sujeto yo. interesar: la película es el sujeto.", en:"ir: I am the subject. interesar: the film is the subject."}},
        {ex:"— No soporto el calor. → Yo tampoco.  ·  — No me gusta el calor. → A mí tampoco.", mean:{es:"soportar: sujeto yo. gustar: el calor es el sujeto.", en:"soportar: I am the subject. gustar: heat is the subject."}},
        {ex:"— Me duele la cabeza. → A mí también.  ·  — Tengo dolor de cabeza. → Yo también.", mean:{es:"doler siempre con «a mí»; tener con «yo».", en:"doler always with «a mí»; tener with «yo»."}},
        {ex:"— No me importa esperar. → A mí tampoco.  ·  — No quiero esperar. → Yo tampoco.", mean:{es:"importar: «a mí». querer: «yo».", en:"importar: «a mí». querer: «yo»."}}
      ]
    },
    mcTitle: {es:"Elige la respuesta correcta", en:"Choose the right answer"},
    fillTitle: {es:"Completa la respuesta", en:"Complete the answer"},
    fillNote: {es:"Escribe yo también / yo tampoco / a mí también / a mí tampoco.", en:"Write yo también / yo tampoco / a mí también / a mí tampoco."},
    mc: [
      {q:"— Me encanta el chocolate. — ___", o:["A mí también","Yo también","A mí tampoco","Yo tampoco"], a:"A mí también", ex:{es:"encantar → complemento indirecto, frase afirmativa.", en:"encantar → indirect object, affirmative sentence."}},
      {q:"— No tengo coche. — ___", o:["Yo tampoco","A mí tampoco","Yo también","A mí también"], a:"Yo tampoco", ex:{es:"tener → yo soy el sujeto, frase negativa.", en:"tener → I am the subject, negative sentence."}},
      {q:"— No me apetece salir hoy. — ___", o:["A mí tampoco","Yo tampoco","A mí también","Yo también"], a:"A mí tampoco", ex:{es:"apetecer → «a mí», y la frase es negativa.", en:"apetecer → «a mí», and the sentence is negative."}},
      {q:"— Vivo en el centro. — ___", o:["Yo también","A mí también","Yo tampoco","A mí tampoco"], a:"Yo también", ex:{es:"vivir → sujeto yo, frase afirmativa.", en:"vivir → I am the subject, affirmative."}},
      {q:"— Me duelen los pies. — ___", o:["A mí también","Yo también","A mí tampoco","Yo tampoco"], a:"A mí también", ex:{es:"doler → siempre con «a mí».", en:"doler → always with «a mí»."}},
      {q:"— Nunca he estado en Perú. — ___", o:["Yo tampoco","A mí tampoco","Yo también","A mí también"], a:"Yo tampoco", ex:{es:"estar → sujeto yo, y «nunca» hace la frase negativa.", en:"estar → I am the subject, and «nunca» makes it negative."}},
      {q:"— No me interesa la política. — ___", o:["A mí tampoco","Yo tampoco","A mí también","Yo también"], a:"A mí tampoco", ex:{es:"interesar → «a mí», frase negativa.", en:"interesar → «a mí», negative sentence."}},
      {q:"— Trabajo los sábados. — ___", o:["Yo también","A mí también","Yo tampoco","A mí tampoco"], a:"Yo también", ex:{es:"trabajar → sujeto yo, frase afirmativa.", en:"trabajar → I am the subject, affirmative."}},
      {q:"— No soporto las colas. — ___", o:["Yo tampoco","A mí tampoco","Yo también","A mí también"], a:"Yo tampoco", ex:{es:"soportar → sujeto yo, frase negativa.", en:"soportar → I am the subject, negative."}},
      {q:"— Me parece muy caro. — ___", o:["A mí también","Yo también","A mí tampoco","Yo tampoco"], a:"A mí también", ex:{es:"parecer con pronombre → «a mí», frase afirmativa.", en:"parecer with a pronoun → «a mí», affirmative."}}
    ],
    fill: [
      {q:"— Me gusta mucho este barrio. — ___.", hint:"(estoy de acuerdo)", a:"a mí también", ex:{es:"gustar → «a mí», frase afirmativa.", en:"gustar → «a mí», affirmative."}},
      {q:"— No como carne. — ___.", hint:"(estoy de acuerdo)", a:"yo tampoco", ex:{es:"comer → sujeto yo, frase negativa.", en:"comer → I am the subject, negative."}},
      {q:"— Hablo tres idiomas. — ___.", hint:"(estoy de acuerdo)", a:"yo también", ex:{es:"hablar → sujeto yo, frase afirmativa.", en:"hablar → I am the subject, affirmative."}},
      {q:"— No me molesta el ruido. — ___.", hint:"(estoy de acuerdo)", a:"a mí tampoco", ex:{es:"molestar → «a mí», frase negativa.", en:"molestar → «a mí», negative."}},
      {q:"— Me encantan los perros. — ___.", hint:"(estoy de acuerdo)", a:"a mí también", ex:{es:"encantar → «a mí», frase afirmativa.", en:"encantar → «a mí», affirmative."}},
      {q:"— No he visto esa serie. — ___.", hint:"(estoy de acuerdo)", a:"yo tampoco", ex:{es:"ver → sujeto yo, frase negativa.", en:"ver → I am the subject, negative."}},
      {q:"— Me da miedo volar. — ___.", hint:"(estoy de acuerdo)", a:"a mí también", ex:{es:"dar miedo → «a mí»; el sujeto es «volar».", en:"dar miedo → «a mí»; the subject is «volar»."}},
      {q:"— Voy al gimnasio por la mañana. — ___.", hint:"(estoy de acuerdo)", a:"yo también", ex:{es:"ir → sujeto yo, frase afirmativa.", en:"ir → I am the subject, affirmative."}},
      {q:"— No me apetece nada cocinar hoy. — ___.", hint:"(estoy de acuerdo)", a:"a mí tampoco", ex:{es:"apetecer → «a mí», frase negativa.", en:"apetecer → «a mí», negative."}},
      {q:"— Nunca llego tarde. — ___.", hint:"(estoy de acuerdo)", a:"yo tampoco", ex:{es:"llegar → sujeto yo; «nunca» la hace negativa.", en:"llegar → I am the subject; «nunca» makes it negative."}}
    ],
    ai: "Genera un set COMPLETAMENTE NUEVO de ejercicios (nivel A2-B1, frases originales y naturales, diálogos cortos) para practicar la diferencia entre YO TAMBIÉN / YO TAMPOCO (cuando el estudiante es el SUJETO del verbo: tener, ir, vivir, trabajar, comer, querer…) y A MÍ TAMBIÉN / A MÍ TAMPOCO (cuando es COMPLEMENTO INDIRECTO con verbos tipo gustar: gustar, encantar, apetecer, doler, interesar, molestar, parecer, dar miedo…). «También» responde a frases afirmativas y «tampoco» a frases negativas. Devuelve JSON: {\"mc\":[{\"q\":\"— frase del interlocutor. — ___\",\"o\":[\"Yo también\",\"A mí también\",\"Yo tampoco\",\"A mí tampoco\"],\"a\":\"opción correcta\",\"ex\":\"explicación breve: qué verbo es y por qué\"}], \"fill\":[{\"q\":\"— frase del interlocutor. — ___.\",\"hint\":\"(estoy de acuerdo)\",\"a\":\"respuesta correcta en minúsculas\",\"ex\":\"explicación breve\"}]}. 10 items en mc y 10 en fill, mezclando los cuatro casos."
  },

  emociones: {
    title: {es:"Mis emociones: me encanta, me da rabia, odio…", en:"My emotions: me encanta, me da rabia, odio…"},
    body: {es:"Casi todos los verbos de emoción funcionan como «gustar» (me molesta, me da miedo, me pone triste); otros llevan sujeto normal (odio, adoro, no soporto, estoy harto/a de). Después va un sustantivo, un infinitivo o que + subjuntivo.", en:"Most emotion verbs work like «gustar» (me molesta, me da miedo, me pone triste); others take a normal subject (odio, adoro, no soporto, estoy harto/a de). They are followed by a noun, an infinitive or que + subjunctive."},
    theory: [
      {v:"+ sustantivo", sub:{es:"lo que provoca la emoción", en:"what causes the emotion"}, color:"var(--terra)", bg:"var(--terra-soft)", fg:"var(--terra-d)", rules:[
        {es:"Con los verbos tipo gustar, el verbo concuerda con la cosa: me encanta el cine / me encantan las fiestas.", en:"With gustar-type verbs, the verb agrees with the thing: me encanta el cine / me encantan las fiestas."},
        {es:"«La gente» es singular: me molesta la gente que grita.", en:"«La gente» is singular: me molesta la gente que grita."},
        {es:"Odio, adoro y no soporto llevan sujeto normal: (yo) odio los lunes.", en:"Odio, adoro and no soporto take a normal subject: (yo) odio los lunes."},
        {es:"Estoy harto/a de + sustantivo: estoy harta de las reuniones.", en:"Estoy harto/a de + noun: estoy harta de las reuniones."}
      ]},
      {v:"+ infinitivo", sub:{es:"el MISMO sujeto", en:"the SAME subject"}, color:"var(--blue)", bg:"var(--blue-soft)", fg:"var(--blue-d)", rules:[
        {es:"La persona que siente es la misma que hace la acción: me apasiona conocer gente nueva.", en:"The person who feels is the one doing the action: me apasiona conocer gente nueva."},
        {es:"Odio mentir → yo odio + yo miento.", en:"Odio mentir → I hate + I lie."},
        {es:"Me da miedo viajar solo. · Me da pereza cocinar. · Estoy harto de esperar.", en:"Me da miedo viajar solo. · Me da pereza cocinar. · Estoy harto de esperar."},
        {es:"Con infinitivo el verbo va en singular: me encanta bailar y cantar.", en:"With an infinitive the verb is singular: me encanta bailar y cantar."}
      ]},
      {v:"+ que + subjuntivo", sub:{es:"sujetos DIFERENTES", en:"DIFFERENT subjects"}, color:"var(--sage)", bg:"var(--sage-soft)", fg:"var(--sage-d)", rules:[
        {es:"Una persona siente y otra hace la acción: me da rabia que alguien critique mi país.", en:"One person feels and another does the action: me da rabia que alguien critique mi país."},
        {es:"Siempre subjuntivo, aunque sea un hecho real: me sienta mal que mis amigos se vayan sin mí.", en:"Always subjunctive, even for a real fact: me sienta mal que mis amigos se vayan sin mí."},
        {es:"Con harto: estoy harto de que llegues tarde.", en:"With harto: estoy harto de que llegues tarde."},
        {es:"En pasado, imperfecto de subjuntivo: me molestó que no me llamaras.", en:"In the past, imperfect subjunctive: me molestó que no me llamaras."}
      ]}
    ],
    extra: {
      title: {es:"¿Reconoces tus emociones? Expresiones por emoción", en:"Do you recognise your emotions? Expressions by emotion"},
      note: {es:"La mayoría funcionan como gustar: me + verbo + lo que provoca la emoción.", en:"Most work like gustar: me + verb + what causes the emotion."},
      items: [
        {ex:"Cariño — me encanta, me gusta, me fascina, adoro", mean:{es:"afecto: algo o alguien te gusta mucho", en:"affection: you really like something or someone"}},
        {ex:"Sorpresa — me extraña, me sorprende", mean:{es:"algo es inesperado o raro", en:"surprise: something is unexpected or strange"}},
        {ex:"Miedo — me da pánico, me da miedo, me preocupa, me asusta, me da ansiedad", mean:{es:"algo te asusta o te inquieta", en:"fear: something scares or worries you"}},
        {ex:"Enfado — me da rabia, me molesta, me irrita, odio, me pone furioso/a", mean:{es:"algo te enfada", en:"anger: something makes you angry"}},
        {ex:"Aburrimiento — me cansa, me aburre, me fastidia", mean:{es:"algo te aburre o te cansa", en:"boredom: something bores or tires you"}},
        {ex:"Dolor — me duele, me sienta mal, me hace sufrir", mean:{es:"algo te hace daño emocional", en:"pain: something hurts you emotionally"}},
        {ex:"Alegría — me pone contento/a, me hace feliz, me ilusiona, me alegra", mean:{es:"algo te hace feliz", en:"joy: something makes you happy"}},
        {ex:"Indiferencia — me da igual, no me importa, no me interesa", mean:{es:"algo no te afecta", en:"indifference: something doesn't affect you"}},
        {ex:"Tristeza — me pongo triste, me da pena, me entristece", mean:{es:"algo te pone triste", en:"sadness: something makes you sad"}}
      ]
    },
    mcTitle: {es:"Tipo A — Elige la forma correcta", en:"Type A — Choose the right form"},
    fillTitle: {es:"Tipo B — Infinitivo o subjuntivo", en:"Type B — Infinitive or subjunctive"},
    fillNote: {es:"Escribe el verbo en infinitivo (mismo sujeto) o en presente de subjuntivo (sujetos diferentes).", en:"Write the verb as an infinitive (same subject) or in the present subjunctive (different subjects)."},
    mc: [
      {q:"Me encanta ___ tiempo con mis amigos.", o:["pasar","que paso"], a:"pasar", ex:{es:"Yo siento y yo paso tiempo: mismo sujeto → infinitivo.", en:"I feel and I spend time: same subject → infinitive."}},
      {q:"Me molesta que la gente ___ en el cine.", o:["habla","hable"], a:"hable", ex:{es:"Yo siento, la gente habla: sujetos diferentes → que + subjuntivo.", en:"I feel, people talk: different subjects → que + subjunctive."}},
      {q:"Me ___ las películas de terror.", o:["da miedo","dan miedo"], a:"dan miedo", ex:{es:"Tipo gustar: el verbo concuerda con «las películas» (plural).", en:"Gustar-type: the verb agrees with «las películas» (plural)."}},
      {q:"Me pone triste que mis padres ___ tan lejos.", o:["viven","vivan"], a:"vivan", ex:{es:"Emoción + que + otro sujeto → subjuntivo, aunque sea un hecho real.", en:"Emotion + que + another subject → subjunctive, even for a real fact."}},
      {q:"Estoy harta ___ las reuniones largas.", o:["de","que"], a:"de", ex:{es:"Estar harto/a DE + sustantivo, infinitivo o que + subjuntivo.", en:"Estar harto/a DE + noun, infinitive or que + subjunctive."}},
      {q:"Me da pereza ___ la cena después del trabajo.", o:["preparar","que prepare"], a:"preparar", ex:{es:"Yo siento y yo preparo: mismo sujeto → infinitivo.", en:"I feel and I cook: same subject → infinitive."}},
      {q:"¿Te importa que ___ la ventana?", o:["abro","abra"], a:"abra", ex:{es:"Tú sientes, yo abro: sujetos diferentes → subjuntivo.", en:"You feel, I open: different subjects → subjunctive."}},
      {q:"Me ___ la gente que no escucha.", o:["fastidia","fastidian"], a:"fastidia", ex:{es:"«La gente» es singular → fastidia.", en:"«La gente» is singular → fastidia."}},
      {q:"Me alegra mucho que ___ venir a mi cumpleaños.", o:["puedes","puedas"], a:"puedas", ex:{es:"Emoción + que + otro sujeto → subjuntivo (poder → puedas).", en:"Emotion + que + another subject → subjunctive (poder → puedas)."}},
      {q:"No soporto ___ en el metro en hora punta.", o:["ir","que vaya"], a:"ir", ex:{es:"Yo no soporto y yo voy: mismo sujeto → infinitivo.", en:"I can't stand it and I'm the one going: same subject → infinitive."}}
    ],
    fill: [
      {q:"Me da rabia que mi jefe me ___ en el último momento.", hint:"(llamar)", a:"llame", ex:{es:"Sujetos diferentes (yo / mi jefe) → subjuntivo.", en:"Different subjects (me / my boss) → subjunctive."}},
      {q:"Me encanta ___ por la playa al atardecer.", hint:"(pasear)", a:"pasear", ex:{es:"Mismo sujeto → infinitivo.", en:"Same subject → infinitive."}},
      {q:"No me gusta que mis amigos ___ tarde.", hint:"(llegar)", a:"lleguen", ex:{es:"Sujetos diferentes → subjuntivo. Ojo: llegar → lleguen (g → gu).", en:"Different subjects → subjunctive. Note: llegar → lleguen (g → gu)."}},
      {q:"Me preocupa que mi hermana no ___ bien.", hint:"(dormir)", a:"duerma", ex:{es:"Sujetos diferentes → subjuntivo. Dormir: o → ue.", en:"Different subjects → subjunctive. Dormir: o → ue."}},
      {q:"Me sienta fatal que un amigo me ___.", hint:"(mentir)", a:"mienta", ex:{es:"Sujetos diferentes → subjuntivo. Mentir: e → ie.", en:"Different subjects → subjunctive. Mentir: e → ie."}},
      {q:"Odio que la gente me ___ cuando hablo.", hint:"(interrumpir)", a:"interrumpa", ex:{es:"Yo odio, la gente interrumpe → subjuntivo; «la gente» es singular.", en:"I hate, people interrupt → subjunctive; «la gente» is singular."}},
      {q:"Me fascina ___ idiomas nuevos.", hint:"(aprender)", a:"aprender", ex:{es:"Mismo sujeto → infinitivo.", en:"Same subject → infinitive."}},
      {q:"Me pone nervioso que el profesor ___ preguntas sin avisar.", hint:"(hacer)", a:"haga", ex:{es:"Sujetos diferentes → subjuntivo. Hacer → haga (irregular).", en:"Different subjects → subjunctive. Hacer → haga (irregular)."}},
      {q:"¿Te molesta que ___ la música un poco alta?", hint:"(poner, yo)", a:"ponga", ex:{es:"Tú sientes, yo pongo → subjuntivo. Poner → ponga.", en:"You feel, I put on → subjunctive. Poner → ponga."}},
      {q:"Me ilusiona que mis padres ___ a verme en diciembre.", hint:"(venir)", a:"vengan", ex:{es:"Sujetos diferentes → subjuntivo. Venir → vengan.", en:"Different subjects → subjunctive. Venir → vengan."}}
    ],
    ai: "Genera un set COMPLETAMENTE NUEVO de ejercicios (nivel B1, frases originales, naturales y variadas) sobre los verbos de emoción en español: me encanta, me gusta, me fascina, adoro, me sorprende, me extraña, me da miedo, me preocupa, me asusta, me da rabia, me molesta, me irrita, odio, me pone furioso, me aburre, me cansa, me fastidia, me duele, me sienta mal, me pone contento, me hace feliz, me ilusiona, me alegra, me da igual, no me importa, me da pena, me pone triste, no soporto, estoy harto de, me apasiona, me horroriza, me da pereza. Reglas: + sustantivo (con los verbos tipo gustar, el verbo concuerda con la cosa; «la gente» es singular); + infinitivo cuando el sujeto es el mismo; + que + subjuntivo cuando los sujetos son diferentes, aunque sea un hecho real; estar harto DE. Devuelve SOLO JSON: {\"mc\":[{\"q\":\"frase con ___\",\"o\":[\"2-4 opciones\"],\"a\":\"opción correcta exacta\",\"ex\":\"explicación breve en español\"}], \"fill\":[{\"q\":\"frase con ___\",\"hint\":\"(infinitivo)\",\"a\":\"forma correcta (infinitivo o presente de subjuntivo)\",\"ex\":\"explicación breve en español\"}]}. 10 items en mc y 10 en fill."
  }
};

// ---------- Historias con huecos ----------
// Marker format inside text: [answer|hint|tenseCode|extra explanation (optional)|alt1;alt2 (optional)]
export const HIST_TENSES = {
  pres:  {es:"presente", en:"present", why:{es:"Presente: rutinas, hábitos o algo actual.", en:"Present: routines, habits or something current."}},
  ind:   {es:"pretérito indefinido", en:"preterite", why:{es:"Indefinido: acción terminada en el pasado.", en:"Preterite: a finished action in the past."}},
  imp:   {es:"pretérito imperfecto", en:"imperfect", why:{es:"Imperfecto: descripción, contexto o acción en desarrollo en el pasado.", en:"Imperfect: description, background or an ongoing action in the past."}},
  perf:  {es:"pretérito perfecto", en:"present perfect", why:{es:"Pretérito perfecto: pasado dentro de un tiempo que no ha terminado (hoy, esta mañana…).", en:"Present perfect: past within a time period that isn't over (today, this morning…)."}},
  plus:  {es:"pluscuamperfecto", en:"pluperfect", why:{es:"Pluscuamperfecto: acción anterior a otra acción pasada.", en:"Pluperfect: an action before another past action."}},
  fut:   {es:"futuro", en:"future", why:{es:"Futuro: planes, predicciones o suposiciones.", en:"Future: plans, predictions or guesses."}},
  cond:  {es:"condicional", en:"conditional", why:{es:"Condicional: situación hipotética o deseo.", en:"Conditional: hypothetical situation or wish."}},
  impv:  {es:"imperativo", en:"imperative", why:{es:"Imperativo afirmativo: una orden, instrucción o consejo.", en:"Affirmative imperative: an order, instruction or advice."}},
  impn:  {es:"imperativo negativo", en:"negative imperative", why:{es:"Imperativo negativo: no + presente de subjuntivo.", en:"Negative imperative: no + present subjunctive."}},
  subj:  {es:"presente de subjuntivo", en:"present subjunctive", why:{es:"Presente de subjuntivo.", en:"Present subjunctive."}},
  subji: {es:"imperfecto de subjuntivo", en:"imperfect subjunctive", why:{es:"Imperfecto de subjuntivo.", en:"Imperfect subjunctive."}}
};

export const HISTORIAS = [
  {id:"valencia", title:{es:"Un fin de semana en Valencia", en:"A weekend in Valencia"}, focus:{es:"indefinido · imperfecto · pluscuamperfecto", en:"preterite · imperfect · pluperfect"},
   text:"El sábado pasado [fui|ir, yo|ind] a Valencia con mi hermana. [Hacía|hacer|imp|El tiempo es descripción.] un sol increíble y la ciudad [estaba|estar|imp] llena de turistas. Primero [paseamos|pasear, nosotros|ind] por el centro y luego [comimos|comer, nosotros|ind] una paella enorme cerca de la playa. Mientras [comíamos|comer, nosotros|imp|«Mientras» marca una acción en desarrollo.], un músico [empezó|empezar|ind|Acción que interrumpe a otra.] a tocar la guitarra. Mi hermana nunca [había probado|probar|plus|Antes de ese día.] la horchata, así que después [fuimos|ir, nosotros|ind] a buscarla. ¡Le [encantó|encantar|ind]!"},

  {id:"rutina", title:{es:"Mi rutina en Barcelona", en:"My routine in Barcelona"}, focus:{es:"presente · reflexivos", en:"present · reflexive verbs"},
   text:"Todos los días [me despierto|despertarse, yo|pres|Despertarse: e → ie.] a las siete. Primero [me ducho|ducharse, yo|pres] y después [desayuno|desayunar, yo|pres] en la terraza. Mi compañero de piso [sale|salir|pres] muy temprano porque [trabaja|trabajar|pres] en un hospital. Por la tarde [voy|ir, yo|pres] a clase de español. Mis compañeros de clase [son|ser|pres] de muchos países y siempre [hablamos|hablar, nosotros|pres] en español. Los viernes [solemos|soler, nosotros|pres|Soler + infinitivo = hacer algo normalmente.] cenar juntos. ¿Y tú? ¿Qué [haces|hacer, tú|pres] normalmente los fines de semana?"},

  {id:"mexico", title:{es:"Planes para el verano", en:"Summer plans"}, focus:{es:"futuro · cuando + subjuntivo · ojalá", en:"future · cuando + subjunctive · ojalá"},
   text:"El próximo verano [viajaré|viajar, yo|fut||voy a viajar;viajo] a México. Mis amigos me [esperarán|esperar|fut||van a esperar;esperan] en el aeropuerto. Cuando [llegue|llegar, yo|subj|Cuando + acción futura → subjuntivo. Llegar → llegue (g → gu).] a Ciudad de México, [visitaremos|visitar, nosotros|fut||vamos a visitar] las pirámides de Teotihuacán. Si [tengo|tener, yo|pres|Si + presente (nunca presente de subjuntivo).] tiempo, también [iré|ir, yo|fut||voy a ir;voy] a Oaxaca. Creo que [hará|hacer|fut|Creo que + indicativo.|va a hacer;hace] mucho calor, así que [llevaré|llevar, yo|fut||voy a llevar;llevo] ropa ligera. Ojalá [podamos|poder, nosotros|subj|Ojalá + subjuntivo.] ver un partido en el Estadio Azteca. ¡Seguro que [será|ser|fut||va a ser] un viaje inolvidable!"},

  {id:"tortilla", title:{es:"La receta de mi abuela", en:"My grandmother's recipe"}, focus:{es:"imperativo afirmativo y negativo", en:"affirmative and negative imperative"},
   text:"Mi abuela me dio su receta de tortilla de patatas: «[Pela|pelar, tú|impv] las patatas y [córtalas|cortar + las, tú|impv|Con imperativo afirmativo, el pronombre va pegado al verbo.] en rodajas finas. [Pon|poner, tú|impv|Poner → pon (irregular).] mucho aceite en la sartén. No [frías|freír, tú|impn] las patatas demasiado rápido: [ten|tener, tú|impv|Tener → ten (irregular).] paciencia. Mientras tanto, [bate|batir, tú|impv] los huevos. Luego [mezcla|mezclar, tú|impv] todo y no [añadas|añadir, tú|impn] demasiada sal. Para darle la vuelta, [usa|usar, tú|impv] un plato grande. Y sobre todo, no te [preocupes|preocuparse, tú|impn|Con imperativo negativo, el pronombre va delante.] si no sale perfecta la primera vez.»"},

  {id:"leo", title:{es:"Consejos para Leo", en:"Advice for Leo"}, focus:{es:"subjuntivo · indicativo", en:"subjunctive vs. indicative"},
   text:"Mi amigo Leo se muda a Madrid y está nervioso. Le he dicho: «Te recomiendo que [busques|buscar|subj|Recomendar que + subjuntivo. Buscar → busques (c → qu).] piso cerca del metro. Es importante que [aprendas|aprender|subj|Es importante que + subjuntivo.] algunas expresiones de allí. Me alegra mucho que [tengas|tener|subj|Emoción + que + subjuntivo.] esta oportunidad. No creo que [sea|ser|subj|No creo que + subjuntivo (duda).] difícil hacer amigos. Creo que te [encantará|encantar|fut|Creo que + indicativo (seguridad).|va a encantar;encanta] la ciudad. Cuando [llegues|llegar, tú|subj|Cuando + futuro → subjuntivo.], llámame. Ojalá [encuentres|encontrar, tú|subj|Ojalá + subjuntivo. Encontrar: o → ue.] trabajo pronto. Y no [olvides|olvidar, tú|impn] visitarme en Barcelona.»"},

  {id:"millonario", title:{es:"Si yo fuera millonario", en:"If I were a millionaire"}, focus:{es:"imperfecto de subjuntivo · condicional", en:"imperfect subjunctive · conditional"},
   text:"Si [tuviera|tener, yo|subji|Si + imperfecto de subjuntivo → condicional.|tuviese] mucho dinero, no [trabajaría|trabajar, yo|cond] en una oficina. [Viajaría|viajar, yo|cond] por todo el mundo y [aprendería|aprender, yo|cond] cinco idiomas. Si mis padres [quisieran|querer|subji||quisiesen], les [compraría|comprar, yo|cond] una casa en la playa. Me gustaría que mis amigos [vinieran|venir|subji|Me gustaría que + imperfecto de subjuntivo.|viniesen] conmigo de viaje. Sería genial que todo el mundo [pudiera|poder|subji||pudiese] viajar. Pero mi madre siempre dice: «Aunque [seas|ser, tú|subj|Aunque + subjuntivo: no sabemos si pasará.] rico, no [olvides|olvidar, tú|impn] de dónde vienes».",},

  {id:"tren", title:{es:"El día que perdí el tren", en:"The day I missed the train"}, focus:{es:"perfecto · indefinido · imperfecto · pluscuamperfecto", en:"perfect · preterite · imperfect · pluperfect"},
   text:"Esta mañana [he perdido|perder, yo|perf|«Esta mañana» todavía es hoy.|perdí] el tren otra vez. Cuando [llegué|llegar, yo|ind] a la estación, el tren ya [había salido|salir|plus|Salió antes de que yo llegara.]. [Estaba|estar, yo|imp|Estado de ánimo = descripción.] muy enfadado porque mi jefe me [había dicho|decir|plus|Lo dijo antes, otro día.] que la reunión era importante. Entonces [llamé|llamar, yo|ind] a un taxi, pero [había|haber|imp|Descripción de la situación.] mucho tráfico. Al final [llegué|llegar, yo|ind] media hora tarde. Por suerte, la reunión todavía no [había empezado|empezar|plus]. ¡Qué día! Hoy [he aprendido|aprender, yo|perf||aprendí] una lección."},

  {id:"dani", title:{es:"Una nota para mi compañero de piso", en:"A note for my flatmate"}, focus:{es:"mezcla: presente · imperativo · subjuntivo · futuro", en:"mix: present · imperative · subjunctive · future"},
   text:"Hola, Dani: esta noche no [voy|ir, yo|pres] a cenar en casa porque [tengo|tener, yo|pres] una cena de trabajo. Por favor, [saca|sacar, tú|impv] la basura antes de las diez. Si [llama|llamar|pres|Si + presente.] el casero, [dile|decir + le, tú|impv|Decir → di (irregular) + le.] que le pagaré el alquiler mañana. Te dejo dinero para que [compres|comprar, tú|subj|Para que + subjuntivo.] pan y leche. Cuando [vuelvas|volver, tú|subj|Cuando + futuro → subjuntivo. Volver: o → ue.] del gimnasio, no [hagas|hacer, tú|impn|Hacer → hagas (irregular).] ruido, porque mañana [me levantaré|levantarse, yo|fut||me levanto;me voy a levantar] muy temprano. ¡Gracias! [Nos vemos|verse, nosotros|pres||nos veremos] el sábado."}
];

// ---------- Preposiciones: de / para + infinitivo (régimen preposicional) ----------
export const REGIMEN_RULES = {
  es: [["sustantivo + de + inf.","manera de decir · ganas de salir · miedo de volar · hora de comer"],["adjetivo + de + inf.","fácil de entender · difícil de conseguir · harto de esperar · capaz de hacerlo"],["para + inf.","finalidad (in order to): estudio para aprobar · una app para practicar"],["verbo + prep. + inf.","tratar de · acabar de · dejar de · empezar a · aprender a · ayudar a · pensar en · soñar con"],["truco","way of / time to / afraid of → de · in order to → para"]],
  en: [["noun + de + inf.","manera de decir · ganas de salir · miedo de volar · hora de comer"],["adjective + de + inf.","fácil de entender · difícil de conseguir · harto de esperar · capaz de hacerlo"],["para + inf.","purpose (in order to): estudio para aprobar · una app para practicar"],["verb + prep. + inf.","tratar de · acabar de · dejar de · empezar a · aprender a · ayudar a · pensar en · soñar con"],["trick","way of / time to / afraid of → de · in order to → para"]]
};
export const REGIMEN = [
  {q:"¿Hay una manera más fácil ___ decirlo?",o:["de","para","a","en"],a:"de",ex:{es:"Manera / forma / modo + de + infinitivo.",en:"Manera / forma / modo + de + infinitive."}},
  {q:"Este libro es difícil ___ entender.",o:["de","para","a","en"],a:"de",ex:{es:"Adjetivo + de + infinitivo: fácil/difícil de…",en:"Adjective + de + infinitive: fácil/difícil de…"}},
  {q:"Estudio mucho ___ aprobar el examen.",o:["para","de","por","a"],a:"para",ex:{es:"Finalidad (in order to) → para.",en:"Purpose (in order to) → para."}},
  {q:"Tengo ganas ___ ver a mis amigos.",o:["de","para","a","en"],a:"de",ex:{es:"Tener ganas de + infinitivo.",en:"Tener ganas de + infinitive."}},
  {q:"Estoy harto ___ esperar el autobús.",o:["de","para","con","en"],a:"de",ex:{es:"Estar harto/a de + infinitivo.",en:"Estar harto/a de + infinitive."}},
  {q:"Ya es la hora ___ comer.",o:["de","para","a","en"],a:"de",ex:{es:"La hora de + infinitivo (time to…).",en:"La hora de + infinitive (time to…)."}},
  {q:"Necesito una aplicación ___ practicar español.",o:["para","de","a","en"],a:"para",ex:{es:"¿Para qué sirve? → finalidad → para.",en:"What is it for? → purpose → para."}},
  {q:"Mi amigo me ayudó ___ hacer la mudanza.",o:["a","de","para","en"],a:"a",ex:{es:"Ayudar a + infinitivo.",en:"Ayudar a + infinitive."}},
  {q:"Mi hermano dejó ___ fumar el año pasado.",o:["de","a","para","en"],a:"de",ex:{es:"Dejar de + infinitivo = parar una costumbre.",en:"Dejar de + infinitive = to stop doing something."}},
  {q:"Empecé ___ estudiar español en 2025.",o:["a","de","para","en"],a:"a",ex:{es:"Empezar a + infinitivo.",en:"Empezar a + infinitive."}},
  {q:"Siempre pienso ___ volver a España.",o:["en","de","a","para"],a:"en",ex:{es:"Pensar en + infinitivo (think about).",en:"Pensar en + infinitive (think about)."}},
  {q:"Tengo miedo ___ volar.",o:["de","a","para","en"],a:"de",ex:{es:"Tener miedo de + infinitivo.",en:"Tener miedo de + infinitive."}},
  {q:"No es capaz ___ decir que no.",o:["de","a","para","en"],a:"de",ex:{es:"Ser capaz de + infinitivo.",en:"Ser capaz de + infinitive."}},
  {q:"Trato ___ hablar español todos los días.",o:["de","a","en","para"],a:"de",ex:{es:"Tratar de + infinitivo = intentar.",en:"Tratar de + infinitive = to try to."}},
  {q:"Acabo ___ llegar a casa.",o:["de","a","en","para"],a:"de",ex:{es:"Acabar de + infinitivo = hace muy poco.",en:"Acabar de + infinitive = to have just done."}},
  {q:"Fui al banco ___ abrir una cuenta.",o:["para","de","por","a"],a:"para",ex:{es:"Finalidad → para.",en:"Purpose → para."}},
  {q:"Esta sopa es fácil ___ preparar.",o:["de","para","a","en"],a:"de",ex:{es:"Fácil de + infinitivo (no «fácil para»).",en:"Fácil de + infinitive (not «fácil para»)."}},
  {q:"Sueño ___ vivir en Barcelona.",o:["con","de","en","a"],a:"con",ex:{es:"Soñar con + infinitivo.",en:"Soñar con + infinitive."}},
  {q:"Aprendí ___ nadar de pequeño.",o:["a","de","en","para"],a:"a",ex:{es:"Aprender a + infinitivo.",en:"Aprender a + infinitive."}},
  {q:"Me olvidé ___ cerrar la puerta.",o:["de","a","en","para"],a:"de",ex:{es:"Olvidarse de + infinitivo.",en:"Olvidarse de + infinitive."}}
];
