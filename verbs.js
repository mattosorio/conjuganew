// Spanish verb conjugation dataset — 100 common verbs across 6 tenses.
// Exported as an ES module for the Conjuga design component.

export const TENSES = ["presente", "indefinido", "imperfecto", "perfecto", "futuro", "imperativo", "imperativoneg", "subjpresente", "condicional", "subjimperfecto"];
export const TENSE_LABELS = { presente: "Presente", indefinido: "Indefinido", imperfecto: "Imperfecto", perfecto: "Perfecto", futuro: "Futuro", imperativo: "Imperativo - afirmativo/negativo", imperativoneg: "Imperativo negativo", subjpresente: "Subjuntivo presente", condicional: "Condicional", subjimperfecto: "Subjuntivo imperfecto" };
export const TENSE_DESC = { presente: "present", indefinido: "preterite", imperfecto: "imperfect", perfecto: "present perfect", futuro: "future", imperativo: "imperative (+)", imperativoneg: "imperative (−)", subjpresente: "present subjunctive", condicional: "conditional", subjimperfecto: "imperfect subjunctive" };
export const TENSE_NOTE = { subjpresente: "muy importante", condicional: "muy común en conversación", subjimperfecto: "nivel B2" };
export const TENSE_NOTE_EN = { subjpresente: "very important", condicional: "very common in conversation", subjimperfecto: "level B2" };
export const PRONOUNS = {
  presente: ["yo", "tú", "él/ella", "nosotros", "vosotros", "ellos"],
  indefinido: ["yo", "tú", "él/ella", "nosotros", "vosotros", "ellos"],
  imperfecto: ["yo", "tú", "él/ella", "nosotros", "vosotros", "ellos"],
  perfecto: ["yo", "tú", "él/ella", "nosotros", "vosotros", "ellos"],
  futuro: ["yo", "tú", "él/ella", "nosotros", "vosotros", "ellos"],
  imperativo: ["tú", "usted", "nosotros", "vosotros", "ustedes"],
  imperativoneg: ["tú", "usted", "nosotros", "vosotros", "ustedes"],
  subjpresente: ["yo", "tú", "él/ella", "nosotros", "vosotros", "ellos"],
  condicional: ["yo", "tú", "él/ella", "nosotros", "vosotros", "ellos"],
  subjimperfecto: ["yo", "tú", "él/ella", "nosotros", "vosotros", "ellos"]
};

const V = {};
function reg(inf, en, pre, ind, imp, per, fut, imp2) {
  V[inf] = { en, presente: pre, indefinido: ind, imperfecto: imp, perfecto: per, futuro: fut, imperativo: imp2 };
}

// Helper builders
function ar(s){return[s+"o",s+"as",s+"a",s+"amos",s+"áis",s+"an"]}
function er(s){return[s+"o",s+"es",s+"e",s+"emos",s+"éis",s+"en"]}
function ir(s){return[s+"o",s+"es",s+"e",s+"imos",s+"ís",s+"en"]}
function arInd(s){return[s+"é",s+"aste",s+"ó",s+"amos",s+"asteis",s+"aron"]}
function erInd(s){return[s+"í",s+"iste",s+"ió",s+"imos",s+"isteis",s+"ieron"]}
function arImp(s){return[s+"aba",s+"abas",s+"aba",s+"ábamos",s+"abais",s+"aban"]}
function erImp(s){return[s+"ía",s+"ías",s+"ía",s+"íamos",s+"íais",s+"ían"]}
function haber(pp){return["he "+pp,"has "+pp,"ha "+pp,"hemos "+pp,"habéis "+pp,"han "+pp]}
function futR(inf){return[inf+"é",inf+"ás",inf+"á",inf+"emos",inf+"éis",inf+"án"]}
function futI(s){return[s+"é",s+"ás",s+"á",s+"emos",s+"éis",s+"án"]}

reg("ser","to be",["soy","eres","es","somos","sois","son"],["fui","fuiste","fue","fuimos","fuisteis","fueron"],["era","eras","era","éramos","erais","eran"],haber("sido"),futR("ser"),["sé","no seas","sea","seamos","sed","sean"]);
reg("estar","to be (state/location)",["estoy","estás","está","estamos","estáis","están"],["estuve","estuviste","estuvo","estuvimos","estuvisteis","estuvieron"],arImp("est"),haber("estado"),futR("estar"),["está","no estés","esté","estemos","estad","estén"]);
reg("haber","to have (auxiliary)",["he","has","ha","hemos","habéis","han"],["hube","hubiste","hubo","hubimos","hubisteis","hubieron"],erImp("hab"),haber("habido"),futI("habr"),["habe","no hayas","haya","hayamos","habed","hayan"]);
reg("tener","to have",["tengo","tienes","tiene","tenemos","tenéis","tienen"],["tuve","tuviste","tuvo","tuvimos","tuvisteis","tuvieron"],erImp("ten"),haber("tenido"),futI("tendr"),["ten","no tengas","tenga","tengamos","tened","tengan"]);
reg("querer","to want/love",["quiero","quieres","quiere","queremos","queréis","quieren"],["quise","quisiste","quiso","quisimos","quisisteis","quisieron"],erImp("quer"),haber("querido"),futI("querr"),["quiere","no quieras","quiera","queramos","quered","quieran"]);
reg("hacer","to do/make",["hago","haces","hace","hacemos","hacéis","hacen"],["hice","hiciste","hizo","hicimos","hicisteis","hicieron"],erImp("hac"),haber("hecho"),futI("har"),["haz","no hagas","haga","hagamos","haced","hagan"]);
reg("decir","to say/tell",["digo","dices","dice","decimos","decís","dicen"],["dije","dijiste","dijo","dijimos","dijisteis","dijeron"],erImp("dec"),haber("dicho"),futI("dir"),["di","no digas","diga","digamos","decid","digan"]);
reg("poder","can/to be able",["puedo","puedes","puede","podemos","podéis","pueden"],["pude","pudiste","pudo","pudimos","pudisteis","pudieron"],erImp("pod"),haber("podido"),futI("podr"),["puede","no puedas","pueda","podamos","poded","puedan"]);
reg("ir","to go",["voy","vas","va","vamos","vais","van"],["fui","fuiste","fue","fuimos","fuisteis","fueron"],["iba","ibas","iba","íbamos","ibais","iban"],haber("ido"),futR("ir"),["ve","no vayas","vaya","vayamos","id","vayan"]);
reg("saber","to know",["sé","sabes","sabe","sabemos","sabéis","saben"],["supe","supiste","supo","supimos","supisteis","supieron"],erImp("sab"),haber("sabido"),futI("sabr"),["sabe","no sepas","sepa","sepamos","sabed","sepan"]);
reg("ver","to see",["veo","ves","ve","vemos","veis","ven"],["vi","viste","vio","vimos","visteis","vieron"],["veía","veías","veía","veíamos","veíais","veían"],haber("visto"),futR("ver"),["ve","no veas","vea","veamos","ved","vean"]);
reg("dar","to give",["doy","das","da","damos","dais","dan"],["di","diste","dio","dimos","disteis","dieron"],arImp("d"),haber("dado"),futR("dar"),["da","no des","dé","demos","dad","den"]);
reg("poner","to put",["pongo","pones","pone","ponemos","ponéis","ponen"],["puse","pusiste","puso","pusimos","pusisteis","pusieron"],erImp("pon"),haber("puesto"),futI("pondr"),["pon","no pongas","ponga","pongamos","poned","pongan"]);
reg("venir","to come",["vengo","vienes","viene","venemos","venéis","vienen"],["vine","viniste","vino","vinimos","vinisteis","vinieron"],erImp("ven"),haber("venido"),futI("vendr"),["ven","no vengas","venga","vengamos","venid","vengan"]);
reg("salir","to go out",["salgo","sales","sale","salimos","salís","salen"],erInd("sal"),erImp("sal"),haber("salido"),futI("saldr"),["sal","no salgas","salga","salgamos","salid","salgan"]);
reg("traer","to bring",["traigo","traes","trae","traemos","traéis","traen"],["traje","trajiste","trajo","trajimos","trajisteis","trajeron"],erImp("tra"),haber("traído"),futR("traer"),["trae","no traigas","traiga","traigamos","traed","traigan"]);
reg("conocer","to know/meet",["conozco","conoces","conoce","conocemos","conocéis","conocen"],erInd("conoc"),erImp("conoc"),haber("conocido"),futR("conocer"),["conoce","no conozcas","conozca","conozcamos","conoced","conozcan"]);
reg("seguir","to follow",["sigo","sigues","sigue","seguimos","seguís","siguen"],["seguí","seguiste","siguió","seguimos","seguisteis","siguieron"],erImp("segu"),haber("seguido"),futR("seguir"),["sigue","no sigas","siga","sigamos","seguid","sigan"]);
reg("encontrar","to find",["encuentro","encuentras","encuentra","encontramos","encontráis","encuentran"],arInd("encontr"),arImp("encontr"),haber("encontrado"),futR("encontrar"),["encuentra","no encuentres","encuentre","encontremos","encontrad","encuentren"]);
reg("volver","to return",["vuelvo","vuelves","vuelve","volvemos","volvéis","vuelven"],erInd("volv"),erImp("volv"),haber("vuelto"),futR("volver"),["vuelve","no vuelvas","vuelva","volvamos","volved","vuelvan"]);
reg("hablar","to speak",ar("habl"),arInd("habl"),arImp("habl"),haber("hablado"),futR("hablar"),["habla","no hables","hable","hablemos","hablad","hablen"]);
reg("llevar","to carry",ar("llev"),arInd("llev"),arImp("llev"),haber("llevado"),futR("llevar"),["lleva","no lleves","lleve","llevemos","llevad","lleven"]);
reg("comer","to eat",er("com"),erInd("com"),erImp("com"),haber("comido"),futR("comer"),["come","no comas","coma","comamos","comed","coman"]);
reg("vivir","to live",ir("viv"),erInd("viv"),erImp("viv"),haber("vivido"),futR("vivir"),["vive","no vivas","viva","vivamos","vivid","vivan"]);
reg("escribir","to write",ir("escrib"),erInd("escrib"),erImp("escrib"),haber("escrito"),futR("escribir"),["escribe","no escribas","escriba","escribamos","escribid","escriban"]);
reg("abrir","to open",ir("abr"),erInd("abr"),erImp("abr"),haber("abierto"),futR("abrir"),["abre","no abras","abra","abramos","abrid","abran"]);
reg("recibir","to receive",ir("recib"),erInd("recib"),erImp("recib"),haber("recibido"),futR("recibir"),["recibe","no recibas","reciba","recibamos","recibid","reciban"]);
reg("morir","to die",["muero","mueres","muere","morimos","morís","mueren"],["morí","moriste","murió","morimos","moristeis","murieron"],erImp("mor"),haber("muerto"),futR("morir"),["muere","no mueras","muera","muramos","morid","mueran"]);
reg("sentir","to feel",["siento","sientes","siente","sentimos","sentís","sienten"],["sentí","sentiste","sintió","sentimos","sentisteis","sintieron"],erImp("sent"),haber("sentido"),futR("sentir"),["siente","no sientas","sienta","sintamos","sentid","sientan"]);
reg("pedir","to ask for",["pido","pides","pide","pedimos","pedís","piden"],["pedí","pediste","pidió","pedimos","pedisteis","pidieron"],erImp("ped"),haber("pedido"),futR("pedir"),["pide","no pidas","pida","pidamos","pedid","pidan"]);
reg("dormir","to sleep",["duermo","duermes","duerme","dormimos","dormís","duermen"],["dormí","dormiste","durmió","dormimos","dormisteis","durmieron"],erImp("dorm"),haber("dormido"),futR("dormir"),["duerme","no duermas","duerma","durmamos","dormid","duerman"]);
reg("jugar","to play",["juego","juegas","juega","jugamos","jugáis","juegan"],["jugué","jugaste","jugó","jugamos","jugasteis","jugaron"],arImp("jug"),haber("jugado"),futR("jugar"),["juega","no juegues","juegue","juguemos","jugad","jueguen"]);
reg("empezar","to start",["empiezo","empiezas","empieza","empezamos","empezáis","empiezan"],["empecé","empezaste","empezó","empezamos","empezasteis","empezaron"],arImp("empez"),haber("empezado"),futR("empezar"),["empieza","no empieces","empiece","empecemos","empezad","empiecen"]);
reg("comenzar","to begin",["comienzo","comienzas","comienza","comenzamos","comenzáis","comienzan"],["comencé","comenzaste","comenzó","comenzamos","comenzasteis","comenzaron"],arImp("comenz"),haber("comenzado"),futR("comenzar"),["comienza","no comiences","comience","comencemos","comenzad","comiencen"]);
reg("entender","to understand",["entiendo","entiendes","entiende","entendemos","entendéis","entienden"],erInd("entend"),erImp("entend"),haber("entendido"),futR("entender"),["entiende","no entiendas","entienda","entendamos","entended","entiendan"]);
reg("comprender","to understand",er("comprend"),erInd("comprend"),erImp("comprend"),haber("comprendido"),futR("comprender"),["comprende","no comprendas","comprenda","comprendamos","comprended","comprendan"]);
reg("perder","to lose",["pierdo","pierdes","pierde","perdemos","perdéis","pierden"],erInd("perd"),erImp("perd"),haber("perdido"),futR("perder"),["pierde","no pierdas","pierda","perdamos","perded","pierdan"]);
reg("contar","to count/tell",["cuento","cuentas","cuenta","contamos","contáis","cuentan"],arInd("cont"),arImp("cont"),haber("contado"),futR("contar"),["cuenta","no cuentes","cuente","contemos","contad","cuenten"]);
reg("recordar","to remember",["recuerdo","recuerdas","recuerda","recordamos","recordáis","recuerdan"],arInd("record"),arImp("record"),haber("recordado"),futR("recordar"),["recuerda","no recuerdes","recuerde","recordemos","recordad","recuerden"]);
reg("ofrecer","to offer",["ofrezco","ofreces","ofrece","ofrecemos","ofrecéis","ofrecen"],erInd("ofrec"),erImp("ofrec"),haber("ofrecido"),futR("ofrecer"),["ofrece","no ofrezcas","ofrezca","ofrezcamos","ofreced","ofrezcan"]);
reg("aparecer","to appear",["aparezco","apareces","aparece","aparecemos","aparecéis","aparecen"],erInd("aparec"),erImp("aparec"),haber("aparecido"),futR("aparecer"),["aparece","no aparezcas","aparezca","aparezcamos","apareced","aparezcan"]);
reg("parecer","to seem",["parezco","pareces","parece","parecemos","parecéis","parecen"],erInd("parec"),erImp("parec"),haber("parecido"),futR("parecer"),["parece","no parezcas","parezca","parezcamos","pareced","parezcan"]);
reg("reconocer","to recognize",["reconozco","reconoces","reconoce","reconocemos","reconocéis","reconocen"],erInd("reconoc"),erImp("reconoc"),haber("reconocido"),futR("reconocer"),["reconoce","no reconozcas","reconozca","reconozcamos","reconoced","reconozcan"]);
reg("producir","to produce",["produzco","produces","produce","producimos","producís","producen"],["produje","produjiste","produjo","produjimos","produjisteis","produjeron"],erImp("produc"),haber("producido"),futR("producir"),["produce","no produzcas","produzca","produzcamos","producid","produzcan"]);
reg("convertir","to convert",["convierto","conviertes","convierte","convertimos","convertís","convierten"],["convertí","convertiste","convirtió","convertimos","convertisteis","convirtieron"],erImp("convert"),haber("convertido"),futR("convertir"),["convierte","no conviertas","convierta","convirtamos","convertid","conviertan"]);
reg("suponer","to suppose",["supongo","supones","supone","suponemos","suponéis","suponen"],["supuse","supusiste","supuso","supusimos","supusisteis","supusieron"],erImp("supon"),haber("supuesto"),futI("supondr"),["supón","no supongas","suponga","supongamos","suponed","supongan"]);
reg("mantener","to maintain",["mantengo","mantienes","mantiene","mantenemos","mantenéis","mantienen"],["mantuve","mantuviste","mantuvo","mantuvimos","mantuvisteis","mantuvieron"],erImp("manten"),haber("mantenido"),futI("mantendr"),["mantén","no mantengas","mantenga","mantengamos","mantened","mantengan"]);
reg("conseguir","to get/achieve",["consigo","consigues","consigue","conseguimos","conseguís","consiguen"],["conseguí","conseguiste","consiguió","conseguimos","conseguisteis","consiguieron"],erImp("consegu"),haber("conseguido"),futR("conseguir"),["consigue","no consigas","consiga","consigamos","conseguid","consigan"]);
reg("dirigir","to direct",["dirijo","diriges","dirige","dirigimos","dirigís","dirigen"],erInd("dirig"),erImp("dirig"),haber("dirigido"),futR("dirigir"),["dirige","no dirijas","dirija","dirijamos","dirigid","dirijan"]);
reg("caer","to fall",["caigo","caes","cae","caemos","caéis","caen"],["caí","caíste","cayó","caímos","caísteis","cayeron"],erImp("ca"),haber("caído"),futR("caer"),["cae","no caigas","caiga","caigamos","caed","caigan"]);
reg("oír","to hear",["oigo","oyes","oye","oímos","oís","oyen"],["oí","oíste","oyó","oímos","oísteis","oyeron"],erImp("o"),haber("oído"),futR("oír"),["oye","no oigas","oiga","oigamos","oíd","oigan"]);
reg("leer","to read",er("le"),["leí","leíste","leyó","leímos","leísteis","leyeron"],erImp("le"),haber("leído"),futR("leer"),["lee","no leas","lea","leamos","leed","lean"]);
reg("creer","to believe",er("cre"),["creí","creíste","creyó","creímos","creísteis","creyeron"],erImp("cre"),haber("creído"),futR("creer"),["cree","no creas","crea","creamos","creed","crean"]);
reg("llegar","to arrive",ar("lleg"),["llegué","llegaste","llegó","llegamos","llegasteis","llegaron"],arImp("lleg"),haber("llegado"),futR("llegar"),["llega","no llegues","llegue","lleguemos","llegad","lleguen"]);
reg("buscar","to look for",ar("busc"),["busqué","buscaste","buscó","buscamos","buscasteis","buscaron"],arImp("busc"),haber("buscado"),futR("buscar"),["busca","no busques","busque","busquemos","buscad","busquen"]);
reg("sacar","to take out",ar("sac"),["saqué","sacaste","sacó","sacamos","sacasteis","sacaron"],arImp("sac"),haber("sacado"),futR("sacar"),["saca","no saques","saque","saquemos","sacad","saquen"]);
reg("pagar","to pay",ar("pag"),["pagué","pagaste","pagó","pagamos","pagasteis","pagaron"],arImp("pag"),haber("pagado"),futR("pagar"),["paga","no pagues","pague","paguemos","pagad","paguen"]);
reg("tocar","to touch/play",ar("toc"),["toqué","tocaste","tocó","tocamos","tocasteis","tocaron"],arImp("toc"),haber("tocado"),futR("tocar"),["toca","no toques","toque","toquemos","tocad","toquen"]);
reg("explicar","to explain",ar("explic"),["expliqué","explicaste","explicó","explicamos","explicasteis","explicaron"],arImp("explic"),haber("explicado"),futR("explicar"),["explica","no expliques","explique","expliquemos","explicad","expliquen"]);
reg("alcanzar","to reach",ar("alcanz"),["alcancé","alcanzaste","alcanzó","alcanzamos","alcanzasteis","alcanzaron"],arImp("alcanz"),haber("alcanzado"),futR("alcanzar"),["alcanza","no alcances","alcance","alcancemos","alcanzad","alcancen"]);
reg("utilizar","to use",ar("utiliz"),["utilicé","utilizaste","utilizó","utilizamos","utilizasteis","utilizaron"],arImp("utiliz"),haber("utilizado"),futR("utilizar"),["utiliza","no utilices","utilice","utilicemos","utilizad","utilicen"]);
reg("realizar","to achieve/carry out",ar("realiz"),["realicé","realizaste","realizó","realizamos","realizasteis","realizaron"],arImp("realiz"),haber("realizado"),futR("realizar"),["realiza","no realices","realice","realicemos","realizad","realicen"]);
reg("resultar","to turn out",ar("result"),arInd("result"),arImp("result"),haber("resultado"),futR("resultar"),["resulta","no resultes","resulte","resultemos","resultad","resulten"]);
reg("ocurrir","to occur",ir("ocurr"),erInd("ocurr"),erImp("ocurr"),haber("ocurrido"),futR("ocurrir"),["ocurre","no ocurras","ocurra","ocurramos","ocurrid","ocurran"]);
reg("existir","to exist",ir("exist"),erInd("exist"),erImp("exist"),haber("existido"),futR("existir"),["existe","no existas","exista","existamos","existid","existan"]);
reg("partir","to leave/split",ir("part"),erInd("part"),erImp("part"),haber("partido"),futR("partir"),["parte","no partas","parta","partamos","partid","partan"]);
reg("permitir","to allow",ir("permit"),erInd("permit"),erImp("permit"),haber("permitido"),futR("permitir"),["permite","no permitas","permita","permitamos","permitid","permitan"]);
reg("cumplir","to achieve/fulfill",ir("cumpl"),erInd("cumpl"),erImp("cumpl"),haber("cumplido"),futR("cumplir"),["cumple","no cumplas","cumpla","cumplamos","cumplid","cumplan"]);
reg("descubrir","to discover",ir("descubr"),erInd("descubr"),erImp("descubr"),haber("descubierto"),futR("descubrir"),["descubre","no descubras","descubra","descubramos","descubrid","descubran"]);
reg("servir","to serve",["sirvo","sirves","sirve","servimos","servís","sirven"],["serví","serviste","sirvió","servimos","servisteis","sirvieron"],erImp("serv"),haber("servido"),futR("servir"),["sirve","no sirvas","sirva","sirvamos","servid","sirvan"]);
reg("nacer","to be born",["nazco","naces","nace","nacemos","nacéis","nacen"],erInd("nac"),erImp("nac"),haber("nacido"),futR("nacer"),["nace","no nazcas","nazca","nazcamos","naced","nazcan"]);
reg("ayudar","to help",ar("ayud"),arInd("ayud"),arImp("ayud"),haber("ayudado"),futR("ayudar"),["ayuda","no ayudes","ayude","ayudemos","ayudad","ayuden"]);
reg("llamar","to call",ar("llam"),arInd("llam"),arImp("llam"),haber("llamado"),futR("llamar"),["llama","no llames","llame","llamemos","llamad","llamen"]);
reg("trabajar","to work",ar("trabaj"),arInd("trabaj"),arImp("trabaj"),haber("trabajado"),futR("trabajar"),["trabaja","no trabajes","trabaje","trabajemos","trabajad","trabajen"]);
reg("pasar","to pass/happen",ar("pas"),arInd("pas"),arImp("pas"),haber("pasado"),futR("pasar"),["pasa","no pases","pase","pasemos","pasad","pasen"]);
reg("dejar","to leave/allow",ar("dej"),arInd("dej"),arImp("dej"),haber("dejado"),futR("dejar"),["deja","no dejes","deje","dejemos","dejad","dejen"]);
reg("escuchar","to listen",ar("escuch"),arInd("escuch"),arImp("escuch"),haber("escuchado"),futR("escuchar"),["escucha","no escuches","escuche","escuchemos","escuchad","escuchen"]);
reg("esperar","to wait/hope",ar("esper"),arInd("esper"),arImp("esper"),haber("esperado"),futR("esperar"),["espera","no esperes","espere","esperemos","esperad","esperen"]);
reg("mirar","to watch/look",ar("mir"),arInd("mir"),arImp("mir"),haber("mirado"),futR("mirar"),["mira","no mires","mire","miremos","mirad","miren"]);
reg("tomar","to take",ar("tom"),arInd("tom"),arImp("tom"),haber("tomado"),futR("tomar"),["toma","no tomes","tome","tomemos","tomad","tomen"]);
reg("cambiar","to change",ar("cambi"),arInd("cambi"),arImp("cambi"),haber("cambiado"),futR("cambiar"),["cambia","no cambies","cambie","cambiemos","cambiad","cambien"]);
reg("intentar","to try",ar("intent"),arInd("intent"),arImp("intent"),haber("intentado"),futR("intentar"),["intenta","no intentes","intente","intentemos","intentad","intenten"]);
reg("entrar","to enter",ar("entr"),arInd("entr"),arImp("entr"),haber("entrado"),futR("entrar"),["entra","no entres","entre","entremos","entrad","entren"]);
reg("ganar","to earn/win",ar("gan"),arInd("gan"),arImp("gan"),haber("ganado"),futR("ganar"),["gana","no ganes","gane","ganemos","ganad","ganen"]);
reg("gustar","to like",ar("gust"),arInd("gust"),arImp("gust"),haber("gustado"),futR("gustar"),["gusta","no gustes","guste","gustemos","gustad","gusten"]);
reg("terminar","to finish",ar("termin"),arInd("termin"),arImp("termin"),haber("terminado"),futR("terminar"),["termina","no termines","termine","terminemos","terminad","terminen"]);
reg("acabar","to finish/end",ar("acab"),arInd("acab"),arImp("acab"),haber("acabado"),futR("acabar"),["acaba","no acabes","acabe","acabemos","acabad","acaben"]);
reg("tratar","to treat",ar("trat"),arInd("trat"),arImp("trat"),haber("tratado"),futR("tratar"),["trata","no trates","trate","tratemos","tratad","traten"]);
reg("necesitar","to need",ar("necesit"),arInd("necesit"),arImp("necesit"),haber("necesitado"),futR("necesitar"),["necesita","no necesites","necesite","necesitemos","necesitad","necesiten"]);
reg("aceptar","to accept",ar("acept"),arInd("acept"),arImp("acept"),haber("aceptado"),futR("aceptar"),["acepta","no aceptes","acepte","aceptemos","aceptad","acepten"]);
reg("quedar","to stay/remain",ar("qued"),arInd("qued"),arImp("qued"),haber("quedado"),futR("quedar"),["queda","no quedes","quede","quedemos","quedad","queden"]);
reg("parar","to stop",ar("par"),arInd("par"),arImp("par"),haber("parado"),futR("parar"),["para","no pares","pare","paremos","parad","paren"]);
reg("levantar","to raise/get up",ar("levant"),arInd("levant"),arImp("levant"),haber("levantado"),futR("levantar"),["levanta","no levantes","levante","levantemos","levantad","levanten"]);
reg("formar","to form",ar("form"),arInd("form"),arImp("form"),haber("formado"),futR("formar"),["forma","no formes","forme","formemos","formad","formen"]);
reg("crear","to create",ar("cre"),arInd("cre"),arImp("cre"),haber("creado"),futR("crear"),["crea","no crees","cree","creemos","cread","creen"]);
reg("correr","to run",er("corr"),erInd("corr"),erImp("corr"),haber("corrido"),futR("correr"),["corre","no corras","corra","corramos","corred","corran"]);
reg("deber","to owe/must",er("deb"),erInd("deb"),erImp("deb"),haber("debido"),futR("deber"),["debe","no debas","deba","debamos","debed","deban"]);
reg("estudiar","to study",ar("estudi"),arInd("estudi"),arImp("estudi"),haber("estudiado"),futR("estudiar"),["estudia","no estudies","estudie","estudiemos","estudiad","estudien"]);
reg("presentar","to present",ar("present"),arInd("present"),arImp("present"),haber("presentado"),futR("presentar"),["presenta","no presentes","presente","presentemos","presentad","presenten"]);
reg("preguntar","to ask",ar("pregunt"),arInd("pregunt"),arImp("pregunt"),haber("preguntado"),futR("preguntar"),["pregunta","no preguntes","pregunte","preguntemos","preguntad","pregunten"]);
reg("considerar","to consider",ar("consider"),arInd("consider"),arImp("consider"),haber("considerado"),futR("considerar"),["considera","no consideres","considere","consideremos","considerad","consideren"]);
reg("lograr","to achieve",ar("logr"),arInd("logr"),arImp("logr"),haber("logrado"),futR("lograr"),["logra","no logres","logre","logremos","lograd","logren"]);

// --- gustar-like verbs (verbos como gustar) ---
reg("encantar","to love/delight",ar("encant"),arInd("encant"),arImp("encant"),haber("encantado"),futR("encantar"),["encanta","no encantes","encante","encantemos","encantad","encanten"]);
reg("importar","to matter",ar("import"),arInd("import"),arImp("import"),haber("importado"),futR("importar"),["importa","no importes","importe","importemos","importad","importen"]);
reg("interesar","to interest",ar("interes"),arInd("interes"),arImp("interes"),haber("interesado"),futR("interesar"),["interesa","no intereses","interese","interesemos","interesad","interesen"]);
reg("molestar","to bother",ar("molest"),arInd("molest"),arImp("molest"),haber("molestado"),futR("molestar"),["molesta","no molestes","moleste","molestemos","molestad","molesten"]);

// --- reflexive verbs (verbos reflexivos) ---
const RP=["me ","te ","se ","nos ","os ","se "];
function refl(a){return a.map((f,i)=>RP[i]+f);}
reg("levantarse","to get up",refl(ar("levant")),refl(arInd("levant")),refl(arImp("levant")),refl(haber("levantado")),refl(futR("levantar")),["levántate","no te levantes","levántese","levantémonos","levantaos","levántense"]);
reg("llamarse","to be called",refl(ar("llam")),refl(arInd("llam")),refl(arImp("llam")),refl(haber("llamado")),refl(futR("llamar")),["llámate","no te llames","llámese","llamémonos","llamaos","llámense"]);
reg("ducharse","to shower",refl(ar("duch")),refl(arInd("duch")),refl(arImp("duch")),refl(haber("duchado")),refl(futR("duchar")),["dúchate","no te duches","dúchese","duchémonos","duchaos","dúchense"]);
reg("despertarse","to wake up",refl(["despierto","despiertas","despierta","despertamos","despertáis","despiertan"]),refl(arInd("despert")),refl(arImp("despert")),refl(haber("despertado")),refl(futR("despertar")),["despiértate","no te despiertes","despiértese","despertémonos","despertaos","despiértense"]);
reg("acostarse","to go to bed",refl(["acuesto","acuestas","acuesta","acostamos","acostáis","acuestan"]),refl(arInd("acost")),refl(arImp("acost")),refl(haber("acostado")),refl(futR("acostar")),["acuéstate","no te acuestes","acuéstese","acostémonos","acostaos","acuéstense"]);
reg("sentirse","to feel",refl(["siento","sientes","siente","sentimos","sentís","sienten"]),refl(["sentí","sentiste","sintió","sentimos","sentisteis","sintieron"]),refl(erImp("sent")),refl(haber("sentido")),refl(futR("sentir")),["siéntete","no te sientas","siéntase","sintámonos","sentíos","siéntanse"]);
// everyday reflexives (glosses per SpanishDict list 122292 "verbos reflexivos")
reg("bañarse","to bathe",refl(ar("bañ")),refl(arInd("bañ")),refl(arImp("bañ")),refl(haber("bañado")),refl(futR("bañar")),["báñate","no te bañes","báñese","bañémonos","bañaos","báñense"]);
reg("vestirse","to get dressed",refl(["visto","vistes","viste","vestimos","vestís","visten"]),refl(["vestí","vestiste","vistió","vestimos","vestisteis","vistieron"]),refl(erImp("vest")),refl(haber("vestido")),refl(futR("vestir")),["vístete","no te vistas","vístase","vistámonos","vestíos","vístanse"]);
reg("sentarse","to sit",refl(["siento","sientas","sienta","sentamos","sentáis","sientan"]),refl(arInd("sent")),refl(arImp("sent")),refl(haber("sentado")),refl(futR("sentar")),["siéntate","no te sientes","siéntese","sentémonos","sentaos","siéntense"]);
reg("ponerse","to put on",refl(["pongo","pones","pone","ponemos","ponéis","ponen"]),refl(["puse","pusiste","puso","pusimos","pusisteis","pusieron"]),refl(erImp("pon")),refl(haber("puesto")),refl(futI("pondr")),["ponte","no te pongas","póngase","pongámonos","poneos","pónganse"]);
reg("quitarse","to take off",refl(ar("quit")),refl(arInd("quit")),refl(arImp("quit")),refl(haber("quitado")),refl(futR("quitar")),["quítate","no te quites","quítese","quitémonos","quitaos","quítense"]);
reg("peinarse","to comb one's hair",refl(ar("pein")),refl(arInd("pein")),refl(arImp("pein")),refl(haber("peinado")),refl(futR("peinar")),["péinate","no te peines","péinese","peinémonos","peinaos","péinense"]);
reg("afeitarse","to shave",refl(ar("afeit")),refl(arInd("afeit")),refl(arImp("afeit")),refl(haber("afeitado")),refl(futR("afeitar")),["aféitate","no te afeites","aféitese","afeitémonos","afeitaos","aféitense"]);
reg("cepillarse","to brush",refl(ar("cepill")),refl(arInd("cepill")),refl(arImp("cepill")),refl(haber("cepillado")),refl(futR("cepillar")),["cepíllate","no te cepilles","cepíllese","cepillémonos","cepillaos","cepíllense"]);
reg("dormirse","to fall asleep",refl(["duermo","duermes","duerme","dormimos","dormís","duermen"]),refl(["dormí","dormiste","durmió","dormimos","dormisteis","durmieron"]),refl(erImp("dorm")),refl(haber("dormido")),refl(futR("dormir")),["duérmete","no te duermas","duérmase","durmámonos","dormíos","duérmanse"]);
reg("divertirse","to have fun",refl(["divierto","diviertes","divierte","divertimos","divertís","divierten"]),refl(["divertí","divertiste","divirtió","divertimos","divertisteis","divirtieron"]),refl(erImp("divert")),refl(haber("divertido")),refl(futR("divertir")),["diviértete","no te diviertas","diviértase","divirtámonos","divertíos","diviértanse"]);
reg("quedarse","to stay",refl(ar("qued")),refl(arInd("qued")),refl(arImp("qued")),refl(haber("quedado")),refl(futR("quedar")),["quédate","no te quedes","quédese","quedémonos","quedaos","quédense"]);
reg("irse","to go away",refl(["voy","vas","va","vamos","vais","van"]),refl(["fui","fuiste","fue","fuimos","fuisteis","fueron"]),refl(["iba","ibas","iba","íbamos","ibais","iban"]),refl(haber("ido")),refl(futR("ir")),["vete","no te vayas","váyase","vámonos","idos","váyanse"]);
reg("casarse","to get married",refl(ar("cas")),refl(arInd("cas")),refl(arImp("cas")),refl(haber("casado")),refl(futR("casar")),["cásate","no te cases","cásese","casémonos","casaos","cásense"]);
reg("enamorarse","to fall in love",refl(ar("enamor")),refl(arInd("enamor")),refl(arImp("enamor")),refl(haber("enamorado")),refl(futR("enamorar")),["enamórate","no te enamores","enamórese","enamorémonos","enamoraos","enamórense"]);
reg("olvidarse","to forget",refl(ar("olvid")),refl(arInd("olvid")),refl(arImp("olvid")),refl(haber("olvidado")),refl(futR("olvidar")),["olvídate","no te olvides","olvídese","olvidémonos","olvidaos","olvídense"]);
reg("acordarse","to remember",refl(["acuerdo","acuerdas","acuerda","acordamos","acordáis","acuerdan"]),refl(arInd("acord")),refl(arImp("acord")),refl(haber("acordado")),refl(futR("acordar")),["acuérdate","no te acuerdes","acuérdese","acordémonos","acordaos","acuérdense"]);
reg("quejarse","to complain",refl(ar("quej")),refl(arInd("quej")),refl(arImp("quej")),refl(haber("quejado")),refl(futR("quejar")),["quéjate","no te quejes","quéjese","quejémonos","quejaos","quéjense"]);
reg("aburrirse","to be bored",refl(ir("aburr")),refl(erInd("aburr")),refl(erImp("aburr")),refl(haber("aburrido")),refl(futR("aburrir")),["abúrrete","no te aburras","abúrrase","aburrámonos","aburríos","abúrranse"]);
reg("caerse","to fall",refl(["caigo","caes","cae","caemos","caéis","caen"]),refl(["caí","caíste","cayó","caímos","caísteis","cayeron"]),refl(erImp("ca")),refl(haber("caído")),refl(futR("caer")),["cáete","no te caigas","cáigase","caigámonos","caeos","cáiganse"]);
reg("perderse","to get lost",refl(["pierdo","pierdes","pierde","perdemos","perdéis","pierden"]),refl(erInd("perd")),refl(erImp("perd")),refl(haber("perdido")),refl(futR("perder")),["piérdete","no te pierdas","piérdase","perdámonos","perdeos","piérdanse"]);
reg("mudarse","to move (house)",refl(ar("mud")),refl(arInd("mud")),refl(arImp("mud")),refl(haber("mudado")),refl(futR("mudar")),["múdate","no te mudes","múdese","mudémonos","mudaos","múdense"]);

reg("cubrir","to cover",ir("cubr"),erInd("cubr"),erImp("cubr"),haber("cubierto"),futR("cubrir"),["cubre","no cubras","cubra","cubramos","cubrid","cubran"]);
reg("resolver","to solve",["resuelvo","resuelves","resuelve","resolvemos","resolvéis","resuelven"],erInd("resolv"),erImp("resolv"),haber("resuelto"),futR("resolver"),["resuelve","no resuelvas","resuelva","resolvamos","resolved","resuelvan"]);
reg("romper","to break",er("romp"),erInd("romp"),erImp("romp"),haber("roto"),futR("romper"),["rompe","no rompas","rompa","rompamos","romped","rompan"]);
reg("valer","to be worth",["valgo","vales","vale","valemos","valéis","valen"],erInd("val"),erImp("val"),haber("valido"),futI("valdr"),["vale","no valgas","valga","valgamos","valed","valgan"]);
reg("caber","to fit",["quepo","cabes","cabe","cabemos","cabéis","caben"],["cupe","cupiste","cupo","cupimos","cupisteis","cupieron"],erImp("cab"),haber("cabido"),futI("cabr"),["cabe","no quepas","quepa","quepamos","cabed","quepan"]);

// --- negative imperative (imperativo negativo), verified against SpanishDict conjugation tables ---
// Regular pattern: tú/vosotros negative differ in stem from affirmative; usted/nosotros/ustedes negative
// reuse the same subjunctive-derived stem as their affirmative counterpart (just add "no ").
const REFL_NEG = {
  levantarse: ["no te levantes","no se levante","no nos levantemos","no os levantéis","no se levanten"],
  llamarse: ["no te llames","no se llame","no nos llamemos","no os llaméis","no se llamen"],
  ducharse: ["no te duches","no se duche","no nos duchemos","no os duchéis","no se duchen"],
  despertarse: ["no te despiertes","no se despierte","no nos despertemos","no os despertéis","no se despierten"],
  acostarse: ["no te acuestes","no se acueste","no nos acostemos","no os acostéis","no se acuesten"],
  sentirse: ["no te sientas","no se sienta","no nos sintamos","no os sintáis","no se sientan"],
  bañarse: ["no te bañes","no se bañe","no nos bañemos","no os bañéis","no se bañen"],
  vestirse: ["no te vistas","no se vista","no nos vistamos","no os vistáis","no se vistan"],
  sentarse: ["no te sientes","no se siente","no nos sentemos","no os sentéis","no se sienten"],
  ponerse: ["no te pongas","no se ponga","no nos pongamos","no os pongáis","no se pongan"],
  quitarse: ["no te quites","no se quite","no nos quitemos","no os quitéis","no se quiten"],
  peinarse: ["no te peines","no se peine","no nos peinemos","no os peinéis","no se peinen"],
  afeitarse: ["no te afeites","no se afeite","no nos afeitemos","no os afeitéis","no se afeiten"],
  cepillarse: ["no te cepilles","no se cepille","no nos cepillemos","no os cepilléis","no se cepillen"],
  dormirse: ["no te duermas","no se duerma","no nos durmamos","no os durmáis","no se duerman"],
  divertirse: ["no te diviertas","no se divierta","no nos divirtamos","no os divirtáis","no se diviertan"],
  quedarse: ["no te quedes","no se quede","no nos quedemos","no os quedéis","no se queden"],
  irse: ["no te vayas","no se vaya","no nos vayamos","no os vayáis","no se vayan"],
  casarse: ["no te cases","no se case","no nos casemos","no os caséis","no se casen"],
  enamorarse: ["no te enamores","no se enamore","no nos enamoremos","no os enamoréis","no se enamoren"],
  olvidarse: ["no te olvides","no se olvide","no nos olvidemos","no os olvidéis","no se olviden"],
  acordarse: ["no te acuerdes","no se acuerde","no nos acordemos","no os acordéis","no se acuerden"],
  quejarse: ["no te quejes","no se queje","no nos quejemos","no os quejéis","no se quejen"],
  aburrirse: ["no te aburras","no se aburra","no nos aburramos","no os aburráis","no se aburran"],
  caerse: ["no te caigas","no se caiga","no nos caigamos","no os caigáis","no se caigan"],
  perderse: ["no te pierdas","no se pierda","no nos perdamos","no os perdáis","no se pierdan"],
  mudarse: ["no te mudes","no se mude","no nos mudemos","no os mudéis","no se muden"],
};
for (const v of Object.keys(V)) {
  if (REFL_NEG[v]) { V[v].imperativoneg = REFL_NEG[v]; continue; }
  const im = V[v].imperativo; // [tú+, tú−(no...), usted+, nosotros+, vosotros+, ustedes+]
  const tuNeg = im[1];
  const ustedNeg = "no " + im[2];
  const nosNeg = "no " + im[3];
  const vosBase = im[3].endsWith("emos") ? im[3].slice(0, -4) + "éis" : im[3].endsWith("amos") ? im[3].slice(0, -4) + "áis" : im[3].replace(/mos$/, "is");
  const vosNeg = "no " + vosBase;
  const ustedesNeg = "no " + im[5];
  V[v].imperativoneg = [tuNeg, ustedNeg, nosNeg, vosNeg, ustedesNeg];
}

// remove the redundant tú-negative slot from affirmative imperativo (it now lives in imperativoneg)
for (const v of Object.keys(V)) {
  const im = V[v].imperativo;
  V[v].imperativo = [im[0], im[2], im[3], im[4], im[5]];
}

// --- subjuntivo presente, condicional, subjuntivo imperfecto (derived) ---
// subjuntivo presente shares its stem with the negative imperative (yo = él/ella form);
// condicional = future stem + -ía endings; subjuntivo imperfecto = 3rd-pers-plural preterite − "ron".
const COND_END = ["ía", "ías", "ía", "íamos", "íais", "ían"];
const SUBJP_IRR = { dar: ["dé", "des", "dé", "demos", "deis", "den"] };
function accentLastVowel(b){
  const map = { a:"á", e:"é", i:"í", o:"ó", u:"ú" };
  for (let i = b.length - 1; i >= 0; i--) { const c = b[i]; if (map[c]) return b.slice(0, i) + map[c] + b.slice(i + 1); }
  return b;
}
for (const v of Object.keys(V)) {
  const reflex = v.endsWith("se");

  if (SUBJP_IRR[v]) V[v].subjpresente = SUBJP_IRR[v];
  else {
    const n = V[v].imperativoneg.map(f => f.replace(/^no\s+/, "")); // [tú, usted, nosotros, vosotros, ustedes]
    const yo = reflex ? n[1].replace(/^se\s/, "me ") : n[1];
    V[v].subjpresente = [yo, n[0], n[1], n[2], n[3], n[4]];
  }

  const fut = reflex ? V[v].futuro[0].replace(/^me\s/, "") : V[v].futuro[0];
  const cstem = fut.slice(0, -1);
  V[v].condicional = COND_END.map((e, i) => (reflex ? RP[i] : "") + cstem + e);

  const pl3 = reflex ? V[v].indefinido[5].replace(/^se\s/, "") : V[v].indefinido[5];
  const b = pl3.replace(/ron$/, ""), ba = accentLastVowel(b);
  V[v].subjimperfecto = [b+"ra", b+"ras", b+"ra", ba+"ramos", b+"rais", b+"ran"].map((f, i) => (reflex ? RP[i] : "") + f);
}

// --- participio & gerundio (non-personal forms) ---
const GER_IRR = { vestirse:"vistiendo", divertirse:"divirtiendo", ir:"yendo", poder:"pudiendo", decir:"diciendo", venir:"viniendo", traer:"trayendo", "oír":"oyendo", leer:"leyendo", creer:"creyendo", seguir:"siguiendo", conseguir:"consiguiendo", servir:"sirviendo", pedir:"pidiendo", dormir:"durmiendo", morir:"muriendo", sentir:"sintiendo", sentirse:"sintiendo", convertir:"convirtiendo", caer:"cayendo" };
function gerundioOf(inf){
  let base=inf, reflex=false;
  if(base.endsWith("se")){ reflex=true; base=base.slice(0,-2); }
  let g = GER_IRR[inf] || GER_IRR[base];
  if(!g){
    const end=base.slice(-2), stem=base.slice(0,-2);
    if(end==="ar") g=stem+"ando";
    else g = /[aeiouáéíóú]$/.test(stem) ? stem+"yendo" : stem+"iendo";
  }
  if(reflex){
    if(g.endsWith("ando")) g=g.slice(0,-4)+"ándose";
    else if(g.endsWith("iendo")) g=g.slice(0,-5)+"iéndose";
    else if(g.endsWith("yendo")) g=g.slice(0,-5)+"yéndose";
  }
  return g;
}
function participioOf(v){
  const f=V[v].perfecto[0];
  return f.startsWith("me he ")?f.slice(6):f.slice(3);
}
for(const v of Object.keys(V)){
  V[v].participio=[participioOf(v)];
  V[v].gerundio=[gerundioOf(v)];
}

export const VERBS = V;
export const VERB_LIST = Object.keys(V);
export const NONPERSONAL = ["participio","gerundio"];

// --- visual endings maps (Mapas de conjugación tab) ---
export const CONJ_MAPS = [
  { key:"presente", label:"Presente", desc:"present", formation:"raíz + terminación",
    cols:["-ar","-er","-ir"], persons:["yo","tú","él/ella","nosotros","vosotros","ellos"],
    cells:[["-o","-o","-o"],["-as","-es","-es"],["-a","-e","-e"],["-amos","-emos","-imos"],["-áis","-éis","-ís"],["-an","-en","-en"]],
    example:"hablo · comes · vive",
    exampleEn:"I speak · you eat · he lives",
    irregulars:["ser","estar","ir","haber","tener","hacer","decir","poder","querer","venir","poner","saber","dar","ver","salir","traer","conocer","seguir","jugar","oír"] },
  { key:"indefinido", label:"Indefinido", desc:"preterite", formation:"raíz + terminación",
    cols:["-ar","-er / -ir"], persons:["yo","tú","él/ella","nosotros","vosotros","ellos"],
    cells:[["-é","-í"],["-aste","-iste"],["-ó","-ió"],["-amos","-imos"],["-asteis","-isteis"],["-aron","-ieron"]],
    example:"hablé · comiste · vivió",
    exampleEn:"I spoke · you ate · he lived",
    irregulars:["ser","ir","estar","tener","hacer","decir","poder","poner","querer","saber","venir","dar","ver","traer","haber","producir","dormir","pedir","sentir","leer"] },
  { key:"imperfecto", label:"Imperfecto", desc:"imperfect", formation:"raíz + terminación",
    cols:["-ar","-er / -ir"], persons:["yo","tú","él/ella","nosotros","vosotros","ellos"],
    cells:[["-aba","-ía"],["-abas","-ías"],["-aba","-ía"],["-ábamos","-íamos"],["-abais","-íais"],["-aban","-ían"]],
    example:"hablaba · comías · vivía",
    exampleEn:"I used to speak · you were eating · he lived (habitually)",
    irregulars:["ser","ir","ver"] },
  { key:"perfecto", label:"Perfecto", desc:"present perfect", formation:"haber + participio (-ado / -ido)",
    cols:["-ar","-er / -ir"], persons:["yo","tú","él/ella","nosotros","vosotros","ellos"],
    cells:[["he -ado","he -ido"],["has -ado","has -ido"],["ha -ado","ha -ido"],["hemos -ado","hemos -ido"],["habéis -ado","habéis -ido"],["han -ado","han -ido"]],
    example:"he hablado · has comido",
    exampleEn:"I have spoken · you have eaten",
    irregulars:["abrir","cubrir","decir","descubrir","escribir","hacer","morir","poner","resolver","romper","ver","volver"] },
  { key:"futuro", label:"Futuro", desc:"future", formation:"infinitivo completo + terminación",
    cols:["-ar / -er / -ir"], persons:["yo","tú","él/ella","nosotros","vosotros","ellos"],
    cells:[["-é"],["-ás"],["-á"],["-emos"],["-éis"],["-án"]],
    example:"hablaré · comerás · vivirá",
    exampleEn:"I will speak · you will eat · he will live",
    irregulars:["tener","poder","poner","salir","saber","haber","hacer","decir","querer","venir","valer","caber"] },
  { key:"imperativo", label:"Imperativo", desc:"imperative (+ / −)", formation:"afirmativo irregular en tú; el resto usa el subjuntivo",
    cols:["-ar (+)","-ar (−)","-er / -ir (+)","-er / -ir (−)"], persons:["tú","usted","nosotros","vosotros","ustedes"],
    cells:[["-a","no -es","-e","no -as"],["-e","no -e","-a","no -a"],["-emos","no -emos","-amos","no -amos"],["-ad","no -éis","-ed / -id","no -áis"],["-en","no -en","-an","no -an"]],
    example:"habla · no hables · come · no comas",
    exampleEn:"speak! · don’t speak · eat! · don’t eat",
    irregulars:["ser","ir","tener","hacer","decir","poner","salir","venir","saber","dar","estar","ver"] },
  { key:"subjpresente", label:"Subjuntivo presente", desc:"present subjunctive", note:"muy importante",
    formation:"raíz del yo presente − o, luego terminaciones «al revés»",
    cols:["-ar","-er / -ir"], persons:["yo","tú","él/ella","nosotros","vosotros","ellos"],
    cells:[["-e","-a"],["-es","-as"],["-e","-a"],["-emos","-amos"],["-éis","-áis"],["-en","-an"]],
    example:"que hable · que comas · que viva",
    exampleEn:"(that) I speak · (that) you eat · (that) he live",
    irregulars:["ser","estar","ir","haber","saber","dar","ver","tener","hacer","decir","poder","querer","poner","venir","salir","traer","conocer","oír","seguir","pedir"] },
  { key:"condicional", label:"Condicional", desc:"conditional", note:"muy común en conversación",
    formation:"infinitivo completo + terminación (misma raíz que el futuro)",
    cols:["-ar / -er / -ir"], persons:["yo","tú","él/ella","nosotros","vosotros","ellos"],
    cells:[["-ía"],["-ías"],["-ía"],["-íamos"],["-íais"],["-ían"]],
    example:"hablaría · comerías · viviría",
    exampleEn:"I would speak · you would eat · he would live",
    irregulars:["tener","poder","poner","salir","saber","haber","hacer","decir","querer","venir","valer","caber"] },
  { key:"subjimperfecto", label:"Subjuntivo imperfecto", desc:"imperfect subjunctive", note:"nivel B2",
    formation:"3ª persona plural del indefinido − ron + terminación",
    cols:["-ar","-er / -ir"], persons:["yo","tú","él/ella","nosotros","vosotros","ellos"],
    cells:[["-ara","-iera"],["-aras","-ieras"],["-ara","-iera"],["-áramos","-iéramos"],["-arais","-ierais"],["-aran","-ieran"]],
    example:"si hablara · si comieras · si viviera",
    exampleEn:"if I spoke · if you ate · if he lived",
    irregulars:["ser","ir","estar","tener","hacer","decir","poder","poner","querer","saber","venir","dar","ver","traer","haber","producir","dormir","pedir","sentir","leer"] },
  { key:"could", tense:"condicional", verb:"poder", label:"Could", desc:"could", note:"condicional de poder", dot:"#7FA8C4",
    formation:"condicional de poder: podr- + -ía",
    cols:["poder"], persons:["yo","tú","él/ella","nosotros","vosotros","ellos"],
    cells:[["podría"],["podrías"],["podría"],["podríamos"],["podríais"],["podrían"]],
    example:"Podría ayudarte mañana.",
    exampleEn:"I could help you tomorrow.",
    irregulars:["tener","poder","poner","salir","saber","haber","hacer","decir","querer","venir","valer","caber"] },
  { key:"should", tense:"condicional", verb:"deber", label:"Should", desc:"should", note:"condicional de deber", dot:"#B07FC4",
    formation:"condicional de deber: deber- + -ía (raíz regular)",
    cols:["deber"], persons:["yo","tú","él/ella","nosotros","vosotros","ellos"],
    cells:[["debería"],["deberías"],["debería"],["deberíamos"],["deberíais"],["deberían"]],
    example:"Deberías descansar un poco.",
    exampleEn:"You should rest a bit.",
    irregulars:["tener","poder","poner","salir","saber","haber","hacer","decir","querer","venir","valer","caber"] }
];
export const NONPERSONAL_LABELS = { participio:"Participio", gerundio:"Gerundio" };

// --- verb-type categories ---
const _irr = new Set(["ser","estar","haber","tener","querer","hacer","decir","poder","ir","saber","ver","dar","poner","venir","salir","traer","conocer","seguir","encontrar","volver","morir","sentir","pedir","dormir","jugar","empezar","comenzar","entender","perder","contar","recordar","ofrecer","aparecer","parecer","reconocer","producir","convertir","suponer","mantener","conseguir","dirigir","caer","oír","servir","nacer","despertarse","acostarse","sentirse","vestirse","sentarse","ponerse","dormirse","divertirse","irse","acordarse","caerse","perderse"]);
const _refl = new Set(["levantarse","llamarse","ducharse","despertarse","acostarse","sentirse","bañarse","vestirse","sentarse","ponerse","quitarse","peinarse","afeitarse","cepillarse","dormirse","divertirse","quedarse","irse","casarse","enamorarse","olvidarse","acordarse","quejarse","aburrirse","caerse","perderse","mudarse"]);
const _gustar = new Set(["gustar","encantar","importar","interesar","molestar"]);
export const CAT_LABELS = { regular:"Regulares", irregular:"Irregulares", reflexive:"Reflexivos", gustar:"Como gustar" };
export const VERB_CATS = {};
for (const v of Object.keys(V)) {
  const tags = [_irr.has(v) ? "irregular" : "regular"];
  if (_refl.has(v)) tags.push("reflexive");
  if (_gustar.has(v)) tags.push("gustar");
  VERB_CATS[v] = tags;
}
