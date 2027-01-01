import { USER_DOMAIN } from './config.js';
import { currentSession, sendLink, signOut, loadAll, loadOne, save, remove, onAuth, authSettings, googleIn, passIn, passUp, setPass } from './store.js?v=4'; // Subir v al cambiar lo que exporta store.js: si no, un store.js viejo en caché deja la app en blanco.

const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const daysBetween=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
// Lee un número escrito con coma o con punto (82,5 u 82.5). Vacío o inválido da ''.
const num=v=>{const t=String(v??'').trim().replace(',','.');return t!==''&&isFinite(t)?+t:''};
const fmtD=s=>pd(s).toLocaleDateString('es-CO',{day:'numeric',month:'short'});
const U=(id,n)=>id.startsWith('my_')?'img/'+id+'_'+n+'.jpg':RAW+id+'/'+n+'.jpg';
const th0=k=>IMGS[k]?U(IMGS[k],0):'';
const thN=(k,n)=>U(IMGS[k],n);
const pair=k=>IMGS[k]?`<span class="pair"><img alt="Inicio" loading="lazy" src="${thN(k,0)}"><img alt="Final" loading="lazy" src="${thN(k,1)}"></span>`:(typeof SVGS!=='undefined'&&SVGS[k]?`<span class="pair svg">${SVGS[k].join('')}</span>`:'<span class="pair"><span class="ph"></span></span>');
const RAW='https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
const vid=n=>'https://www.youtube.com/results?search_query='+encodeURIComponent(n+' técnica correcta');
// Un video en español por ejercicio (ejercicio:código de YouTube). Título y disponibilidad comprobados el 2027-01-01. Sin código, se abre la búsqueda.
const VID=Object.fromEntries(`silla:5fcd0pPWLEQ goblet:5HHITKuLxUs sentbarra:9D7zI27gFHM split:WHlBuTr43U8 escalon:E88WpLYnnSk puente:IkMECJdX7wU rumano:9j_L1KgpK8Y muerto:1-UFXJeP564
pressmanc:uii5wbbN99w banca:fqsTgdTPRQU hombro:K3GucpAdOM8 remo1:fZYGcNtMWSc remo2:radVWm-e81I jalon:3kudM9qYrNI plancha:SnlSibowEBc lateral:kyOeSuh7LLo
deadbug:HN3wyEcYC2g birddog:2cxR0u2lOxU escapulas:Lor4Gia2CnE talones:iBLMXdrnQWU curl:FzjC1bFImDY flexinc:lg-1zrCac8c equilibrio:uGS7PzNij2c bulgara:IdilLr9nyuQ
hipthrust:2DVaazHpotc prensa:tVGdTAK8o4Y extcuad:rf5Nxw0vaOc aperturas:-iDIjE5iNyM remosent:duJvtG1qIko crunch:hl9Yu7UZqHU crunchpolea:ui3iEsYbXtI elevpiernas:F9wTR13Cd3M
crunchinv:n5zmEJmTixg curlsent:QRdqmRELriI curlinc:sL5K1UYE8I0 curlfem:6JQflLWhKfg abductor:UlBwFUhiIqA aductor:gm8oEdCQg4o pressinc:oTD5g77GgSA elevlat:V3LaKO8iZUE
pajaro:MkSXElWrtDU triceps:Fv7v6IAHc0I tricepsmanc:N8fGEASufrA martillo:mPvlpDWIoDA antebrazo:xLVDLnW-dQQ rotext:NVMGbS69CVo eliptica:Sbv44Rf-5U0 bancainc:RkveusFgV30
smithinc:oNsHOGSqzE0 apertinc:fHmiVMFfKkE cruceabajo:VhrLZ26mch8 aperpoleainc:r3KaivD918o pressneutro:WUwCQ40btMQ pressmaq:iBAUNsrwWdI pecdeck:NfQJyaxAJX8 cruce:NMqGDtskB-E
flexiones:2p-zLSXQZck flexdec:hOx7FQVhUWo bancadec:iEJYLSbkQxg pressdec:YP0SFraiBww fondospecho:fJ5QdPGMkiY dominadas:Eo0vln_clgo chinup:rfMaANCbzx8 jalonv:VUJYixXx5I8
pullover:giCP7zL5nOA remobarra:3adnRn0fXLY remot:QQWW1b0ilZc remopecho:kEyu3GkRavA remoinv:5QWq0VcLE2I encogbarra:QOgldkIp2Vw encogmanc:2oiKODXPKqM extlumbarmaq:RApRXjQR8KA
hiperext:YUYuRol9IO8 militar:OHxSwnkSxB8 militarsent:U-nNyFcMoLg arnold:6zUrUsCa3KQ pressmaqh:9Xm9LuT-DKY elevfront:kLbvYQ-l4BA elevlatpolea:OXLuvI4GF7E remoalto:7_ITT0M1ypY
pajaropolea1:LB861V_mcB4 pajaropolea:A7P8qoWAzvw pajaromaq:T41aqtopLEw facepull:BwFDZGcM0Hc curlbarra:z5RwgAMUEQo curlz:KoHAlbeXtuA curlpolea:qtc_d6lr_yo curlpred:1wBSN5xLzt0
curlpredmanc:HIqT3n7XgT8 curlpredmaq:8uPG5af7Y8g curlarana:uSC-FubSC7k curlconc:ogwifBtU7aM martillopolea:gL428OTY9Bo martilloinc:Pi-SqoK-eeM curlinv:G1sPWP1Pxe0 tricepsnuca:Z8Qmv4ByV14
rompecraneos:p542qaoroJY tricepsbarra:mcae9hNQn50 patada:BhXYRgN3kg8 fondostri:yZ1J6ocn1mY fondosbanco:V1K9BFx9OeM presscerrado:lTZkcejjFl0 flexcerradas:yzU8tE28ePE sentfront:yyIpwHq_eE8
hack:o-1-iESUb-I smithsent:R6t0XL6ffo4 extuna:iEccauq05Yc zancada:6SfmtrsF8wQ zancadaatras:IpSouV9cPxQ rdlbarra:RGSIzpBbrwI buenosdias:Yti49lp8isU sumo:fJNVzyGV_Yo
pantpie:RLX8HFAOIhg pantsent:w6CEjT5_OLA pantprensa:n4y5lpdoi68 aductorpolea:qlaBnGSSUpY zancadadeficit:cs0khVSACCI stepbarra:NlA1YieDAtQ puentebarra:mv4cRW8vF3c pullthrough:i04NloqHYBE
patadapolea:39zOeQRHhGk patadacuadr:dbqagbN6gNs elevlatpierna:lHXPm76u8jQ rueda:xIzWGVYFAH8 crunchdec:y55pWfFdgd4 elevpiernasbanco:bm3htOT4HY0 bicicleta:NgEvyVYCfmY giroruso:wuc66c3DOQo
lenador:BEgusW-p_vc pallof:W8Yf1uyUnoM escalador:XWlDAy4_Dvw remo1polea:sNXQOwL28uU remomaq:S9nhkP0A7Fg remoaltomaq:YaeWXDXVKGE jalonsup:Ytd0RkOhF2c jalon1:EnVBHTB4uRs
smithhombro:pq_MvGyvjaY pajaroacost:pgxSZCkaP7s curlfempie:Q4ddZ6-F-nE glutham:txO5zibJBuk rdl1:YXjc7TURwfE prensahoriz:bQIcBKwcnlM prensaestrecha:fmHMK1vQbQY puente1:gKuMm9LpA10
pantsent1:l5XRbpQwKF0`.split(/\s+/).map(x=>[x.slice(0,-12),x.slice(-11)]));
const vidEx=(k,n)=>VID[k]?'https://www.youtube.com/watch?v='+VID[k]:vid(n);

// Biblioteca. sh = carga el hombro (bloqueado para papá sin autorización). t = por tiempo (segundos).
const EX={
 silla:{n:'Sentarse y pararse de la silla',pat:'Sentadilla',eq:'Peso corporal',lo:8,hi:15,inc:0,next:'goblet',c:['Pies al ancho de cadera','Bajar lento hasta rozar la silla','Subir empujando el piso, sin impulsarse con las manos']},
 goblet:{n:'Sentadilla goblet',shl:1,pat:'Sentadilla',eq:'Mancuerna',lo:8,hi:12,inc:2,next:'sentbarra',sh:1,c:['Mancuerna pegada al pecho','Rodillas en la dirección de los pies','Espalda neutra, bajar hasta donde se mantenga la postura']},
 sentbarra:{n:'Sentadilla con barra',pat:'Sentadilla',eq:'Barra',lo:6,hi:10,inc:5,sh:1,img:'Barbell_Full_Squat',c:['Barra sobre la parte alta de la espalda','Respirar y apretar el abdomen antes de bajar','Con alguien que revise la técnica al empezar']},
 split:{n:'Sentadilla dividida (split squat)',pat:'Pierna a una pierna',eq:'Peso corporal o mancuerna',lo:8,hi:12,inc:2,c:['Un pie adelante y otro atrás','Bajar vertical, rodilla trasera hacia el piso','Repeticiones por cada pierna']},
 escalon:{n:'Subir al escalón',pat:'Pierna a una pierna',eq:'Escalón y mancuernas',lo:8,hi:12,inc:2,img:'Barbell_Step_Ups',c:['Escalón a la altura de la rodilla o menos','Empujar con la pierna de arriba','Bajar controlado']},
 puente:{n:'Puente de glúteo',pat:'Bisagra de cadera',eq:'Peso corporal o mancuerna',lo:10,hi:15,inc:2,next:'rumano',img:'Barbell_Glute_Bridge',c:['Boca arriba, rodillas dobladas','Subir la cadera apretando glúteos','No arquear la zona lumbar']},
 rumano:{n:'Peso muerto rumano con mancuernas',shl:1,pat:'Bisagra de cadera',eq:'Mancuernas',lo:8,hi:12,inc:2,next:'muerto',sh:1,c:['Rodillas apenas dobladas','Llevar la cadera atrás con la espalda recta','Mancuernas cerca de las piernas']},
 muerto:{n:'Peso muerto con barra',pat:'Bisagra de cadera',eq:'Barra',lo:5,hi:8,inc:5,sh:1,img:'Barbell_Deadlift',c:['Barra sobre la mitad del pie','Espalda neutra antes de despegar','Empujar el piso y terminar de pie, sin echarse atrás']},
 pressmanc:{n:'Press de pecho con mancuernas',pat:'Empuje',eq:'Mancuernas y banco',lo:8,hi:12,inc:2,next:'banca',sh:1,c:['Escápulas juntas contra el banco','Codos a unos 45 grados del cuerpo','Bajar controlado']},
 banca:{n:'Press de banca con barra',pat:'Empuje',eq:'Barra',lo:6,hi:10,inc:2.5,sh:1,img:'Barbell_Bench_Press_-_Medium_Grip',c:['Pies firmes en el piso','Barra baja hacia la parte media del pecho','Con alguien que asista si la carga es alta']},
 hombro:{n:'Press de hombro con mancuernas',pat:'Empuje',eq:'Mancuernas',lo:8,hi:12,inc:1,sh:1,c:['Abdomen firme, sin arquear la espalda','Subir sin chocar las mancuernas','Bajar hasta la altura de las orejas']},
 remo1:{n:'Remo a una mano con mancuerna',pat:'Tracción',eq:'Mancuerna y banco',lo:8,hi:12,inc:2,c:['Mano y rodilla libres apoyadas en el banco','Llevar el codo hacia la cadera','Espalda plana; en papá, solo con el brazo autorizado']},
 remo2:{n:'Remo inclinado con dos mancuernas',shl:1,pat:'Tracción',eq:'Mancuernas',lo:8,hi:12,inc:2,sh:1,img:'Bent_Over_Two-Dumbbell_Row',c:['Inclinarse con la espalda recta','Codos hacia atrás pegados al cuerpo','Juntar escápulas arriba']},
 jalon:{n:'Jalón al pecho en polea',pat:'Tracción',eq:'Máquina de polea',lo:8,hi:12,inc:2.5,sh:1,c:['Pecho alto','Bajar la barra hacia la parte alta del pecho','Subir controlado']},
 plancha:{n:'Plancha',pat:'Core',eq:'Peso corporal',lo:20,hi:45,inc:5,t:1,sh:1,c:['Antebrazos bajo los hombros','Cuerpo en línea, glúteos firmes','Si cuesta, desde rodillas']},
 lateral:{n:'Plancha lateral',pat:'Core',eq:'Peso corporal',lo:15,hi:40,inc:5,t:1,sh:1,c:['Codo bajo el hombro','Cadera alta','Tiempo por cada lado']},
 deadbug:{n:'Dead bug (bicho muerto)',pat:'Core',eq:'Peso corporal',lo:6,hi:12,inc:0,c:['Boca arriba, zona lumbar pegada al piso','Estirar pierna contraria lento','Si el hombro molesta, dejar los brazos quietos']},
 birddog:{n:'Bird dog',shl:1,pat:'Core',eq:'Peso corporal',lo:6,hi:12,inc:0,sh:1,c:['En cuatro apoyos','Estirar brazo y pierna contrarios','Sin girar la cadera']},
 extension:{n:'Extensión de espalda boca abajo',pat:'Espalda y postura',eq:'Peso corporal',lo:8,hi:15,inc:0,c:['Boca abajo, brazos a los lados','Levantar el pecho un poco, mirando al piso','Sostener 2 segundos y bajar']},
 pared:{n:'Postura contra la pared',pat:'Espalda y postura',eq:'Pared',lo:20,hi:60,inc:10,t:1,c:['Talones, glúteos y espalda contra la pared','Mentón un poco atrás','Respirar normal']},
 escapulas:{n:'Retracción de escápulas',shl:1,pat:'Espalda y postura',eq:'Peso corporal o banda',lo:10,hi:15,inc:0,sh:1,c:['De pie, brazos a los lados','Juntar las escápulas hacia atrás y abajo','Sostener 2 segundos']},
 talones:{n:'Elevación de talones',pat:'Pantorrilla',eq:'Peso corporal o mancuernas',lo:10,hi:15,inc:2,c:['Apoyarse en una pared si hace falta','Subir alto y bajar lento']},
 curl:{n:'Curl de bíceps con mancuernas',shl:1,pat:'Brazo',eq:'Mancuernas',lo:8,hi:12,inc:1,sh:1,c:['Codos pegados al cuerpo','Sin balancear el tronco']},
 flexinc:{n:'Flexiones inclinadas',pat:'Empuje',eq:'Mesa o pared',lo:8,hi:15,inc:0,sh:1,c:['Manos en una mesa firme o en la pared','Cuerpo en línea','Más bajo el apoyo, más difícil']},
 equilibrio:{n:'Equilibrio en un pie',pat:'Equilibrio',eq:'Peso corporal',lo:15,hi:40,inc:5,t:1,c:['Cerca de una pared o silla para apoyarse','Mirada al frente','Tiempo por cada pie']},
 bulgara:{n:'Sentadilla búlgara',pat:'Pierna a una pierna',eq:'Banco y mancuernas',lo:8,hi:12,inc:2,c:['Pie de atrás sobre un banco','Bajar vertical, peso en la pierna de adelante','Repeticiones por cada pierna']},
 hipthrust:{n:'Hip thrust',pat:'Glúteo',eq:'Barra o máquina y banco',lo:8,hi:12,inc:5,c:['Espalda alta apoyada en el banco','Subir la cadera apretando glúteos','Mentón hacia el pecho, sin arquear la zona lumbar']},
 prensa:{n:'Prensa de piernas',pat:'Sentadilla',eq:'Máquina',lo:10,hi:15,inc:10,c:['Espalda baja pegada al respaldo','Bajar hasta donde la cadera no se despegue','No bloquear las rodillas arriba']},
 extcuad:{n:'Extensión de cuádriceps',pat:'Cuádriceps',eq:'Máquina',lo:10,hi:15,inc:5,c:['Rodilla alineada con el eje de la máquina','Subir y bajar controlado']},
 aperturas:{n:'Aperturas con mancuernas',pat:'Empuje',eq:'Mancuernas y banco',lo:10,hi:15,inc:1,sh:1,c:['Codos un poco doblados y fijos','Abrir hasta sentir el pecho estirado, sin dolor en el hombro','Cerrar como abrazando un árbol']},
 remosent:{n:'Remo sentado en polea',shl:1,pat:'Tracción',eq:'Máquina de polea',lo:8,hi:12,inc:2.5,sh:1,c:['Pecho alto, espalda recta','Llevar los codos atrás pegados al cuerpo','Volver estirando los brazos sin encorvarse']},
 crunch:{n:'Crunch abdominal',pat:'Core',eq:'Peso corporal',lo:12,hi:20,inc:0,c:['Boca arriba, rodillas dobladas','Subir los hombros del piso apretando el abdomen','Sin jalar el cuello con las manos']},
 crunchpolea:{n:'Crunch en polea',pat:'Core',eq:'Polea',lo:10,hi:15,inc:2.5,c:['De rodillas frente a la polea, cuerda junto a la cabeza','Doblar el tronco llevando los codos a las rodillas','La cadera queda quieta']},
 elevpiernas:{n:'Elevación de piernas colgado',pat:'Core',eq:'Barra fija',lo:8,hi:15,inc:0,sh:1,c:['Colgado de la barra, sin balancearse','Subir las rodillas hacia el pecho','Bajar lento']},
 crunchinv:{n:'Crunch inverso',pat:'Core',eq:'Peso corporal',lo:10,hi:15,inc:0,c:['Boca arriba, rodillas dobladas arriba','Llevar las rodillas al pecho despegando un poco la cadera','Bajar lento sin arquear la espalda']},
 curlsent:{n:'Curl femoral sentado',pat:'Isquiotibiales',eq:'Máquina',lo:10,hi:15,inc:5,c:['Rodilla alineada con el eje de la máquina','Muslo bien sujeto por el rodillo','Llevar los talones abajo y atrás, volver lento']},
 curlinc:{n:'Curl inclinado con mancuernas',pat:'Brazo',eq:'Mancuernas y banco inclinado',lo:8,hi:12,inc:1,sh:1,c:['Banco a unos 45 grados, brazos colgando atrás del cuerpo','Subir sin adelantar los codos','Bajar lento hasta estirar el brazo']},
 curlfem:{n:'Curl femoral',pat:'Isquiotibiales',eq:'Máquina',lo:10,hi:15,inc:5,c:['Cadera pegada al banco','Llevar talones hacia los glúteos','Bajar lento']},
 abductor:{n:'Abductor en máquina (abrir)',pat:'Glúteo',eq:'Máquina',lo:12,hi:20,inc:5,c:['Espalda apoyada','Abrir las piernas controlado','Volver sin soltar el peso de golpe']},
 aductor:{n:'Aductor en máquina (cerrar)',pat:'Aductores',eq:'Máquina',lo:12,hi:20,inc:5,c:['Espalda apoyada','Cerrar las piernas controlado']},
 pressinc:{n:'Press inclinado con mancuernas',pat:'Empuje',eq:'Mancuernas y banco inclinado',lo:8,hi:12,inc:2,sh:1,c:['Banco a 30 o 45 grados','Escápulas juntas','Bajar hasta la altura del pecho']},
 elevlat:{n:'Elevaciones laterales',pat:'Hombro',eq:'Mancuernas',lo:12,hi:15,inc:1,sh:1,c:['Codos un poco doblados','Subir hasta la altura de los hombros','Sin balancear el cuerpo']},
 pajaro:{n:'Pájaro (deltoide posterior)',pat:'Hombro',eq:'Mancuernas',lo:12,hi:15,inc:1,sh:1,c:['Inclinado hacia adelante con la espalda recta','Abrir los brazos hacia los lados','Juntar escápulas arriba']},
 triceps:{n:'Tríceps en polea con cuerda',shl:1,pat:'Brazo',eq:'Polea',lo:10,hi:15,inc:2.5,sh:1,c:['Codos pegados al cuerpo','Estirar los brazos abajo','Subir controlado']},
 tricepsmanc:{n:'Extensión de tríceps con mancuerna',pat:'Brazo',eq:'Mancuerna',lo:10,hi:15,inc:1,sh:1,c:['Mancuerna detrás de la cabeza','Codo apuntando arriba','Estirar el brazo sin mover el codo']},
 martillo:{n:'Curl martillo',shl:1,pat:'Brazo',eq:'Mancuernas',lo:10,hi:12,inc:1,sh:1,c:['Palmas mirándose entre sí','Codos pegados al cuerpo']},
 antebrazo:{n:'Curl de muñeca',pat:'Antebrazo',eq:'Mancuerna',lo:12,hi:20,inc:1,c:['Antebrazo apoyado en el muslo o banco','Mover solo la muñeca']},
 rotext:{n:'Rotación externa con banda',pat:'Hombro',eq:'Banda elástica',lo:12,hi:15,inc:0,sh:1,shl:1,c:['Codo pegado al cuerpo, doblado a 90 grados','Llevar la mano hacia afuera sin despegar el codo','Banda suave; si duele, se para']},
 eliptica:{n:'Elíptica o bicicleta',pat:'Cardio',eq:'Máquina o bicicleta',lo:20,hi:40,inc:0,cardio:1,c:['Ritmo en el que puedes hablar pero no cantar','Bajo impacto para las rodillas','Sube minutos antes que intensidad']},
 bancainc:{"n": "Press inclinado con barra", "pat": "Empuje", "eq": "Barra y banco inclinado", "lo": 6, "hi": 10, "inc": 2.5, "sh": 1, "por": "Pecho alto", "c": ["Banco a 30 o 45 grados", "Bajar la barra a la parte alta del pecho", "Escápulas juntas contra el banco"]},
 smithinc:{"n": "Press inclinado en máquina Smith", "pat": "Empuje", "eq": "Máquina Smith y banco", "lo": 8, "hi": 12, "inc": 5, "sh": 1, "por": "Pecho alto", "c": ["Banco a 30 grados, barra sobre la parte alta del pecho", "La máquina guía la barra: bueno para entrenar sin asistente"]},
 apertinc:{"n": "Aperturas inclinadas con mancuernas", "pat": "Empuje", "eq": "Mancuernas y banco inclinado", "lo": 10, "hi": 15, "inc": 1, "sh": 1, "acc": 1, "por": "Pecho alto", "c": ["Codos un poco doblados y fijos", "Bajar hasta sentir estiramiento, sin dolor en el hombro"]},
 cruceabajo:{"n": "Cruce de poleas de abajo hacia arriba", "pat": "Empuje", "eq": "Polea", "lo": 10, "hi": 15, "inc": 2.5, "sh": 1, "shl": 1, "acc": 1, "por": "Pecho alto", "c": ["Poleas abajo, un paso adelante", "Subir las manos juntas hasta la altura de la barbilla"]},
 aperpoleainc:{"n": "Aperturas en polea en banco inclinado", "pat": "Empuje", "eq": "Polea y banco inclinado", "lo": 10, "hi": 15, "inc": 2.5, "sh": 1, "shl": 1, "acc": 1, "por": "Pecho alto", "c": ["Banco entre dos poleas bajas", "La polea mantiene tensión arriba, donde la mancuerna no"]},
 pressneutro:{"n": "Press con mancuernas agarre neutro", "pat": "Empuje", "eq": "Mancuernas y banco", "lo": 8, "hi": 12, "inc": 2, "sh": 1, "shl": 1, "por": "Pecho medio", "c": ["Palmas mirándose", "Codos más pegados: suele molestar menos el hombro"]},
 pressmaq:{"n": "Press de pecho en máquina", "pat": "Empuje", "eq": "Máquina", "lo": 8, "hi": 12, "inc": 5, "sh": 1, "shl": 1, "por": "Pecho medio", "c": ["Asiento con las manijas a la altura del pecho medio", "Empujar sin despegar la espalda del respaldo"]},
 pecdeck:{"n": "Aperturas en máquina (pec deck)", "pat": "Empuje", "eq": "Máquina", "lo": 10, "hi": 15, "inc": 5, "sh": 1, "shl": 1, "acc": 1, "por": "Pecho medio", "c": ["Codos un poco doblados", "Juntar al frente y abrir lento"]},
 cruce:{"n": "Cruce de poleas de arriba hacia abajo", "pat": "Empuje", "eq": "Polea", "lo": 10, "hi": 15, "inc": 2.5, "sh": 1, "shl": 1, "acc": 1, "por": "Pecho bajo", "c": ["Poleas arriba, un paso adelante y tronco un poco inclinado", "Bajar las manos hasta juntarlas frente a la cadera: trabaja la parte baja del pecho"]},
 flexiones:{"n": "Flexiones de pecho", "pat": "Empuje", "eq": "Peso corporal", "lo": 8, "hi": 20, "inc": 0, "sh": 1, "por": "Pecho medio", "c": ["Cuerpo en línea de cabeza a talones", "Bajar hasta casi tocar el piso con el pecho", "Si pasas de 20, sube los pies o usa chaleco con peso"]},
 flexdec:{"n": "Flexiones con pies elevados", "pat": "Empuje", "eq": "Peso corporal y banco", "lo": 8, "hi": 15, "inc": 0, "sh": 1, "por": "Pecho alto", "c": ["Pies en un banco o escalón", "Más alto el apoyo, más trabajo del pecho alto y hombro"]},
 bancadec:{"n": "Press declinado con barra", "pat": "Empuje", "eq": "Barra y banco declinado", "lo": 6, "hi": 10, "inc": 2.5, "sh": 1, "por": "Pecho bajo", "c": ["Pies trabados en el banco", "Bajar la barra a la parte baja del pecho", "Con alguien que asista"]},
 pressdec:{"n": "Press declinado con mancuernas", "pat": "Empuje", "eq": "Mancuernas y banco declinado", "lo": 8, "hi": 12, "inc": 2, "sh": 1, "por": "Pecho bajo", "c": ["Pies trabados", "Bajar controlado hacia la parte baja del pecho"]},
 fondospecho:{"n": "Fondos en paralelas para pecho", "pat": "Empuje", "eq": "Paralelas", "lo": 6, "hi": 12, "inc": 2.5, "sh": 1, "el": 1, "por": "Pecho bajo", "c": ["Tronco inclinado hacia adelante y codos algo abiertos", "Bajar hasta que el hombro quede a la altura del codo, no más", "Si pasas de 12, añade peso con cinturón; el peso anotado es el extra"]},
 dominadas:{"n": "Dominadas", "pat": "Tracción", "eq": "Barra fija", "lo": 6, "hi": 12, "inc": 2.5, "sh": 1, "por": "Dorsal (espalda ancha)", "c": ["Agarre un poco más ancho que los hombros", "Subir hasta que la barbilla pase la barra, bajar con brazos casi estirados", "Si no llegas a 6, usa la máquina asistida o el jalón; si pasas de 12, añade peso"]},
 chinup:{"n": "Dominadas supinas (palmas hacia ti)", "pat": "Tracción", "eq": "Barra fija", "lo": 6, "hi": 12, "inc": 2.5, "sh": 1, "por": "Dorsal (espalda ancha)", "c": ["Palmas hacia ti, al ancho de los hombros", "Trabaja también mucho el bíceps"]},
 jalonv:{"n": "Jalón al pecho agarre cerrado", "pat": "Tracción", "eq": "Máquina de polea", "lo": 8, "hi": 12, "inc": 2.5, "sh": 1, "shl": 1, "por": "Dorsal (espalda ancha)", "c": ["Agarre estrecho o neutro", "Llevar los codos hacia las costillas"]},
 pullover:{"n": "Pullover en polea con brazos rectos", "pat": "Tracción", "eq": "Polea", "lo": 10, "hi": 15, "inc": 2.5, "sh": 1, "acc": 1, "por": "Dorsal (espalda ancha)", "c": ["Brazos casi rectos", "Bajar la barra hasta los muslos con el dorsal, sin doblar los codos"]},
 remobarra:{"n": "Remo con barra inclinado", "pat": "Tracción", "eq": "Barra", "lo": 6, "hi": 10, "inc": 2.5, "sh": 1, "lb": 1, "por": "Espalda media (grosor)", "c": ["Tronco inclinado, espalda recta", "Llevar la barra al ombligo", "Exige mucho a la espalda baja"]},
 remot:{"n": "Remo en T", "pat": "Tracción", "eq": "Barra en T", "lo": 8, "hi": 12, "inc": 5, "sh": 1, "lb": 1, "por": "Espalda media (grosor)", "c": ["Pecho alto, espalda recta", "Juntar escápulas arriba"]},
 remopecho:{"n": "Remo con apoyo en banco inclinado", "pat": "Tracción", "eq": "Mancuernas y banco inclinado", "lo": 8, "hi": 12, "inc": 2, "sh": 1, "shl": 1, "por": "Espalda media (grosor)", "c": ["Pecho apoyado en el banco", "Sin carga en la espalda baja: buena opción si molesta la zona lumbar"]},
 remoinv:{"n": "Remo invertido (australiano)", "pat": "Tracción", "eq": "Barra fija baja o máquina Smith", "lo": 8, "hi": 15, "inc": 0, "sh": 1, "shl": 1, "por": "Espalda media (grosor)", "c": ["Cuerpo recto bajo una barra a la altura de la cadera", "Llevar el pecho a la barra", "Más horizontal, más difícil"]},
 encogbarra:{"n": "Encogimientos con barra", "pat": "Hombro", "g": "Espalda", "eq": "Barra", "lo": 10, "hi": 15, "inc": 5, "acc": 1, "por": "Trapecio", "c": ["Subir los hombros hacia las orejas", "Pausa arriba y bajar lento, sin girar los hombros"]},
 encogmanc:{"n": "Encogimientos con mancuernas", "pat": "Hombro", "g": "Espalda", "eq": "Mancuernas", "lo": 10, "hi": 15, "inc": 2, "acc": 1, "por": "Trapecio", "c": ["Brazos estirados a los lados", "Subir los hombros recto hacia arriba"]},
 extlumbarmaq:{"n": "Extensión lumbar en máquina", "pat": "Espalda y postura", "g": "Espalda", "eq": "Máquina", "lo": 12, "hi": 15, "inc": 5, "lb": 1, "por": "Espalda baja", "c": ["Sentado, con la espalda alta contra el cojín y los pies firmes", "Empuja hacia atrás extendiendo desde la cadera, en un rango controlado", "Sin rebotes y con peso moderado; vuelve lento"]},
 hiperext:{"n": "Hiperextensiones en banco romano", "pat": "Espalda y postura", "g": "Espalda", "eq": "Banco romano", "lo": 10, "hi": 15, "inc": 0, "por": "Espalda baja", "c": ["Cadera apoyada en el borde", "Subir hasta quedar en línea recta, sin arquear de más"]},
 militar:{"n": "Press militar con barra de pie", "pat": "Empuje", "g": "Hombro", "eq": "Barra", "lo": 6, "hi": 10, "inc": 2.5, "sh": 1, "lb": 1, "por": "Deltoide anterior", "c": ["Glúteos y abdomen apretados", "Subir la barra en línea recta pasando cerca de la cara", "Sin arquear la espalda baja"]},
 militarsent:{"n": "Press de hombro con barra sentado", "pat": "Empuje", "g": "Hombro", "eq": "Barra y banco", "lo": 6, "hi": 10, "inc": 2.5, "sh": 1, "por": "Deltoide anterior", "c": ["Espalda apoyada", "Bajar la barra hasta la barbilla"]},
 arnold:{"n": "Press Arnold", "pat": "Empuje", "g": "Hombro", "eq": "Mancuernas", "lo": 8, "hi": 12, "inc": 1, "sh": 1, "por": "Deltoide anterior", "c": ["Empezar con palmas hacia ti", "Girar las palmas al subir"]},
 pressmaqh:{"n": "Press de hombro en máquina", "pat": "Empuje", "g": "Hombro", "eq": "Máquina", "lo": 8, "hi": 12, "inc": 5, "sh": 1, "shl": 1, "por": "Deltoide anterior", "c": ["Manijas a la altura de los hombros", "Empujar sin bloquear los codos de golpe"]},
 elevfront:{"n": "Elevación frontal con mancuernas", "pat": "Hombro", "eq": "Mancuernas", "lo": 10, "hi": 15, "inc": 1, "sh": 1, "por": "Deltoide anterior", "c": ["Subir al frente hasta la altura de los ojos", "El press ya trabaja esta parte: úsalo como extra"]},
 elevlatpolea:{"n": "Elevación lateral en polea", "pat": "Hombro", "eq": "Polea", "lo": 12, "hi": 15, "inc": 2.5, "sh": 1, "shl": 1, "por": "Deltoide lateral", "c": ["Polea baja, del lado contrario", "Tensión constante, también abajo"]},
 remoalto:{"n": "Remo al mentón con agarre ancho", "pat": "Hombro", "eq": "Barra", "lo": 10, "hi": 15, "inc": 2.5, "sh": 1, "por": "Deltoide lateral", "c": ["Agarre ancho", "Subir solo hasta el pecho; si pellizca el hombro, cambia de ejercicio"]},
 pajaropolea1:{"n": "Pájaro en polea a una mano en diagonal", "pat": "Hombro", "eq": "Polea", "lo": 12, "hi": 15, "inc": 2.5, "sh": 1, "shl": 1, "por": "Deltoide posterior", "c": ["Polea a la altura del mentón; párate de lado y agárrala con la mano contraria cruzando el cuerpo", "Brazo casi estirado; abre hacia atrás y un poco en diagonal, como un cruce de pecho a la inversa", "El torso no gira; vuelve lento cruzando otra vez", "Repeticiones por cada brazo"]},
 pajaropolea:{"n": "Pájaro en polea", "pat": "Hombro", "eq": "Polea", "lo": 12, "hi": 15, "inc": 2.5, "sh": 1, "shl": 1, "por": "Deltoide posterior", "c": ["Poleas cruzadas a la altura de los hombros", "Abrir los brazos hacia atrás"]},
 pajaromaq:{"n": "Pájaro en máquina (reverse pec deck)", "pat": "Hombro", "eq": "Máquina", "lo": 12, "hi": 15, "inc": 5, "sh": 1, "shl": 1, "por": "Deltoide posterior", "c": ["Pecho contra el respaldo", "Abrir los brazos hacia atrás sin subir los hombros"]},
 facepull:{"n": "Face pull con cuerda", "pat": "Hombro", "eq": "Polea", "lo": 12, "hi": 15, "inc": 2.5, "sh": 1, "shl": 1, "por": "Deltoide posterior", "c": ["Polea a la altura de la cara", "Jalar la cuerda hacia la frente, abriendo las manos", "Bueno para la postura"]},
 curlbarra:{"n": "Curl de bíceps con barra", "pat": "Brazo", "eq": "Barra", "lo": 8, "hi": 12, "inc": 2.5, "sh": 1, "shl": 1, "el": 1, "por": "Bíceps, agarre supino", "c": ["Codos pegados al cuerpo", "Sin balancear el tronco"]},
 curlz:{"n": "Curl con barra Z", "pat": "Brazo", "eq": "Barra Z", "lo": 8, "hi": 12, "inc": 2.5, "sh": 1, "shl": 1, "por": "Bíceps, agarre supino", "c": ["La barra Z cuida más las muñecas", "Bajar hasta estirar el brazo"]},
 curlpolea:{"n": "Curl de bíceps en polea", "pat": "Brazo", "eq": "Polea", "lo": 10, "hi": 15, "inc": 2.5, "sh": 1, "shl": 1, "por": "Bíceps, agarre supino", "c": ["Polea baja", "Tensión constante en todo el recorrido"]},
 curlpred:{"n": "Curl predicador (banco Scott)", "pat": "Brazo", "eq": "Barra Z y banco Scott", "lo": 8, "hi": 12, "inc": 2.5, "por": "Cabeza corta (brazo adelante)", "c": ["Brazos apoyados en el banco", "Bajar casi hasta estirar, sin rebotar"]},
 curlpredmanc:{"n": "Curl predicador con mancuerna (a una mano)", "pat": "Brazo", "eq": "Mancuerna y banco Scott", "lo": 10, "hi": 12, "inc": 1, "por": "Cabeza corta (brazo adelante)", "c": ["Brazo apoyado en el banco Scott, axila pegada al borde", "Sube la mancuerna sin despegar el brazo del cojín", "Baja casi hasta estirar, lento y sin rebotar", "Repeticiones por cada brazo"]},
 curlmaqsent:{"n": "Curl de bíceps sentado en máquina (respaldo reclinado, brazos atrás)", "pat": "Brazo", "eq": "Máquina", "lo": 10, "hi": 12, "inc": 2.5, "sh": 1, "shl": 1, "por": "Cabeza larga (brazo atrás)", "c": ["Sentado con la espalda en el respaldo algo reclinado y los brazos un poco detrás del cuerpo", "Sube los mangos sin despegar ni adelantar los codos", "Baja hasta estirar el brazo: ese estiramiento es lo que lo hace bueno para la cabeza larga"]},
 curlpredmaq:{"n": "Curl predicador en máquina", "pat": "Brazo", "eq": "Máquina", "lo": 10, "hi": 15, "inc": 2.5, "por": "Cabeza corta (brazo adelante)", "c": ["Codos sobre el apoyo", "Subir y bajar controlado"]},
 curlarana:{"n": "Curl araña", "pat": "Brazo", "eq": "Barra Z y banco inclinado", "lo": 10, "hi": 12, "inc": 2.5, "sh": 1, "shl": 1, "por": "Cabeza corta (brazo adelante)", "c": ["Pecho apoyado en el banco, brazos colgando", "Subir sin mover los codos"]},
 curlconc:{"n": "Curl concentrado", "pat": "Brazo", "eq": "Mancuerna", "lo": 10, "hi": 12, "inc": 1, "sh": 1, "shl": 1, "por": "Cabeza corta (brazo adelante)", "c": ["Sentado, codo apoyado en el muslo", "Subir girando el meñique hacia arriba"]},
 martillopolea:{"n": "Curl martillo en polea con cuerda", "pat": "Brazo", "eq": "Polea", "lo": 10, "hi": 15, "inc": 2.5, "sh": 1, "shl": 1, "por": "Braquial (agarre martillo)", "c": ["Palmas mirándose", "Codos quietos"]},
 martilloinc:{"n": "Curl martillo inclinado", "pat": "Brazo", "eq": "Mancuernas y banco inclinado", "lo": 10, "hi": 12, "inc": 1, "sh": 1, "shl": 1, "por": "Braquial (agarre martillo)", "c": ["Espalda en el banco inclinado", "Palmas mirándose"]},
 curlinv:{"n": "Curl con agarre prono (invertido)", "pat": "Antebrazo", "eq": "Barra", "lo": 10, "hi": 15, "inc": 2.5, "sh": 1, "shl": 1, "el": 1, "por": "Antebrazo", "c": ["Palmas hacia abajo", "Trabaja antebrazo y braquial"]},
 tricepsnuca:{"n": "Extensión de tríceps sobre la cabeza con cuerda", "pat": "Brazo", "eq": "Polea", "lo": 10, "hi": 15, "inc": 2.5, "sh": 1, "tri": 1, "rec": 1, "por": "Cabeza larga (brazo sobre la cabeza)", "c": ["De espaldas a la polea, cuerda desde la altura de la cadera o más baja", "Estirar los brazos hacia arriba y adelante", "Con el brazo sobre la cabeza la cabeza larga trabaja estirada: es de las que más hace crecer el tríceps"]},
 rompecraneos:{"n": "Rompecráneos con barra Z", "pat": "Brazo", "eq": "Barra Z y banco", "lo": 8, "hi": 12, "inc": 2.5, "sh": 1, "el": 1, "tri": 1, "por": "Cabeza larga (brazo sobre la cabeza)", "c": ["Acostado, brazos verticales", "Bajar la barra hacia la frente o detrás de la cabeza moviendo solo el codo"]},
 tricepsbarra:{"n": "Tríceps en polea con barra", "pat": "Brazo", "eq": "Polea", "lo": 10, "hi": 15, "inc": 2.5, "shl": 1, "tri": 1, "por": "Cabeza lateral (empuje hacia abajo)", "c": ["Polea arriba, codos pegados", "Estirar abajo y subir controlado"]},
 patada:{"n": "Patada de tríceps con mancuerna", "pat": "Brazo", "eq": "Mancuerna", "lo": 10, "hi": 15, "inc": 1, "shl": 1, "tri": 1, "por": "Cabeza lateral (empuje hacia abajo)", "c": ["Tronco inclinado, codo alto y fijo", "Estirar el brazo hacia atrás"]},
 fondostri:{"n": "Fondos en paralelas para tríceps", "pat": "Brazo", "eq": "Paralelas", "lo": 6, "hi": 12, "inc": 2.5, "sh": 1, "el": 1, "tri": 1, "por": "Las tres cabezas (compuestos)", "c": ["Tronco recto y codos atrás", "Bajar hasta 90 grados en el codo", "Si pasas de 12, añade peso con cinturón"]},
 fondosbanco:{"n": "Fondos en banco", "pat": "Brazo", "eq": "Banco", "lo": 8, "hi": 15, "inc": 0, "sh": 1, "el": 1, "tri": 1, "por": "Las tres cabezas (compuestos)", "c": ["Manos en el borde del banco", "No bajar de más: carga mucho el hombro"]},
 presscerrado:{"n": "Press de banca agarre cerrado", "pat": "Brazo", "eq": "Barra", "lo": 6, "hi": 10, "inc": 2.5, "sh": 1, "tri": 1, "por": "Las tres cabezas (compuestos)", "c": ["Manos al ancho de los hombros", "Codos pegados al cuerpo al bajar"]},
 flexcerradas:{"n": "Flexiones cerradas (diamante)", "pat": "Brazo", "eq": "Peso corporal", "lo": 8, "hi": 15, "inc": 0, "sh": 1, "el": 1, "tri": 1, "por": "Las tres cabezas (compuestos)", "c": ["Manos juntas bajo el pecho", "Codos pegados al cuerpo"]},
 sentfront:{"n": "Sentadilla frontal", "pat": "Sentadilla", "eq": "Barra", "lo": 6, "hi": 10, "inc": 5, "sh": 1, "lb": 1, "por": "Cuádriceps", "c": ["Barra sobre la parte delantera de los hombros", "Codos altos, tronco más recto"]},
 hack:{"n": "Sentadilla hack", "pat": "Sentadilla", "eq": "Máquina", "lo": 8, "hi": 12, "inc": 5, "por": "Cuádriceps", "c": ["Espalda apoyada en el respaldo", "Bajar hondo con control", "Sin carga en la espalda baja"]},
 smithsent:{"n": "Sentadilla en máquina Smith", "pat": "Sentadilla", "eq": "Máquina Smith", "lo": 8, "hi": 12, "inc": 5, "lb": 1, "por": "Cuádriceps", "c": ["Pies un poco adelante de la barra", "La máquina guía el recorrido"]},
 extuna:{"n": "Extensión de cuádriceps a una pierna", "pat": "Cuádriceps", "eq": "Máquina", "lo": 10, "hi": 15, "inc": 2.5, "por": "Cuádriceps", "c": ["Una pierna a la vez", "Útil si una pierna está más débil"]},
 zancada:{"n": "Zancadas con mancuernas", "pat": "Pierna a una pierna", "eq": "Mancuernas", "lo": 8, "hi": 12, "inc": 2, "por": "Una pierna", "c": ["Paso largo al frente", "Rodilla de atrás hacia el piso", "Repeticiones por cada pierna"]},
 zancadaatras:{"n": "Zancada hacia atrás", "pat": "Pierna a una pierna", "eq": "Mancuernas", "lo": 8, "hi": 12, "inc": 2, "por": "Una pierna", "c": ["Paso hacia atrás", "Suele molestar menos la rodilla que la zancada al frente"]},
 zancadacam:{"n": "Zancadas caminando", "pat": "Pierna a una pierna", "eq": "Peso corporal o mancuernas", "lo": 10, "hi": 16, "inc": 2, "por": "Una pierna", "c": ["Avanzar paso a paso", "Tronco recto"]},
 rdlbarra:{"n": "Peso muerto rumano con barra", "pat": "Bisagra de cadera", "eq": "Barra", "lo": 6, "hi": 10, "inc": 5, "sh": 1, "lb": 1, "por": "Femoral", "c": ["Rodillas apenas dobladas", "Llevar la cadera atrás con la barra pegada a las piernas", "Bajar hasta sentir estiramiento en el femoral"]},
 buenosdias:{"n": "Buenos días con barra", "pat": "Bisagra de cadera", "eq": "Barra", "lo": 8, "hi": 12, "inc": 2.5, "lb": 1, "por": "Femoral", "c": ["Barra sobre la espalda alta", "Inclinarse llevando la cadera atrás, espalda recta", "Peso moderado"]},
 sumo:{"n": "Peso muerto sumo", "pat": "Bisagra de cadera", "eq": "Barra", "lo": 5, "hi": 8, "inc": 5, "sh": 1, "lb": 1, "por": "Femoral", "c": ["Pies anchos, manos por dentro de las rodillas", "Empujar el piso hacia afuera"]},
 pantpie:{"n": "Pantorrilla de pie en máquina", "pat": "Pantorrilla", "eq": "Máquina", "lo": 10, "hi": 15, "inc": 5, "por": "Pantorrilla", "c": ["Hombros bajo las almohadillas", "Bajar el talón hasta estirar y subir alto", "Pausa abajo un segundo"]},
 pantsent:{"n": "Pantorrilla sentado en máquina", "pat": "Pantorrilla", "eq": "Máquina", "lo": 12, "hi": 20, "inc": 5, "por": "Pantorrilla", "c": ["Rodillas bajo la almohadilla", "Trabaja más el sóleo, la parte de abajo"]},
 pantprensa:{"n": "Pantorrilla en prensa", "pat": "Pantorrilla", "eq": "Máquina", "lo": 12, "hi": 15, "inc": 10, "por": "Pantorrilla", "c": ["Puntas en el borde de la plataforma", "Empujar con la punta del pie, rodillas casi rectas"]},
 aductorpolea:{"n": "Aductor en polea", "pat": "Aductores", "eq": "Polea", "lo": 12, "hi": 15, "inc": 2.5, "acc": 1, "por": "Aductores", "c": ["Tobillera en la polea baja", "Cruzar la pierna por delante de la otra"]},
 zancadadeficit:{"n": "Zancada inversa con déficit (desde un step)", "pat": "Pierna a una pierna", "g": "Glúteo", "eq": "Step y mancuernas, o solo tu peso", "lo": 8, "hi": 12, "inc": 2, "por": "Glúteo, a una pierna", "c": ["De pie sobre un step bajo y firme, da un paso largo hacia atrás hasta el piso", "Baja la rodilla de atrás hasta casi tocar el piso, sin golpearla", "Sube empujando con todo el pie que quedó sobre el step", "Repeticiones por cada pierna"]},
 stepbarra:{"n": "Subida al banco a una pierna con barra", "pat": "Pierna a una pierna", "g": "Glúteo", "eq": "Barra y banco o step", "lo": 8, "hi": 12, "inc": 2.5, "sh": 1, "por": "Glúteo, a una pierna", "c": ["Banco a la altura de la rodilla", "Empujar con el talón de la pierna de arriba, sin impulsarte con la de abajo", "Inclinarte un poco adelante carga más el glúteo"]},
 puentebarra:{"n": "Puente de glúteo con barra", "pat": "Glúteo", "eq": "Barra", "lo": 8, "hi": 15, "inc": 5, "por": "Glúteo mayor", "c": ["Barra sobre la cadera con almohadilla", "Subir la cadera y apretar un segundo arriba"]},
 pullthrough:{"n": "Pull through en polea", "pat": "Bisagra de cadera", "g": "Glúteo", "eq": "Polea", "lo": 10, "hi": 15, "inc": 2.5, "acc": 1, "por": "Glúteo mayor", "c": ["De espaldas a la polea baja, cuerda entre las piernas", "Llevar la cadera atrás y luego al frente apretando glúteos"]},
 patadapolea:{"n": "Patada de glúteo en polea", "pat": "Glúteo", "eq": "Polea", "lo": 12, "hi": 15, "inc": 2.5, "acc": 1, "por": "Glúteo mayor", "c": ["Tobillera en la polea baja", "Llevar la pierna atrás sin arquear la espalda"]},
 patadacuadr:{"n": "Patada de glúteo en cuatro apoyos", "pat": "Glúteo", "eq": "Peso corporal", "lo": 12, "hi": 20, "inc": 0, "acc": 1, "por": "Glúteo mayor", "c": ["Rodillas y manos en el piso", "Subir la pierna atrás apretando el glúteo"]},
 elevlatpierna:{"n": "Elevación lateral de pierna acostado", "pat": "Glúteo", "eq": "Peso corporal o tobillera", "lo": 12, "hi": 20, "inc": 0, "acc": 1, "por": "Glúteo medio", "c": ["De lado, piernas rectas", "Subir la pierna de arriba sin girar la cadera"]},
 rueda:{"n": "Rueda abdominal", "pat": "Core", "eq": "Rueda", "lo": 6, "hi": 12, "inc": 0, "sh": 1, "lb": 1, "por": "Recto abdominal", "c": ["De rodillas, abdomen apretado", "Avanzar solo hasta donde no se arquee la espalda baja"]},
 crunchdec:{"n": "Crunch declinado", "pat": "Core", "eq": "Banco declinado", "lo": 10, "hi": 15, "inc": 0, "por": "Recto abdominal", "c": ["Pies trabados", "Subir doblando el tronco, sin jalar el cuello"]},
 elevpiernasbanco:{"n": "Elevación de piernas en banco", "pat": "Core", "eq": "Banco o piso", "lo": 10, "hi": 15, "inc": 0, "por": "Abdomen bajo", "c": ["Espalda baja pegada al banco", "Subir las piernas y bajar lento"]},
 bicicleta:{"n": "Crunch bicicleta", "pat": "Core", "eq": "Peso corporal", "lo": 12, "hi": 20, "inc": 0, "por": "Oblicuos", "c": ["Codo hacia la rodilla contraria", "Lento, sin jalar el cuello"]},
 giroruso:{"n": "Giro ruso", "pat": "Core", "eq": "Peso corporal o disco", "lo": 10, "hi": 20, "inc": 0, "lb": 1, "por": "Oblicuos", "c": ["Sentado, tronco inclinado atrás", "Girar el tronco de lado a lado"]},
 lenador:{"n": "Leñador en polea", "pat": "Core", "eq": "Polea", "lo": 10, "hi": 12, "inc": 2.5, "por": "Oblicuos", "c": ["Polea alta, girar el tronco en diagonal hacia abajo", "Repeticiones por cada lado"]},
 pallof:{"n": "Press Pallof", "pat": "Core", "eq": "Polea o banda", "lo": 10, "hi": 12, "inc": 0, "por": "Oblicuos", "c": ["De lado a la polea", "Estirar los brazos al frente sin dejar que el cuerpo gire"]},
 escalador:{"n": "Escaladores", "pat": "Core", "eq": "Peso corporal", "lo": 20, "hi": 40, "inc": 0, "por": "Estabilidad", "c": ["Posición de flexión", "Llevar rodillas al pecho alternando, cadera baja"]},
 remo1polea:{"n": "Remo a una mano en polea", "pat": "Tracción", "eq": "Polea", "lo": 8, "hi": 12, "inc": 2.5, "sh": 1, "shl": 1, "por": "Espalda media (grosor)", "c": ["Sentado, una mano en el agarre", "Llevar el codo atrás y girar un poco el tronco al final"]},
 jalonlat1:{"n": "Jalón lateral a una mano de pie (de lado a la polea)", "pat": "Tracción", "eq": "Polea", "lo": 10, "hi": 15, "inc": 2.5, "sh": 1, "shl": 1, "acc": 1, "por": "Dorsal (espalda ancha)", "c": ["De pie, de lado a la polea alta, con el agarre en la mano de afuera y el brazo arriba", "Baja el codo hacia la cadera por el costado, doblando el brazo, como abriendo la espalda", "El torso no gira; sube controlado hasta estirar el dorsal", "Repeticiones por cada brazo"]},
 remomaq:{"n": "Remo sentado en máquina (con apoyo de pecho)", "pat": "Tracción", "eq": "Máquina", "lo": 8, "hi": 12, "inc": 5, "sh": 1, "shl": 1, "por": "Espalda media (grosor)", "c": ["Sentado, con el pecho apoyado en el cojín", "Lleva los mangos hacia atrás juntando las escápulas, codos cerca del cuerpo", "Agarre neutro (palmas mirándose) carga más la espalda media; prono (palmas abajo) con codos abiertos trabaja más la espalda alta y el hombro posterior", "Sin carga en la espalda baja"]},
 remoaltomaq:{"n": "Remo alto en máquina", "pat": "Tracción", "eq": "Máquina", "lo": 8, "hi": 12, "inc": 5, "sh": 1, "shl": 1, "por": "Dorsal (espalda ancha)", "c": ["Sentado, con los mangos arriba y adelante", "Jala hacia abajo y atrás, en diagonal, llevando los codos a las costillas", "Pecho alto, sin echarte para atrás"]},
 jalonsup:{"n": "Jalón al pecho con agarre supino (palmas hacia ti)", "pat": "Tracción", "eq": "Máquina de polea", "lo": 8, "hi": 12, "inc": 2.5, "sh": 1, "por": "Dorsal (espalda ancha)", "c": ["Agarre al ancho de los hombros, palmas hacia ti", "Baja la barra a la parte alta del pecho llevando los codos hacia las costillas", "Sube controlado hasta estirar los brazos; trabaja también el bíceps"]},
 jalon1:{"n": "Jalón a una mano", "pat": "Tracción", "eq": "Polea", "lo": 10, "hi": 12, "inc": 2.5, "sh": 1, "shl": 1, "por": "Dorsal (espalda ancha)", "c": ["Una mano a la vez", "Llevar el codo hacia la cadera"]},
 smithhombro:{"n": "Press de hombro en máquina Smith", "pat": "Empuje", "g": "Hombro", "eq": "Máquina Smith y banco", "lo": 8, "hi": 12, "inc": 5, "sh": 1, "por": "Deltoide anterior", "c": ["Banco casi vertical", "Bajar la barra hasta la barbilla"]},
 pajaroacost:{"n": "Pájaro acostado en banco inclinado", "pat": "Hombro", "eq": "Mancuernas y banco inclinado", "lo": 12, "hi": 15, "inc": 1, "sh": 1, "shl": 1, "por": "Deltoide posterior", "c": ["Pecho apoyado en el banco", "Abrir los brazos sin subir los hombros"]},
 curlfempie:{"n": "Curl femoral de pie a una pierna", "pat": "Isquiotibiales", "eq": "Máquina", "lo": 10, "hi": 15, "inc": 2.5, "por": "Femoral", "c": ["Una pierna a la vez", "Cadera quieta contra el apoyo"]},
 glutham:{"n": "Curl nórdico o glute ham", "pat": "Isquiotibiales", "eq": "Banco GHD o compañero que sujete los pies", "lo": 5, "hi": 10, "inc": 0, "por": "Femoral", "c": ["Rodillas apoyadas y pies sujetos", "Bajar el tronco lo más lento posible con el femoral", "Muy exigente: empieza con pocas repeticiones"]},
 rdl1:{"n": "Peso muerto a una pierna", "pat": "Bisagra de cadera", "eq": "Mancuerna o kettlebell", "lo": 8, "hi": 12, "inc": 2, "por": "Femoral", "c": ["Inclinarte llevando la pierna libre atrás", "Cadera nivelada, espalda recta"]},
 prensahoriz:{"n": "Prensa horizontal (sentadilla horizontal en máquina)", "pat": "Sentadilla", "eq": "Máquina", "lo": 10, "hi": 15, "inc": 5, "por": "Cuádriceps", "c": ["Sentado o recostado, con la espalda baja pegada al respaldo", "Empuja la plataforma hacia adelante sin bloquear las rodillas", "Pies más altos en la plataforma cargan más el glúteo; más bajos, más el cuádriceps"]},
 prensaestrecha:{"n": "Prensa con pies juntos", "pat": "Sentadilla", "eq": "Máquina", "lo": 10, "hi": 15, "inc": 10, "por": "Cuádriceps", "c": ["Pies juntos y bajos en la plataforma", "Más trabajo de cuádriceps"]},
 puente1:{"n": "Puente de glúteo a una pierna", "pat": "Glúteo", "eq": "Peso corporal", "lo": 10, "hi": 15, "inc": 0, "acc": 1, "por": "Glúteo, a una pierna", "c": ["Una pierna estirada al aire", "Subir la cadera con el glúteo de la pierna apoyada"]},
 pantsent1:{"n": "Pantorrilla sentado con mancuerna", "pat": "Pantorrilla", "eq": "Mancuerna y banco", "lo": 12, "hi": 20, "inc": 2, "por": "Pantorrilla", "c": ["Mancuerna sobre la rodilla", "Punta del pie en un disco o escalón"]}
};
const POR={"goblet": "Cuádriceps", "sentbarra": "Cuádriceps", "prensa": "Cuádriceps", "extcuad": "Cuádriceps", "silla": "Cuádriceps", "split": "Una pierna", "bulgara": "Una pierna", "escalon": "Una pierna", "puente": "Glúteo mayor", "hipthrust": "Glúteo mayor", "abductor": "Glúteo medio", "rumano": "Femoral", "muerto": "Femoral", "curlsent": "Femoral", "curlfem": "Femoral", "aductor": "Aductores", "talones": "Pantorrilla", "pressmanc": "Pecho medio", "banca": "Pecho medio", "aperturas": "Pecho medio", "flexinc": "Pecho medio", "pressinc": "Pecho alto", "jalon": "Dorsal (espalda ancha)", "remo1": "Espalda media (grosor)", "remo2": "Espalda media (grosor)", "remosent": "Espalda media (grosor)", "extension": "Espalda baja", "hombro": "Deltoide anterior", "elevlat": "Deltoide lateral", "pajaro": "Deltoide posterior", "rotext": "Manguito rotador", "curl": "Bíceps, agarre supino", "curlinc": "Cabeza larga (brazo atrás)", "martillo": "Braquial (agarre martillo)", "antebrazo": "Antebrazo", "triceps": "Cabeza lateral (empuje hacia abajo)", "tricepsmanc": "Cabeza larga (brazo sobre la cabeza)", "crunch": "Recto abdominal", "crunchpolea": "Recto abdominal", "elevpiernas": "Abdomen bajo", "crunchinv": "Abdomen bajo", "lateral": "Oblicuos", "plancha": "Estabilidad", "deadbug": "Estabilidad", "birddog": "Estabilidad", "pared": "Postura", "escapulas": "Postura", "equilibrio": "Equilibrio"},PORD=["Pecho medio", "Pecho alto", "Pecho bajo", "Dorsal (espalda ancha)", "Espalda media (grosor)", "Trapecio", "Espalda baja", "Deltoide anterior", "Deltoide lateral", "Deltoide posterior", "Manguito rotador", "Bíceps, agarre supino", "Cabeza larga (brazo atrás)", "Cabeza corta (brazo adelante)", "Braquial (agarre martillo)", "Antebrazo", "Cabeza larga (brazo sobre la cabeza)", "Cabeza lateral (empuje hacia abajo)", "Las tres cabezas (compuestos)", "Cuádriceps", "Una pierna", "Femoral", "Pantorrilla", "Aductores", "Glúteo mayor", "Glúteo, a una pierna", "Glúteo medio", "Recto abdominal", "Abdomen bajo", "Oblicuos", "Estabilidad", "Postura", "Equilibrio"];
const porOf=x=>(EX[x]||{}).por||POR[x]||'';
const CASA=/Máquina|Polea|Barra|Paralelas|Scott|GHD|Banco romano|Rueda/;
function pickGrp(x){const g=grpOf(x);if(g!=='Brazos')return g;return EX[x]?.tri||/^(triceps|tricepsmanc)$/.test(x)?'Tríceps':'Bíceps'}
const byPor=(a,b)=>{const ia=PORD.indexOf(porOf(a)),ib=PORD.indexOf(porOf(b));return ((ia<0?99:ia)-(ib<0?99:ib))||((EX[b].rec?1:0)-(EX[a].rec?1:0))||EX[a].n.localeCompare(EX[b].n)};
function alts(pid,x,excl){const p=prof(pid),g=pickGrp(x),po=porOf(x),m=isMain(x);const A=Object.keys(EX).filter(k=>k!==x&&!EX[k].cardio&&!EX[k].own&&!(excl||[]).includes(k)&&(pickGrp(k)===g||porOf(k)===po||(REL[po]||[]).includes(porOf(k)))&&allowed(pid,k)&&!(p.place==='Casa'&&CASA.test(EX[k].eq||'')));const rel=REL[po]||[],sc=k=>(porOf(k)===po?0:rel.includes(porOf(k))?2:9)+(isMain(k)===m?0:1);return A.filter(k=>sc(k)<9).sort((a,b)=>sc(a)-sc(b)||byPor(a,b)).slice(0,6)}
const REL={'Pecho medio':['Pecho alto','Pecho bajo'],'Pecho alto':['Pecho medio'],'Pecho bajo':['Pecho medio'],'Dorsal (espalda ancha)':['Espalda media (grosor)'],'Espalda media (grosor)':['Dorsal (espalda ancha)'],'Deltoide posterior':['Manguito rotador'],'Manguito rotador':['Deltoide posterior'],'Bíceps, agarre supino':['Cabeza larga (brazo atrás)','Cabeza corta (brazo adelante)'],'Cabeza larga (brazo atrás)':['Bíceps, agarre supino'],'Cabeza corta (brazo adelante)':['Bíceps, agarre supino'],'Braquial (agarre martillo)':['Antebrazo'],'Antebrazo':['Braquial (agarre martillo)'],'Cabeza larga (brazo sobre la cabeza)':['Las tres cabezas (compuestos)','Cabeza lateral (empuje hacia abajo)'],'Cabeza lateral (empuje hacia abajo)':['Las tres cabezas (compuestos)','Cabeza larga (brazo sobre la cabeza)'],'Las tres cabezas (compuestos)':['Cabeza larga (brazo sobre la cabeza)','Cabeza lateral (empuje hacia abajo)'],'Cuádriceps':['Una pierna'],'Una pierna':['Cuádriceps'],'Glúteo mayor':['Glúteo, a una pierna'],'Glúteo, a una pierna':['Glúteo mayor','Una pierna'],'Glúteo medio':['Glúteo mayor'],'Recto abdominal':['Abdomen bajo'],'Abdomen bajo':['Recto abdominal'],'Oblicuos':['Estabilidad'],'Estabilidad':['Oblicuos'],'Postura':['Manguito rotador']};
// Cada serie empieza con el peso y las repeticiones que tuvo esa misma serie la última vez, sea cual sea el día o la sesión (sirve también en pirámide: 60, 50 y 40 kg).
// Si la sugerencia sube o baja, se aplica a cada serie. Quedan sin marcar: no cuentan hasta que la persona las hace.
function mkSets(pid,ex){const s=suggest(pid,ex),e=E(pid,ex),P=lastFor(pid,ex,1)[0]?.it.sets||[],mx=Math.max(0,...P.map(x=>+x.w||0)),out=[];
 for(let j=0;j<dose(pid,ex).sets;j++){const p=P[j]||P.at(-1),igual=(+s.w||0)===mx;let w=s.w;
  if(p&&s.w!==''){w=+p.w||mx;if(s.up)w=+(w+e.inc).toFixed(1);else if(!igual)w=Math.round(w*0.9*2)/2}
  const x={w:w===''?'':+w||0,r:P[j]&&igual?+P[j].r||e.lo:e.lo,f:'',done:false};
  if(j&&x.w!==out[j-1].w)x.own=x.ownR=true;if(j&&x.r!==out[j-1].r)x.ownR=true; // cambiar o marcar la anterior no la pisa
  out.push(x)}
 return out}
function mkItem(pid,ex){return{ex,ss:'',sets:mkSets(pid,ex),pain:false}}
function lastTxt(pid,ex){const L=lastFor(pid,ex,1)[0];if(!L)return '';const x=L.it.sets[0]||{};return 'La vez pasada: '+(+x.w?(+x.w)+' kg × ':'')+(x.r||'')+(EX[ex]?.t?' s':' reps')}


// ---- Calentamiento y estiramientos (no se registran como series) ----
const ST={c_deadbug:{n:'Dead bug suave',img:'Dead_Bug',c:'2 x 8 por lado, lento, con la zona lumbar pegada al piso.'},c_puente:{n:'Puente de glúteo suave',img:'Butt_Lift_Bridge',c:'2 x 10, subiendo con el glúteo, sin arquear la espalda.'},c_silla:{n:'Sentarse y pararse lento',img:'Chair_Squat',c:'2 x 8, bajando en 3 segundos hasta rozar la silla, sin dolor.'},c_rotext:{n:'Rotación externa con banda',img:'External_Rotation_with_Band',c:'2 x 12 con banda suave, codo pegado al cuerpo.'},c_escap:{n:'Retracción de escápulas',c:'2 x 10: junta las escápulas atrás y abajo, sostén 2 segundos.'},c_muneca:{n:'Curl de muñeca muy liviano',img:'Seated_Dumbbell_Palms-Up_Wrist_Curl',c:'2 x 15 con poco o ningún peso, lento.'},c_antebrazo:{n:'Estiramiento de antebrazo',c:'Brazo estirado al frente, con la otra mano lleva los dedos hacia atrás y luego hacia abajo, 20 segundos cada uno.'},c_menton:{n:'Retracción de mentón',c:'Sentado derecho, lleva el mentón hacia atrás sin bajar la cabeza, 10 veces de 3 segundos.'},c_espalda:{n:'Estiramiento de espalda alta',img:'Upper_Back_Stretch',c:'20 a 30 segundos, respirando lento.'},calor:{n:'5 a 10 minutos de elíptica',img:'Elliptical_Trainer',c:'Ritmo cómodo, que puedas hablar. Si está ocupada, bicicleta o caminar rápido.'},calorc:{n:'5 a 10 minutos de cardio suave',c:'Caminar rápido, bicicleta o subir y bajar un escalón, a ritmo cómodo.'},caderas:{n:'Círculos de cadera',img:'Standing_Hip_Circles',c:'10 por lado, con apoyo si hace falta.'},gato:{n:'Gato y vaca',img:'Cat_Stretch',c:'8 a 10 veces, moviendo la espalda despacio.'},brazos:{n:'Círculos de brazos',img:'Arm_Circles',c:'10 adelante y 10 atrás, pequeños.',sh:1},
 st_quad:{n:'Cuádriceps',img:'Quad_Stretch',c:'Acostado de lado, lleva el talón hacia el glúteo.'},st_hipflex:{n:'Flexores de cadera',img:'Standing_Hip_Flexors',c:'Paso largo, pierna de atrás estirada, cadera adelante.'},st_ham:{n:'Isquiotibiales',img:'Hamstring_Stretch',c:'Acostado, sube la pierna estirada con una toalla o banda.'},st_glute:{n:'Rodilla al pecho',img:'One_Knee_To_Chest',c:'Acostado, abraza una rodilla hacia el pecho. Glúteo y espalda baja.'},st_calf:{n:'Pantorrilla',img:'Calf_Stretch_Hands_Against_Wall',c:'Manos en la pared, pierna de atrás estirada, talón al piso.'},st_chest:{n:'Pecho',img:'Chest_And_Front_Of_Shoulder_Stretch',c:'Con un palo o toalla atrás, abre el pecho sin dolor.',sh:1},st_back:{n:'Espalda alta',img:'Upper_Back_Stretch',c:'Brazos adelante, redondea la espalda alta.',sh:1,shl:1}};
const PST={'Sentadilla':['st_quad','st_hipflex'],'Pierna a una pierna':['st_quad','st_hipflex'],'Cuádriceps':['st_quad'],'Bisagra de cadera':['st_ham','st_glute'],'Isquiotibiales':['st_ham'],'Glúteo':['st_glute'],'Aductores':['st_glute'],'Pantorrilla':['st_calf'],'Empuje':['st_chest'],'Tracción':['st_back'],'Hombro':['st_back'],'Core':['st_glute'],'Espalda y postura':['st_glute','st_chest'],'Brazo':['st_chest'],'Cardio':['st_calf']};
const CARE={lumbar:['c_deadbug','c_puente'],rodilla:['c_silla','c_puente'],hombro:['c_rotext','c_escap'],codo:['c_muneca','c_antebrazo'],cuello:['c_menton','c_espalda'],postura:['c_escap']};
function careKeys(pid){const I=prof(pid).inj||{},o=[];Object.keys(CARE).forEach(k=>{if(I[k])CARE[k].forEach(x=>{if(!o.includes(x))o.push(x)})});return o}
function warmup(pid,ex){const p=prof(pid),f=ex.find(x=>isMain(x))||ex.find(x=>EX[x]&&EX[x].pat!=='Core')||ex[0],e=EX[f]||{},low=LOWER.includes(e.pat)||e.g==='Glúteo';return [p.place==='Casa'?'calorc':'calor',low?'caderas':(allowed(pid,'brazos')?'brazos':'c_escap')]}
function cooldown(pid,ex){const o=[];ex.forEach(x=>(PST[EX[x]?.pat]||[]).forEach(k=>{if(!o.includes(k))o.push(k)}));return o.filter(k=>allowed(pid,k)).slice(0,5)}
function stList(pid,keys,hold){return keys.map(k=>{const t=ST[k];return `<button type="button" class="stl" data-st="${k}" aria-haspopup="dialog">${t.img?`<img alt="${esc(t.n)}" loading="lazy" src="${stImg(t.img)}">`:'<span class="ph"></span>'}<span><b>${esc(t.n)}</b>${hold?` · ${hold}`:''}<span class="small">${esc(t.c)}</span><span class="more">${t.img?'Ver en grande':'Ver más'}</span></span></button>`}).join('')}
// Al tocar un calentamiento o estiramiento se abre con sus dos fotos grandes.
function openSt(k){const t=ST[k],d=$('#stdlg');if(!t||!d)return;
 d.innerHTML=`<div class="sthead"><h2 id="sttit">${esc(t.n)}</h2><button type="button" data-stclose>Cerrar</button></div>${t.img?[0,1].map(n=>`<img alt="${esc(t.n)}, foto ${n+1} de 2" src="${stImg(t.img,n)}">`).join(''):''}<p>${esc(t.c)}</p><a href="${vid(t.n)}" target="_blank" rel="noopener">Buscar video de técnica</a>`;
 d.showModal();d.scrollTop=0}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-st]');if(b){openSt(b.dataset.st);return}
 if(ev.target.id==='stdlg'||ev.target.closest('[data-stclose]'))$('#stdlg').close()});
const stImg=(id,n=0)=>U(id,n);
// ---- Perfiles: precargas de ejemplo. Cada persona puede cambiar todo en Perfil ----
const DEF={};
const BASE={name:'',place:'Gimnasio',goal:'Salud y movilidad',level:'Empezando',days:3,inj:{}};
const INJ={hombro:'Hombro',lumbar:'Espalda baja',rodilla:'Rodillas',codo:'Codo o muñeca',cuello:'Cuello',postura:'Espalda alta encorvada'};
const LBS=p=>!!(p.inj&&p.inj.lumbar&&p.lbSev!=='leve');
const FLAGS=['Dolor que baja por la pierna con hormigueo o debilidad','Pérdida de control de orina o heces','Fiebre o pérdida de peso sin explicación','Dolor nocturno que no cede con el reposo','El dolor empezó tras una caída o golpe'];

// S.reop: sesiones reabiertas (open:true). Conservan sus series, pero no cuentan como hechas hasta volver a guardarlas.
let S={profiles:{},sessions:[],reop:[],measures:[],aer:[]};
let who='',tab='hoy',draft=null,store=null,col='',chartEx='';

const ids=()=>Object.keys(S.profiles).filter(k=>!S.profiles[k].removed);
const prof=id=>{const p=S.profiles[id]||{};const d=DEF[id]||BASE;return {...d,...p,inj:{...(d.inj||{}),...(p.inj||{})}}};

// ---- Lógica pura de rutina (sin pantalla): se puede mover tal cual a un archivo aparte ----
// Reglas del documento de evidencia. El plan sale solo de lo que la persona responde.
const WHY={aperturas:'Pecho con buen estiramiento, como complemento de los press.',remosent:'Espalda media con la espalda apoyada y estable.',crunch:'Abdomen recto.',crunchpolea:'Abdomen con carga, se puede ir subiendo el peso.',elevpiernas:'Abdomen bajo y control de cadera.',crunchinv:'Abdomen bajo sin cargar el cuello.',curlsent:'Isquiotibiales: sentado crecen más que acostado, porque el músculo trabaja más estirado.',curlinc:'Bíceps con el brazo atrás, en posición estirada, que favorece el crecimiento.',rotext:'Fortalece los músculos que estabilizan el hombro, con poca carga.',silla:'Piernas fuertes para levantarse y subir escaleras.',goblet:'Base de piernas y glúteo con poca carga en la espalda.',sentbarra:'El ejercicio más completo de piernas cuando ya hay técnica.',split:'Trabaja cada pierna por separado y mejora el equilibrio.',escalon:'Glúteo y piernas, muy parecido a subir escaleras.',bulgara:'Mucho trabajo de glúteo y cuádriceps con poco peso.',puente:'Glúteo y espalda baja sin cargar la columna.',hipthrust:'El ejercicio con más trabajo directo de glúteo.',rumano:'Parte de atrás de la pierna y glúteo; enseña a doblar la cadera.',muerto:'Fuerza general de piernas, glúteo y espalda; ayuda al hueso.',pressmanc:'Pecho, hombro y tríceps.',banca:'Fuerza de empuje del tren superior.',pressinc:'Parte alta del pecho.',flexinc:'Empuje sin equipo, fácil de ajustar.',hombro:'Hombros fuertes para levantar cosas por encima de la cabeza.',elevlat:'Hombro lateral, da forma al hombro.',pajaro:'Parte de atrás del hombro; ayuda a la postura.',remo1:'Espalda, compensa estar sentado; se puede hacer con un solo brazo.',remo2:'Espalda media y postura.',jalon:'Espalda ancha y fuerza para jalar.',plancha:'Core estable para proteger la espalda.',lateral:'Core lateral y cintura.',deadbug:'Core sin cargar la espalda ni el hombro.',birddog:'Core y espalda baja con control.',extension:'Músculos que sostienen la espalda recta.',pared:'Práctica de postura erguida.',escapulas:'Activa la espalda alta para mejorar la postura.',talones:'Pantorrillas y tobillos fuertes.',curl:'Bíceps.',martillo:'Bíceps y antebrazo.',triceps:'Tríceps.',tricepsmanc:'Tríceps con el brazo arriba: en esa posición crece más que solo con polea.',antebrazo:'Agarre y antebrazo.',prensa:'Mucho trabajo de pierna con la espalda apoyada.',extcuad:'Cuádriceps aislado.',curlfem:'Isquiotibiales aislados.',abductor:'Glúteo medio, la parte lateral de la cadera.',aductor:'Parte interna del muslo.',equilibrio:'Prevenir caídas.',eliptica:'Cardio de bajo impacto para quemar energía y cuidar el corazón.'};
const WD=[[1,'Lun','lunes'],[2,'Mar','martes'],[3,'Mié','miércoles'],[4,'Jue','jueves'],[5,'Vie','viernes'],[6,'Sáb','sábado'],[0,'Dom','domingo']];
const wdList=p=>{const w=p.wd||{};const L=WD.map(x=>x[0]).filter(d=>w[d]);return L};
const guideDays=p=>{const L=wdList(p).map(d=>wdName(d,true));return L.length>1?L.slice(0,-1).join(', ')+' y '+L[L.length-1]:L.join('')};
const wdDays=n=>({2:{1:true,4:true},3:{1:true,3:true,5:true},4:{1:true,2:true,4:true,5:true},5:{1:true,2:true,3:true,4:true,5:true}}[n]||{1:true,3:true,5:true});
const wdName=(d,long)=>{const x=WD.find(y=>y[0]===d);return x?(long?x[2]:x[1]):''};
const LV={'Empezando':0,'Algo de experiencia':1,'Ya entreno':2};
const lvl=p=>LV[p.level]??0;
const ZONES=['Ninguna en especial','Glúteo y piernas','Abdomen','Espalda y postura','Brazos','Pecho y hombros'];
const FBH={tricepsnuca:'triceps',fondostri:'triceps',dominadas:'jalonv',chinup:'jalonv',pantpie:'talones',elevpiernas:'crunchinv',aperturas:'remo1',tricepsmanc:'triceps',curlinc:'curl',goblet:'silla',sentbarra:'silla',rumano:'puente',muerto:'puente',plancha:'deadbug',lateral:'extension',birddog:'deadbug',hipthrust:'puente',bulgara:'split'};
const FBL={prensahoriz:'puente',elevpiernas:'deadbug',goblet:'silla',sentbarra:'silla',muerto:'puente',rumano:'puente',hipthrust:'puente',prensa:'puente',bulgara:'split'};
const FBK={prensahoriz:'puente',bulgara:'puente',split:'puente',escalon:'puente',extcuad:'abductor',sentbarra:'silla',goblet:'silla',prensa:'puente'};
function fixL(p,L){const I=p.inj||{},adv=p.adv||{};const sw=p.swap||{};let o=L.map(x=>adv[x]||x).map(x=>sw[x]&&EX[sw[x]]?sw[x]:x);
 if(LBS(p))o=o.map(x=>FBL[x]||x);else if(I.lumbar)o=o.map(x=>x==='muerto'?'rumano':x);if(I.cuello)o=o.map(x=>x==='crunch'?'crunchinv':x);if(I.codo)o=o.filter(x=>x!=='antebrazo');if(I.rodilla)o=o.map(x=>FBK[x]||x);
 if(I.hombro&&shSt(p)!=='si')o=o.map(x=>EX[x]?.sh&&!(shSt(p)==='limite'&&EX[x].shl)&&FBH[x]?FBH[x]:x);
 return [...new Set(o)];}
const quiereMus=g=>/músculo/i.test(g||''); // "Ganar músculo" o "Tonificar (más músculo…)"
const COMP=['Sentadilla','Bisagra de cadera','Empuje','Tracción','Pierna a una pierna','Glúteo'];
// Ejercicios pequeños que se hacen mejor con más repeticiones y menos peso: 10 a 15 en vez de 8 a 12.
const ALTAS=['Hombro','Pantorrilla','Antebrazo','Aductores','Glúteo'];
// Con meta de fuerza (sola), estos pequeños van con las mismas repeticiones que los grandes.
const PESADOS=['Brazo','Cuádriceps','Isquiotibiales'];
// Sin meta de músculo ni de fuerza (bajar grasa, salud): 4 series en los grandes desde la semana 3, solo con experiencia.
function ramp4(p,ex,w){const I=p.inj||{},e=EX[ex]||{},nd=Math.min(5,wdList(p).length||+p.days||3);
 return w>=3&&lvl(p)>=1&&!/Fuerza/.test(p.goal||'')&&isMain0(ex)&&!(I.hombro||LBS(p)||(+p.age||0)>=65)&&(nd<=4||(p.split||'grupos')==='grupos')}
const muchos=p=>p.split==='completo'&&(wdList(p).length||+p.days||3)>=5; // cada músculo ya va casi todos los días
const isMain0=ex=>{const e=EX[ex]||{};return COMP.includes(e.pat)&&e.inc>0&&!['abductor','aductor','aperturas'].includes(ex)};
function dose(pid,ex){const p=prof(pid),e=EX[ex]||{},age=+p.age||0,v=lvl(p),I=p.inj||{},risk=I.hombro||LBS(p)||age>=65,w=weeksFor(pid),g=p.goal||'',fzG=/Fuerza/.test(g);
 if(e.cardio)return{sets:1,lo:e.lo,hi:e.hi,rest:0,rir:''};
 // Meta de músculo: 4 series en todo lo que no sea aguantar una posición, postura o equilibrio; quien empieza, 3 las primeras 6 semanas. Lesión, 65 años o más, o 5 días de cuerpo completo: 3.
 const mus=quiereMus(g),sets=mus&&!risk&&!muchos(p)&&(v>=1||w>=6)&&!e.t&&!['Espalda y postura','Equilibrio'].includes(e.pat)?4:ramp4(p,ex,w)?4:3;
 if(e.t||['Core','Espalda y postura','Equilibrio'].includes(e.pat))return{sets,lo:e.lo,hi:e.pat==='Core'&&!e.t&&e.lo<=12?Math.min(e.hi,15):e.hi,rest:60,rir:'Con buena técnica, sin llegar a temblar.'};
 const main=isMain0(ex);let lo,hi;
 if(!e.inc){lo=e.lo;hi=e.hi}
 else if(age>=65||LBS(p)||(I.hombro&&e.sh)||(I.codo&&/Brazo|Antebrazo/.test(e.pat))){lo=main?10:12;hi=15}
 else if(fzG&&(main||(!mus&&PESADOS.includes(e.pat)))){if(age<50&&w>=(v>=1?2:6)){lo=4;hi=6}else{lo=6;hi=8}} // las primeras semanas, más liviano para aprender la técnica
 else if(main){lo=8;hi=12}
 else if(mus&&!ALTAS.includes(e.pat)&&!['abductor','aductor'].includes(ex)&&!/Glúteo/.test(e.g||'')){lo=8;hi=12}
 else{lo=10;hi=15}
 const strR=lo<8&&main;
 const small=!COMP.includes(e.pat)||e.acc||['abductor','aductor','aperturas'].includes(ex),rest=small?60:strR?120:90; // pequeños 1 min; grandes: fuerza (menos de 8 reps) 2 min, hipertrofia 90 s
 const rir=v===0||risk?'Termina cada serie con 2 o 3 repeticiones de reserva.':main?'Termina cada serie a 1 o 2 repeticiones del fallo.':'Lleva la última serie cerca del fallo, con técnica limpia.';
 return{sets,lo,hi,rest,rir}}
const E=(pid,ex)=>{const d=dose(pid,ex);return{...EX[ex],lo:d.lo,hi:d.hi,ns:d.sets}};
function plan(p){
 const age=+p.age||0,casa=p.place==='Casa',v=lvl(p),gym=!casa,I=p.inj||{},why=[],risk=I.hombro||LBS(p)||age>=65,g=p.goal||'',fz=/Fuerza/.test(g);
 const bar=gym&&!I.lumbar&&age<60&&(v>=2||(fz&&v>=1));
 const s={},cal=gym&&v>=2&&!I.hombro&&!I.codo&&age<50;
 s.sq=age>=65?(gym?'prensa':'silla'):(bar?'sentbarra':'goblet');
 s.sq2=gym?(s.sq==='prensa'?'goblet':'prensa'):(age>=65?'goblet':'escalon');
 s.hinge=bar?'muerto':'rumano';
 s.push=bar?'banca':(casa&&v===0?'flexinc':'pressmanc');
 s.push2=casa?(s.push==='flexinc'?'pressmanc':'flexinc'):'pressinc';
 s.pushB=s.push==='banca'?'pressmanc':(gym&&v>=1&&age<60&&!I.lumbar?'banca':'flexinc');
 s.uni=age>=65?'escalon':(casa?'split':(v>=1?'bulgara':'escalon'));
 s.uni2=s.uni==='bulgara'?'split':(s.uni==='escalon'?'split':'escalon');
 s.pull='remo1';s.pull2=casa?'remo2':(cal?'dominadas':'jalon');s.row2=casa?'remo1':'remo2';
 s.glute=gym&&v>=1&&age<65?'hipthrust':'puente';
 s.ham=gym?'curlsent':'rumano';
 s.tri=gym?'tricepsnuca':'tricepsmanc';s.tri2=gym?(cal?'fondostri':'triceps'):'flexinc';
 s.bi=gym&&v>=1?'curlinc':'curl';s.bi2='martillo';
 s.fly='aperturas';s.row3=gym?'remosent':'remo1';s.abs1=gym?'crunchpolea':'crunch';s.abs2=gym?'elevpiernas':'crunchinv';
 s.ohp='hombro';s.delt='elevlat';s.rear='pajaro';s.calf=gym?'pantpie':'talones';s.abd=gym?'abductor':'puente';
 const nwd=wdList(p).length;let d=Math.min(5,nwd||+p.days||3);
 if(nwd>5)why.push('Con más de 5 días marcados, los días extra son de cardio o descanso.');
 const d0=d;if(d>=5&&risk){d=4;why.push('Con lesión o desde los 65 años, máximo 4 días de fuerza pesada; el día que queda es de recuperación: movilidad, core suave y 20 a 30 minutos de cardio suave.')}
 if(d>=4&&I.hombro&&shSt(p)!=='si'){d=3;why.push('Con el hombro restringido, 3 días de fuerza: así hay suficiente trabajo sin cargar el hombro. Los otros días que marcaste son de recuperación: movilidad, core suave y cardio suave.')}
 let days;const sp=p.split||'grupos';
 const FB=[{key:'A',name:'Cuerpo completo A',ex:[s.sq,s.push,s.pull,s.ham,s.delt,s.tri,'plancha']},{key:'B',name:'Cuerpo completo B',ex:[s.hinge,s.pull2,s.push2,s.uni,s.bi,s.abs1]},{key:'C',name:'Cuerpo completo C',ex:[s.glute,s.sq2,s.ohp,s.row2,s.rear,s.tri2,'lateral']}];
 if(d===5&&sp!=='completo'&&(p.zone||'').includes('Glúteo y piernas')){days=[{key:'P1',name:'Pierna y glúteo 1',ex:[s.sq,s.hinge,s.uni,s.ham,s.calf,'plancha']},{key:'EM',name:'Pecho, hombro y tríceps',ex:[s.push,s.push2,s.ohp,s.delt,s.tri,s.abs1]},{key:'GL',name:'Glúteo liviano y abdomen',light:1,ex:[s.glute,s.abd,s.abs2]},{key:'TR',name:'Espalda y bíceps',ex:[s.pull2,s.row3,s.pull,s.rear,s.bi,s.abs1]},{key:'P2',name:'Pierna y glúteo 2',ex:[s.glute,s.sq2,s.uni2,gym?'rumano':'puente',s.abd,'lateral']}];why.push('5 días con prioridad en glúteo y piernas: pierna, tren superior, glúteo liviano, tren superior y pierna. Así no hay dos días fuertes de pierna seguidos y cada músculo descansa unas 48 horas.')}
 else if(sp==='grupos'&&!(I.hombro&&shSt(p)!=='si')){
  const PT={key:'PT',name:'Pecho y tríceps',ex:[s.push,s.push2,s.fly,s.pushB,s.tri,s.tri2,s.abs1]},EB={key:'EB',name:'Espalda y bíceps',ex:[s.pull2,s.row3,s.pull,s.rear,s.bi,s.bi2,s.abs2]};
  if(d<=2){days=[{key:'S1',name:'Tren superior',ex:[s.push,s.pull2,s.push2,s.row3,s.ohp,s.bi,s.tri,s.abs1]},{key:'I1',name:'Tren inferior',ex:[s.sq,s.hinge,s.uni,s.glute,s.ham,s.calf,s.abs2]}];why.push('Con 2 días no alcanza para un grupo por día: un día de tren superior y otro de inferior, para que cada músculo reciba suficientes series.')}
  else if(d===3){days=[{key:'EM',name:'Pecho, hombro y tríceps',ex:[s.push,s.push2,s.ohp,s.delt,s.tri,s.tri2,s.abs1]},{key:'TR',name:'Espalda y bíceps',ex:[s.pull2,s.row3,s.pull,s.rear,s.bi,s.bi2,s.abs2]},{key:'PI',name:'Pierna y abdomen',ex:[s.sq,s.hinge,s.uni,s.glute,s.ham,s.calf,'plancha']}];why.push('3 días: un día de empuje (pecho, hombro y tríceps), uno de espalda y bíceps, y uno de pierna.')}
  else if(d===4&&(p.zone||'').includes('Glúteo y piernas')){days=[{key:'P1',name:'Pierna y glúteo 1',ex:[s.sq,s.hinge,s.uni,s.ham,s.calf,'plancha']},{key:'EM',name:'Pecho, hombro y tríceps',ex:[s.push,s.push2,s.ohp,s.delt,s.tri,s.abs1]},{key:'TR',name:'Espalda y bíceps',ex:[s.pull2,s.row3,s.pull,s.rear,s.bi,s.abs2]},{key:'P2',name:'Pierna y glúteo 2',ex:[s.glute,s.sq2,s.uni2,gym?'rumano':'puente',s.abd,'lateral']}];why.push('4 días con prioridad en glúteo y piernas: pierna el primer y el último día, y tren superior en los dos del medio.')}
  else if(d===4){days=[PT,EB,{key:'PI',name:'Pierna y abdomen',ex:[s.sq,s.hinge,s.uni,s.glute,s.ham,gym?'extcuad':s.sq2,s.calf,'plancha']},{key:'HB',name:'Hombro y brazos',ex:[s.ohp,s.delt,s.rear,s.bi,s.tri,s.bi2,'lateral']}];why.push('4 días: pecho y tríceps, espalda y bíceps, pierna, y hombro con brazos. Los brazos se trabajan 2 veces por semana.')}
  else{days=[{key:'P1',name:'Pierna: cuádriceps y glúteo',ex:[s.sq,s.sq2,s.uni,gym?'extcuad':s.uni2,s.glute,s.calf,'plancha']},PT,EB,{key:'HA',name:'Hombro y antebrazo',ex:[s.ohp,s.delt,s.rear,s.bi2,'antebrazo',s.abs1,'lateral']},{key:'P2',name:'Pierna: femoral y glúteo, y brazos',ex:[s.hinge,s.ham,s.glute,s.abd,s.calf,s.tri2,s.bi,s.abs2]}];why.push('5 días: pierna, pecho y tríceps, espalda y bíceps, hombro y antebrazo, y otro día de pierna con brazos. La pierna, el grupo más grande, va 2 veces.')}
  why.push('Un grupo por día: con las mismas series por semana, entrenar cada músculo 1 o 2 veces da un crecimiento parecido; lo que más pesa es el total de series. Por eso el grupo principal de cada día lleva unas 10 a 12 series.');
 }
 else if(sp==='completo'){const n=Math.min(d,5);days=[0,1,2,3,4].slice(0,n).map(k=>{const b=FB[k%3];return{...b,key:'ABCDE'[k],name:'Cuerpo completo '+'ABCDE'[k],ex:[...b.ex]}});if(n<=2)days=days.map((x,k)=>k===1?{...x,ex:[...FB[1].ex,s.glute]}:x);why.push(`${n} días de cuerpo completo: cada músculo se trabaja varias veces por semana con pocas series cada vez.`)}
 else if(d<=2){days=[{key:'A',name:'Cuerpo completo A',ex:[s.sq,s.hinge,s.push,s.pull,s.ohp,'plancha']},{key:'B',name:'Cuerpo completo B',ex:[s.glute,s.uni,s.pull2,s.push2,s.bi,s.tri,'lateral']}];why.push('2 días: cuerpo completo A y B, con 3 series desde el inicio para llegar al mínimo de trabajo por semana.')}
 else if(d===3){days=[{key:'A',name:'Cuerpo completo A',ex:[s.sq,s.push,s.pull,s.ham,s.delt,s.tri,'plancha']},{key:'B',name:'Cuerpo completo B',ex:[s.hinge,s.pull2,s.push2,s.uni,s.bi,s.tri]},{key:'C',name:'Cuerpo completo C',ex:[s.glute,s.sq2,s.ohp,s.row2,s.rear,'lateral']}];why.push('3 días: tres sesiones de cuerpo completo distintas (A, B y C). Cada músculo se trabaja 2 o 3 veces por semana.')}
 else if(d===4){days=[{key:'I1',name:'Tren inferior 1',ex:[s.sq,s.hinge,s.uni,s.ham,s.calf,'plancha']},{key:'S1',name:'Tren superior 1',ex:[s.push,s.pull,s.ohp,s.pull2,s.bi,s.tri]},{key:'S2',name:'Tren superior 2',ex:[s.push2,s.row2,s.delt,s.rear,s.bi2,s.tri2]},{key:'I2',name:'Tren inferior 2',ex:[s.glute,s.sq2,s.uni2,gym?'rumano':'puente',s.abd,'lateral']}];why.push('4 días: dos de tren inferior y dos de superior. Cada músculo se trabaja 2 veces por semana.')}
 else{days=[{key:'S1',name:'Tren superior',ex:[s.push,s.pull,s.ohp,s.pull2,s.bi,s.tri]},{key:'I1',name:'Tren inferior',ex:[s.sq,s.hinge,s.uni,s.ham,s.calf,'plancha']},{key:'EM',name:'Empuje: pecho, hombro y tríceps',ex:[s.push2,s.pushB,s.delt,s.tri,s.tri2,'lateral']},{key:'TR',name:'Tracción: espalda y bíceps',ex:[s.pull2,s.row2,s.rear,s.bi,s.bi2,'deadbug']},{key:'PG',name:'Pierna y glúteo',ex:[s.glute,s.sq2,s.uni2,gym?'rumano':'puente',s.abd,s.calf]}];why.push('5 días: superior, inferior, empuje, tracción y pierna. Así cada músculo se trabaja 2 veces por semana, que da más crecimiento que una sola vez.')}
 for(let r=0;r<Math.max(0,d0-d);r++)days.push({key:'RM'+(r+1),name:'Recuperación: movilidad y cardio suave',ex:['deadbug','birddog','extension','escapulas','pared','equilibrio']});
 const isLow=x=>/inferior|pierna|completo/i.test(x.name),isUp=x=>/superior|empuje|tracción|pecho|espalda|hombro|brazos|completo/i.test(x.name),isPush=x=>/superior|empuje|pecho|hombro|completo/i.test(x.name),isPull=x=>/superior|tracción|espalda|completo/i.test(x.name);
 let zs=(p.zone||ZONES[0]).split(', ').filter(z=>z&&z!==ZONES[0]);if(zs.length>2){zs=[];why.push('Marcaste más de 2 zonas a priorizar, así que el plan trabaja todo por igual. Elige 1 o 2 en Perfil para enfocarte.')}
 const front=(x,k)=>{x.ex=[k,...x.ex.filter(y=>y!==k)]},KEEP=['extension','pared','equilibrio','rotext','escapulas'];
 const swapAdd=(x,k,grps)=>{if(!EX[k]||x.ex.includes(k))return;const cores=x.ex.filter(y=>EX[y]?.pat==='Core');
  const RK={Pantorrilla:0,Antebrazo:1,Aductores:2,Glúteo:2,Hombro:3,Brazo:4,Isquiotibiales:5,'Cuádriceps':5,Core:6};let bj=-1,bs=99;
  x.ex.forEach((y,j)=>{if(isMain(y)||KEEP.includes(y)||grps.includes(grpOf(y)))return;if(EX[y]?.pat==='Core'&&(cores.length<2||grps.includes('Abdomen')))return;const sc=RK[EX[y]?.pat]??7;if(sc<bs||(sc===bs&&j>bj)){bs=sc;bj=j}});
  if(bj>=0)x.ex[bj]=k};
 if(zs.includes('Glúteo y piernas')){const G=['Pierna','Glúteo'];days.filter(isLow).forEach(x=>{front(x,s.glute);swapAdd(x,s.abd==='puente'&&s.glute==='puente'?'escalon':s.abd,G)});why.push('Prioridad glúteo y piernas: el glúteo va primero en cada día de pierna, cuando hay más energía, y gana un ejercicio en lugar de otro menos importante. La sesión dura lo mismo.')}
 if(zs.includes('Espalda y postura')){const G=['Espalda','Otros'];days.filter(isPull).forEach(x=>swapAdd(x,x.ex.includes(s.rear)?s.row2:s.rear,G));if(!days[0].ex.includes('extension'))swapAdd(days[0],'extension',G);why.push('Prioridad espalda: más trabajo de espalda alta, en lugar de un ejercicio menos importante.')}
 if(zs.includes('Brazos')){const G=['Brazos'],AR=k=>k==='tri'?['tricepsmanc','triceps']:['curl','martillo','curlinc'];days.filter(isUp).forEach(x=>{const want=isPush(x)&&!isPull(x)?'tri':isPull(x)&&!isPush(x)?'bi':(x.ex.filter(y=>/tríceps|Tríceps/.test(EX[y]?.n||'')).length<=x.ex.filter(y=>/curl|Curl/.test(EX[y]?.n||'')).length?'tri':'bi');const k=AR(want).find(y=>!x.ex.includes(y)&&allowed(p.pid||'',y));if(k)swapAdd(x,k,G)});why.push('Prioridad brazos: un ejercicio de bíceps o tríceps en lugar de otro menos importante.')}
 if(zs.includes('Pecho y hombros')){const G=['Pecho','Hombro'];days.filter(isPush).forEach(x=>{if(x.ex.includes(s.push2))front(x,s.push2);swapAdd(x,x.ex.includes(s.delt)?s.fly:s.delt,G)});why.push('Prioridad pecho y hombros: el empuje va primero y gana un ejercicio en lugar de otro menos importante.')}
 if(zs.includes('Abdomen')){days.forEach(x=>{const c=x.ex.filter(k=>EX[k]?.pat==='Core');if(c.length<2)swapAdd(x,c.includes(s.abs1)?(c.includes('plancha')?'lateral':'plancha'):s.abs1,['Abdomen'])});why.push('Prioridad abdomen: un segundo ejercicio de abdomen cada día, en lugar de otro menos importante. Ojo: la grasa del abdomen no se quema con abdominales; baja con fuerza, cardio y comer un poco menos.')}
 if(I.postura||I.lumbar||age>=50){days[0].ex.push('extension');days[days.length-1].ex.push('pared');why.push('Espalda: extensiones y postura (mejora modesta según estudios).')}
 if(age>=65){days.forEach(x=>x.ex.push('equilibrio'));why.push('65 años o más: máquinas y versiones estables, y equilibrio en cada sesión, como pide la OMS.')}
 if(!age)why.push('Completa la edad en Perfil para afinar la rutina.');
 if(I.lumbar&&!LBS(p))why.push('Espalda baja con molestia leve: plan normal, sin peso muerto con barra. Moverse y entrenar suele ayudar; si el dolor sube, para y marca la molestia como fuerte.');
 if(I.codo)why.push('Codo o muñeca: brazos con poco peso y más repeticiones; si duele al agarrar, cambia el ejercicio.');
 if(I.cuello)why.push('Cuello: abdomen sin jalar la cabeza (crunch inverso, plancha).');
 if(LBS(p))why.push('Espalda baja: sin barra en la espalda ni peso muerto con barra; puente, prensa y core suave. Más carga después de que lo revise un médico.');
 if(I.rodilla)why.push('Rodillas: sin zancadas, búlgara ni escalón al inicio; cardio en elíptica o bicicleta.');
 if(I.hombro&&shSt(p)==='no')why.push('Hombro: sin ejercicios que lo carguen hasta registrar lo que autorizó el médico o fisioterapeuta; se cambian por versiones seguras.');
 if(I.hombro&&shSt(p)==='limite'){days.filter(isUp).slice(0,2).forEach(x=>x.ex.push('rotext'));why.push('Hombro autorizado con límite: solo ejercicios livianos con el brazo por debajo de la altura del hombro (remos, rotación externa con banda, brazos). Nada por encima de la cabeza ni fondos. Si duele, se para.')}
 const mus=quiereMus(g),big=risk?'10 a 15 repeticiones':fz?(age<50?`4 a 6 repeticiones (las primeras ${v>=1?2:6} semanas, 6 a 8)`:'6 a 8 repeticiones'):'8 a 12 repeticiones';
 why.push(`Series y repeticiones según tu edad, meta y experiencia: ejercicios grandes de ${big} con ${fz&&!risk?'2 minutos':'90 segundos'} de descanso, y los más pequeños ${risk?'de 10 a 15':mus?'de 8 a 12 (hombro, pantorrilla y abdomen, hasta 15)':fz?'con las mismas repeticiones en brazos, cuádriceps y femoral, y de 10 a 15 en hombro, pantorrilla y abdomen,':'de 10 a 15'} con 1 minuto. Si necesitas más, toca +15 en el descanso.`);
 const ser=mus&&!risk&&!muchos(p)?(v===0?'3 series por ejercicio las primeras 6 semanas, mientras aprendes, y después 4':'4 series por ejercicio')+', porque para ganar músculo cuenta el total de la semana; planchas, postura y equilibrio llevan 3':!risk&&!fz&&v>=1&&(d<=4||sp==='grupos')?'3 series por ejercicio, y 4 en los ejercicios grandes después de las primeras 3 semanas':'Siempre 3 series por ejercicio';
 why.push(`${ser}, ${risk||v===0?'dejando 2 o 3 repeticiones de reserva; las primeras semanas, con poco peso para aprender la técnica':'terminando a 1 o 2 repeticiones del fallo'}.`);
 why.push('Todas las metas se entrenan con fuerza para ganar músculo; para bajar grasa, el cardio y la comida suman, pero los ejercicios son los mismos.');
 if(gym)why.push('Se eligen versiones con más evidencia para crecer: curl femoral sentado, tríceps con el brazo arriba y ejercicios con buen estiramiento del músculo.');
 days.forEach(x=>{x.ex=fixL(p,x.ex);if(casa)x.ex=x.ex.filter(k=>!/Máquina|Polea|Barra fija/.test(EX[k]?.eq||''));if(!x.ex.some(k=>EX[k]?.pat==='Core'))x.ex.push(casa?'crunch':'plancha')});
 why.push(`Cada sesión lleva al menos un ejercicio de abdomen. ${mus&&!risk&&!muchos(p)?'Con 4 series por ejercicio, una sesión dura de 1 hora a 1 hora y cuarto de fuerza, más 20 minutos de cardio: en total, unas 1 hora y 20 a 1 hora y 35':'Con 3 series por ejercicio, una sesión dura de 55 minutos a 1 hora y 10 de fuerza, más 20 minutos de cardio: en total, de 1 hora y cuarto a 1 hora y media'}. Con 1 hora y cuarto o menos, el cardio baja a 10 minutos; si aún no alcanza, se quitan ejercicios del final, nunca series.`);
 schedule(p,days);
 return{days,why,cardio:cardioPlan(p)};
}
function schedule(p,days){const L=wdList(p);days.forEach((x,i)=>{x.wd=L.length?L[i%L.length]:undefined});return days}
function cardioPlan(p){const I=p.inj||{},age=+p.age||0,low=I.rodilla||age>=50||p.place==='Casa';const fat=/grasa|Tonificar/.test(p.goal);
 const what=I.rodilla?'elíptica o bicicleta':low?'caminata rápida, elíptica o bicicleta':'caminata rápida, elíptica, bicicleta o trote suave';
 const n=Math.max(2,wdList(p).length||+p.days||3),ns=Math.min(5,n),after=20*ns,rest=Math.max(0,7-n),left=Math.max(0,150-after),per=rest?Math.ceil(left/rest/5)*5:0;
 const plan=`20 minutos de ${what} al final de cada sesión de fuerza suman ${after} minutos.`+(left>0?(rest?` Para llegar a 150, camina unos ${per} minutos en cada uno de tus ${rest} días sin gimnasio.`:` Para llegar a 150, alarga el cardio a ${Math.ceil(150/ns/5)*5} minutos por sesión.`):' Con eso ya llegas al mínimo de 150.');
 return{min:150,max:300,txt:plan+(fat?' Para bajar grasa, cuando te sientas bien ve subiendo hacia 300 minutos por semana.':'')}}
function migrate(p){if(p.cdays)return p.cdays.map(d=>({...d,ex:[...new Set(d.ex)]}));if(p.A)return[{key:'A',name:'Día A',ex:p.A},{key:'B',name:'Día B',ex:p.B||[]}];return plan(p).days}
function routine(pid){const p=prof(pid);if(p.custom)return{days:schedule(p,migrate(p).map(d=>({...d}))),why:['Rutina cargada por ti.'],cardio:cardioPlan(p)};return plan(p)}
const LOWER=['Sentadilla','Pierna a una pierna','Bisagra de cadera','Glúteo','Cuádriceps','Isquiotibiales','Aductores','Pantorrilla'],UPPER=['Empuje','Tracción','Hombro','Brazo','Antebrazo'];
function groups(ex){const g=new Set();ex.forEach(x=>{const pt=EX[x]?.pat;if(LOWER.includes(pt))g.add('pierna');if(UPPER.includes(pt))g.add('tren superior')});return g}
function restWarn(pid,key){const s=S.sessions.filter(x=>x.pid===pid).sort((a,b)=>b.ts-a.ts)[0];if(!s)return null;const dd=daysBetween(s.date,today());if(dd>1)return null;
 const a=groups(s.items.map(i=>i.ex)),b=groups(dayOf(pid,key).ex),both=[...a].filter(x=>b.has(x));if(!both.length)return null;
 const alt=routine(pid).days.find(d=>![...groups(d.ex)].some(x=>a.has(x)));return{when:dd===0?'Hoy ya':'Ayer',what:both.join(' y '),alt}}
function dayOf(pid,key){const D=routine(pid).days;return D.find(d=>d.key===key)||D[0]||{key:'',name:'',ex:[]}}
function mergeCex(){for(const p of Object.values(S.profiles))Object.assign(EX,p.cex||{})}

// ---- guardar (Supabase) ----
let uid=null,loadBad=false;
// busy: guardados pendientes. Borrar los espera, para que un guardado tardío no reviva la sesión.
let busy=Promise.resolve();
function put(id,obj){const p=putNow(id,obj);busy=Promise.allSettled([busy,p]);return p}
let rev=0; // cambia con cada guardado o borrado: una lectura empezada antes ya no vale
const del=async key=>{if(off)throw new Error('sin conexión');rev++;await remove(uid,key);copiaFila(key,null);Q.delete(key);LS.del(qk(key))};
// Copia en el celular (localStorage, por cuenta). Si el navegador no la permite, la app sigue como antes.
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}},keys(p){try{return Object.keys(localStorage).filter(k=>k.startsWith(p))}catch(e){return[]}}};
// Copia de lo último leído, para abrir la app sin internet. Es de una sola cuenta por celular y se borra al salir.
let off=false; // true: se está viendo la copia, falta hablar con el servidor
const CK='gym_c',copia=()=>{const c=LS.get(CK);return c&&c.uid&&Array.isArray(c.rows)&&c.rows.length?c:null};
// Si ya no cabe, se borra: mejor no tener copia que mostrar una vieja como si fuera la actual.
const guardaCopia=rows=>{if(!rows.length)return;try{localStorage.setItem(CK,JSON.stringify({uid,rows}))}catch(e){LS.del(CK)}};
const copiaFila=(key,data)=>{const c=copia();if(!c||c.uid!==uid)return;const rows=c.rows.filter(r=>r.key!==key);if(data)rows.push({key,data});guardaCopia(rows)};
const conTope=(pr,ms=10000)=>Promise.race([pr,new Promise((_,no)=>setTimeout(()=>no(new Error('sin respuesta')),ms))]);
// Q: lo que falta enviar a Supabase. Se anota antes de enviar y se borra al confirmarse; lo pendiente se reintenta al abrir, al volver a la app y al recuperar la conexión.
const Q=new Map(),qk=k=>`gym_q|${uid}|${k}`;
let sending=Promise.resolve();
// Un perfil pendiente lleva en _p solo lo que cambió: se aplica sobre lo que haya en el servidor, para no pisar cambios de otro celular.
const mix=(srv,o)=>{const{_p,...v}=o;return _p&&srv?{...srv,..._p}:v};
function putNow(key,obj){rev++;const v=JSON.stringify(obj);Q.set(key,v);LS.set(qk(key),obj);return flush()}
function flush(){return sending=sending.then(async()=>{
 if(!uid||!Q.size)return;let bad=0;
 for(const [k,v] of [...Q]){if(!Q.has(k))continue;
  try{let o=JSON.parse(v);o=mix(o._p?await loadOne(uid,k):null,o);await save(uid,k,o);copiaFila(k,o);if(Q.get(k)===v){Q.delete(k);LS.del(qk(k));if(o.type==='profile'&&S.profiles[o.pid])S.profiles[o.pid]=o}}catch(e){bad++}}
 $('#savestate').textContent=bad?'Sin conexión: quedó guardado en este celular y se envía solo cuando vuelva.':'Guardado'})}
async function loadData(){
 $('#savestate').textContent='Cargando tus datos…';
 const rows=await conTope(loadAll(),copia()?5000:30000);guardaCopia(rows);take(rows);
 $('#savestate').textContent='Tus datos son privados: solo tú los ves';
 if(Q.size)flush();
}
let leido=0,dia=today();
function take(rows){
 leido=Date.now();
 const n={profiles:{},sessions:[],reop:[],measures:[],aer:[]};
 for(const k of LS.keys(qk('')))if(!Q.has(k.slice(qk('').length))){const v=LS.get(k);if(v)Q.set(k.slice(qk('').length),JSON.stringify(v))}
 const all=new Map(rows.map(r=>[r.key,r.data]));for(const [k,v] of Q)all.set(k,mix(all.get(k),JSON.parse(v)));
 all.forEach(v=>{if(!v)return;
  if(v.type==='profile')n.profiles[v.pid]=v;else if(v.type==='session')(v.open?n.reop:n.sessions).push(v);else if(v.type==='measure')n.measures.push(['cintura','cadera','brazo','muslo','peso'].reduce((m,k)=>(typeof m[k]==='string'?{...m,[k]:num(m[k])}:m),v));else if(v.type==='aer')n.aer.push(v)});
 S=n;const L=ids();if(!L.includes(who))who=L[0]||'';if(draft&&!L.includes(draft.pid))draft=null;
}
// Al volver a la app sin haberla cerrado: relee los datos (pudo guardarse algo en otro celular) y pone la fecha de hoy.
let sucio=false; // hay un formulario a medio llenar: no se redibuja para no borrarlo
async function refresh(){
 if(!uid||loadBad||loading)return;
 if(off)return start();
 await flush();
 let nuevo=false;
 if(Date.now()-leido>10000){const r=rev,antes=JSON.stringify(S);try{const rows=await loadAll();if(r===rev&&!document.hidden){guardaCopia(rows);take(rows);nuevo=JSON.stringify(S)!==antes}}catch(e){}}
 if((nuevo||dia!==today())&&!sucio&&!document.querySelector('dialog[open]'))render();
}
// ---- progresión ----
// Una sesión sin peso anotado no cuenta en un ejercicio con carga si hay otras con peso: taparía el último peso real.
const conKg=it=>it.sets.some(x=>+x.w>0);
// Ejercicios que se hacen bien sin peso (glúteo, zancadas, dominadas…): no se pide; quien quiera toca + Agregar peso. Los de tiempo (plancha) nunca lo piden.
const optKg=e=>!e.t&&/corporal o (mancuerna|disco|tobillera)|solo tu peso|^Barra fija$|^Paralelas|^Escalón/.test(e.eq||'')&&(e.inc>0||/disco|tobillera/.test(e.eq));
const sinKg=e=>!!e.t||!e.inc||optKg(e);
// Si la ficha muestra el peso: it.kg es lo que eligió la persona; si no eligió, sale cuando ya hay peso anotado.
const verKg=it=>{const e=EX[it.ex];return !sinKg(e)||(it.kg??conKg(it))};
function cuenta(pid,ex){const e=EX[ex],kg=e&&e.inc>0&&!e.t&&S.sessions.some(s=>s.pid===pid&&s.items.some(it=>it.ex===ex&&conKg(it)));return it=>!kg||conKg(it)}
function lastFor(pid,ex,n=2){const ok=EX[ex]&&sinKg(EX[ex])?()=>true:cuenta(pid,ex);return S.sessions.filter(s=>s.pid===pid).sort((a,b)=>b.ts-a.ts).map(s=>({s,it:s.items.find(i=>i.ex===ex)})).filter(x=>x.it&&x.it.sets.length&&ok(x.it)).slice(0,n)}
// Series que tenía el ejercicio ese día (it.n). Las sesiones viejas no lo traen: se toman las de la dosis, máximo 3.
const planN=(e,it)=>it.n||Math.min(3,e.ns||3);
function evalIt(e,it){const full=it.sets.length>=planN(e,it);const reps=it.sets.map(x=>+x.r||0);const tope=reps.every(r=>r>=e.hi),top=full&&tope;const low=reps.some(r=>r<e.lo);const hard=it.sets.filter(x=>x.f==='dificil').length;return{top,tope,full,low,hard,w:Math.max(...it.sets.map(x=>+x.w||0))}}
function suggest(pid,ex){
 const e=E(pid,ex),L=lastFor(pid,ex),u=e.t?'s':'reps';
 if(!L.length&&sinKg(e))return{w:'',txt:`Primera vez: hazlo sin peso y con buena técnica. Meta ${e.lo} a ${e.hi} ${u}.`};
 if(!L.length)return{w:'',txt:`Primera vez: empieza liviano y sube hasta que la última serie se sienta justa. Meta ${e.lo} a ${e.hi} ${u}.`};
 const a=evalIt(e,L[0].it),kgs=L[0].it.sets.map(x=>+x.w||0),pir=a.w>0&&new Set(kgs).size>1,cuesta=(v,it)=>v.hard>1||(v.low&&new Set(it.sets.map(x=>+x.w||0)).size<2);
 if(L[0].it.pain)return{w:a.w,txt:'La última vez marcaste molestia: mantén el peso o usa la versión más suave, y consulta si sigue.',pain:1};
 if(a.top&&a.hard===0){
  if(e.t)return{w:a.w,txt:`Completaste ${e.hi} s: sube ${e.inc} s o pasa a una versión más difícil.`};
  if(!e.inc){const nx=e.next?` Cuando lo domines, puedes pasar a ${EX[e.next].n.toLowerCase()}.`:'';return{w:a.w,txt:`Llegaste al tope de ${e.hi} reps: hazlo más lento o con una pausa abajo.${nx}`}}
  if(optKg(e)&&!(a.w>0))return{w:0,txt:`Llegaste al tope de ${e.hi} reps sin peso: hazlo más lento o, si quieres, agrega ${e.inc} kg.`};
  return{up:1,pir,inc:e.inc,w:+(a.w+e.inc).toFixed(1),txt:`Llegaste al tope con margen: sube a ${+(a.w+e.inc).toFixed(1)} kg y vuelve a ${e.lo} reps.`};
 }
 if(L.length>1){const b=evalIt(e,L[1].it);if(cuesta(a,L[0].it)&&cuesta(b,L[1].it)&&a.w>0){const nw=Math.round(a.w*0.9*2)/2;if(nw>=a.w)return{w:a.w,txt:`Dos sesiones costando mucho: sigue con ${a.w} kg y haz solo las repeticiones que te salgan con buena técnica.`};return{w:nw,txt:`Dos sesiones costando mucho: ${pir?'te bajé un poco cada serie':'baja a '+nw+' kg'} y vuelve a subir de a poco.`}}}
 if(a.tope&&!a.full)return{w:a.w,txt:`La última vez hiciste ${L[0].it.sets.length} de ${planN(e,L[0].it)} series: ${a.w?'mantén '+a.w+' kg y ':''}completa todas antes de subir.`};
 if(pir)return{w:a.w,txt:`Te dejé los pesos de la última vez, serie por serie: ${kgs.join(', ')} kg. Cuando una serie te salga fácil, súbele a esa.`};
 return{w:a.w,txt:`${a.w?'Mantén '+a.w+' kg y busca':sinKg(e)?'Busca':'Mantén la carga y busca'} más ${u}, hasta ${e.hi} en todas las series.`};
}
function canAdvance(pid,ex){
 const e=E(pid,ex);if(!e.next)return false;const p=prof(pid);
 if(!(p.tech||{})[ex])return false;
 const L=lastFor(pid,ex,2);if(L.length<2)return false;
 if(!L.every(x=>{const a=evalIt(e,x.it);return a.top&&!x.it.pain}))return false;
 const first=S.sessions.filter(s=>s.pid===pid&&s.items.some(i=>i.ex===ex)).sort((a,b)=>a.ts-b.ts)[0];
 return daysBetween(first.date,today())>=42;
}
const shSt=p=>p.shSt||(p.shAuth?'si':'no');
function allowed(pid,ex){const p=prof(pid),e=EX[ex]||ST[ex]||{};if(e.lb&&LBS(p))return false;if(e.el&&p.inj&&p.inj.codo)return false;if(p.inj.hombro&&e.sh){const st=shSt(p);if(st==='si')return true;if(st==='limite')return !!e.shl;return false}return true}

// ---- vistas ----
const TABS={hoy:'Hoy',prog:'Progreso',med:'Medidas',perfil:'Perfil'};
const IC=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON={hoy:IC('<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>'),prog:IC('<path d="M4 19V5M4 19h16M8 15l4-5 3 3 5-6"/>'),med:IC('<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>'),perfil:IC('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>')};
function render(){
 sucio=false;dia=today();
 mergeCex();
 $('#who').innerHTML=ids().map(k=>{const nm=prof(k).name||'Nuevo';return `<button data-who="${k}" aria-pressed="${k===who}"><span class="av">${esc(nm.trim()[0]||'?').toUpperCase()}</span>${esc(nm)}</button>`}).join('')+(ids().length?`<button data-act="newperson">+ Persona</button>`:'');
 $('#tabs').innerHTML=Object.entries(TABS).map(([k,v])=>`<button data-tab="${k}" aria-pressed="${k===tab}">${ICON[k]}${v}</button>`).join('');
 const V={hoy:vHoy,prog:()=>vProg()+vHist(),med:vMed,perfil:()=>vPerfil()+`<details class="card"><summary><b>Ejercicios y técnica</b></summary>${vLib()}</details>`}[tab]||vHoy;
 if(!ids().length){$('#view').innerHTML=vNuevo();return}
 if(!S.profiles[who])who=ids()[0];
 const _o=$('#pager'),_st=_o?_o.scrollTop:null,_sh=$('.sheet.idx'),_ss=_sh?_sh.scrollTop:0;
 $('#view').innerHTML=V();
 if(_ss){const sh=$('.sheet.idx');if(sh)sh.scrollTop=_ss}
 {const pg=$('#pager'),R_=document.documentElement;R_.classList.toggle('focusing',!!pg);R_.classList.toggle('snapy',!pg&&!!$('#snapy'));markEx();if(pg&&draft&&draft.g){if(_st!==null)pg.scrollTop=_st;else{const el=pg.children[draft.g.p];if(el)pg.scrollTop=el.offsetTop}}}
 if(tab==='prog')drawCharts();
 keep();
}
function vNuevo(){
 return `<section class="empty"><svg viewBox="0 0 240 150" class="emptyart" aria-hidden="true"><circle cx="120" cy="78" r="62" fill="var(--accsoft)"/><rect x="58" y="70" width="124" height="14" rx="7" fill="var(--ink)"/><rect x="50" y="52" width="16" height="50" rx="6" fill="var(--acc)"/><rect x="34" y="60" width="14" height="34" rx="6" fill="var(--acc)"/><rect x="174" y="52" width="16" height="50" rx="6" fill="var(--acc)"/><rect x="192" y="60" width="14" height="34" rx="6" fill="var(--acc)"/></svg>
 <h2>Tu rutina, hecha para ti</h2><p>Responde 7 preguntas rápidas y la app arma tu plan de la semana, con fotos de cada ejercicio y el peso sugerido.</p><button class="pri big2" data-act="newperson">Crear mi perfil</button></section>`;
}
function alerts(p){
 let h='';
 if(p.inj.hombro)h+=`<div class="warn"><b>Hombro:</b> todo trabajo del hombro lesionado depende de lo que autorice el médico o fisioterapeuta. ${shSt(p)==='si'?'Autorizado'+(p.shNote?': '+esc(p.shNote):'.'):shSt(p)==='limite'?'Autorizado con límite: ejercicios livianos, brazo por debajo del hombro, y se para si duele.'+(p.shNote?' Nota: '+esc(p.shNote):''):'Mientras no esté registrada la autorización, la rutina no carga el hombro.'}</div>`;
 if(LBS(p)&&!p.flagsChecked)h+=`<div class="warn">Marcaste espalda baja: revisa las señales de alarma en Perfil antes de cargar peso.</div>`;
 if(LBS(p)&&(p.flags||[]).some(Boolean))h+=`<div class="warn"><b>Consulta al médico antes de entrenar.</b> Marcaste una señal de alarma en el perfil. Mientras tanto, solo caminata suave si el médico la permite.</div>`;
 if(p.cond)h+=`<div class="warn">Registraste una condición de salud. Confirma con tu médico que puedes hacer entrenamiento de fuerza.</div>`;
 return h;
}
function nextDay(pid){const D=routine(pid).days;const s=S.sessions.filter(x=>x.pid===pid).sort((a,b)=>b.ts-a.ts)[0];const i=s?D.findIndex(d=>d.key===s.day):-1;return (D[(i+1)%D.length]||D[0]||{key:'A'}).key}
function weekMin(pid){const t=today();return S.aer.filter(a=>a.pid===pid&&daysBetween(a.date,t)<7&&daysBetween(a.date,t)>=0).reduce((s,a)=>s+(+a.min||0),0)}
// Cardio de una sesión: un solo registro por sesión y fecha (a.day), que suma al total semanal. Desmarcar lo deja en 0.
const cardRec=(day,date)=>S.aer.find(a=>a.pid===who&&a.day===day&&a.date===date);
const cardDone=(day,date)=>+(cardRec(day,date)||{}).min||0;
const cardToday=()=>S.aer.filter(a=>a.pid===who&&a.day&&a.date===today()).reduce((s,a)=>s+(+a.min||0),0);
function setCard(day,date,min){let o=cardRec(day,date);if(o)o.min=min;else{if(!min)return;const ts=Date.now();o={type:'aer',pid:who,date,ts,min,day};S.aer.push(o)}put('a_'+o.ts,o)}
const cardGoal=()=>draft.cmin||cardMin(+prof(who).tmin||0);
// La página del cardio va entre el último ejercicio y el resumen; sobra si la rutina propia ya trae un ejercicio de cardio.
const hasCard=()=>!draft.items.some(it=>EX[it.ex]?.cardio);
const sumP=()=>draft.items.length+(hasCard()?2:1);
const pageLab=k=>{const n=draft.items.length;return k===0?'Calentamiento':k<=n?`Ejercicio ${k} de ${n}`:k<sumP()?'Cardio':'Resumen'};
function cardCard(){
 const p=prof(who),casa=p.place==='Casa',d=cardDone(draft.day,draft.date),m=d||cardGoal(),man=S.aer.filter(a=>a.pid===who&&!a.day&&a.date===draft.date).reduce((s,a)=>s+(+a.min||0),0);
 return `<article class="card ex${d?' fin':''}">${casa?`<div class="fig"><img class="on" data-act="zoom" data-t="Marcha en el sitio" alt="Marcha en el sitio, inicio" loading="lazy" src="${stImg('my_marcha',0)}"><img data-act="zoom" data-t="Marcha en el sitio" alt="Marcha en el sitio, final" loading="lazy" src="${stImg('my_marcha',1)}"><div class="figtabs"><button data-act="fig" data-n="0" aria-pressed="true">Inicio</button><button data-act="fig" data-n="1" aria-pressed="false">Final</button></div></div>`:pics('eliptica')}<div class="exhead"><div><h3>Cardio: ${casa?'caminata rápida o marcha en el sitio':'elíptica'}</h3><div class="meta">${m} minutos, a un ritmo en el que puedas hablar pero no cantar</div></div><span class="count${d?' ok':''}">${d?'✓':m+' min'}</span></div>
 ${casa?'':`<p class="small">Si está ocupada: ${p.inj?.rodilla?'bicicleta':'bicicleta o caminata rápida'}.</p>`}
 ${d?`<p class="okmsg">${d} min sumados a tu semana.</p>`:`<div class="step" style="margin-top:12px;margin-bottom:12px"><button data-act="cardst" data-d="-5" aria-label="Menos minutos">−</button><span>${m}<small> min</small></span><button data-act="cardst" data-d="5" aria-label="Más minutos">+</button></div>`}
 <p class="small">Llevas ${weekMin(who)} de 150 min en los últimos 7 días.${man&&!d?` Hoy ya anotaste ${man} min a mano: si son estos mismos, no los marques aquí.`:''}</p></article>`;
}
function weekSessions(pid){const t=today();return S.sessions.filter(a=>a.pid===pid&&daysBetween(a.date,t)<7&&daysBetween(a.date,t)>=0).length}
function toast(t){let el=document.getElementById('toast');if(!t){if(el)el.classList.remove('on');return}if(!el){el=document.createElement('div');el.id='toast';el.className='toast';el.setAttribute('role','status');document.body.appendChild(el)}el.innerHTML=`<span aria-hidden="true">✓</span>${esc(t)}`;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('on'),2600)}
let flash='',editDay=null,addGrp='Pecho';
const GRPS=['Pecho','Espalda','Hombro','Bíceps','Tríceps','Pierna','Glúteo','Abdomen','Otros'];let swapX=null,altOpen=null;
function grpOf(x){const e=EX[x]||{},pt=e.pat;if(e.g)return e.g;if(x==='hombro'||pt==='Hombro')return 'Hombro';if(pt==='Empuje')return 'Pecho';if(pt==='Tracción')return 'Espalda';if(pt==='Glúteo'||x==='puente')return 'Glúteo';if(LOWER.includes(pt))return 'Pierna';if(pt==='Brazo'||pt==='Antebrazo')return 'Brazos';if(pt==='Core')return 'Abdomen';return 'Otros'}
function evalR(pid){const p=prof(pid),D=routine(pid).days,L=[],G={Pecho:0,Espalda:0,Pierna:0,Hombro:0,Brazos:0};
 D.forEach(d=>d.ex.filter(x=>EX[x]&&allowed(pid,x)).forEach(x=>{let g=grpOf(x);if(g==='Glúteo')g='Pierna';if(g in G)G[g]+=dose(pid,x).sets}));
 ['Pecho','Espalda','Pierna'].forEach(g=>{const v=G[g];if(v<10)L.push(['low',`${g}: ${v} series por semana. Para ganar músculo se recomiendan de 10 a 20.`]);else if(v>25)L.push(['low',`${g}: ${v} series por semana, muchas; puede costar recuperarse.`]);else L.push(['ok',`${g}: ${v} series por semana.`])});
 ['Hombro','Brazos'].forEach(g=>{const v=G[g];L.push([v<6?'low':'ok',`${g}: ${v} series directas${v<6?'; con 6 o más crecen mejor, aparte de lo que trabajan en los press y remos':''}.`])});
 D.forEach(d=>{const ex=d.ex.filter(x=>EX[x]&&allowed(pid,x));if(!ex.length){L.push(['low',`${d.name}: sin ejercicios.`]);return}
  if(!ex.some(x=>EX[x].pat==='Core'))L.push(['low',`${d.name}: sin abdomen.`]);
  const m=sessMin(pid,ex)+20;if(m>95)L.push(['low',`${d.name}: unos ${m} min con el cardio, más de 1 h 30.`]);
  if(ex.length>9)L.push(['low',`${d.name}: ${ex.length} ejercicios; con 6 a 8 bien hechos basta.`]);});
 const ord=D.filter(d=>d.wd!==undefined).sort((a,b)=>((a.wd+6)%7)-((b.wd+6)%7));
 for(let j=1;j<ord.length;j++){const a=ord[j-1],b=ord[j];if(((b.wd+6)%7)-((a.wd+6)%7)!==1)continue;['Pecho','Espalda','Pierna'].forEach(g=>{const n=d=>d.ex.filter(x=>EX[x]&&grpOf(x)===g||(g==='Pierna'&&grpOf(x)==='Glúteo')).length;if(n(a)>=3&&n(b)>=3)L.push(['low',`${g} fuerte en las sesiones ${[D.indexOf(a)+1,D.indexOf(b)+1].sort((x,y)=>x-y).join(' y ')}: si las haces en días seguidos, ese grupo no descansa. Deja un día en medio.`])})}
 return L}
function vEval(pid){const L=evalR(pid),bad=L.filter(x=>x[0]!=='ok').length;
 return `<section class="card evalc"><h3>${bad?`Tu rutina: ${bad} ${bad===1?'cosa':'cosas'} por mejorar`:'Tu rutina está bien armada'}</h3>${L.map(([k,t])=>`<p class="ev ${k}"><span aria-hidden="true">${k==='ok'?'✓':'!'}</span>${t}</p>`).join('')}</section>`}
const TOPT=[[45,'45 min'],[60,'1 h'],[75,'1 h 15'],[0,'1 h 30']];
const isMain=x=>{const e=EX[x]||{};return COMP.includes(e.pat)&&e.inc>0&&!e.acc&&!['abductor','aductor','aperturas'].includes(x)};
function ssPairs(pid,ex){const t=+prof(pid).tmin||0,m={},U=prof(pid).ssu||{};ex.forEach(a=>{const b=U[a];if(b&&b!=='-'&&ex.includes(b)&&!m[a]&&!m[b]&&U[b]===a){m[a]=b;m[b]=a}});if(!t||t>60)return m;let i=0;const L=ex.filter(x=>!isMain(x)&&EX[x]?.pat!=='Core'&&EX[x]?.pat!=='Cardio'&&!U[x]);
 for(let k=0;k<L.length;k++){const a=L[k];if(m[a])continue;const b=L.slice(k+1).find(y=>!m[y]&&grpOf(y)!==grpOf(a));if(b){m[a]=b;m[b]=a}}return m}
const score=(w,r)=>(+w||0)>0?(+w)*(1+(+r||0)/30):(+r||0);
function bestBefore(pid,ex,kg){let b=0;S.sessions.filter(s=>s.pid===pid).forEach(s=>s.items.forEach(it=>{if(it.ex===ex)it.sets.forEach(x=>{if(!kg||+x.w>0)b=Math.max(b,score(x.w,x.r))})}));return b}
function markSet(it,x){x.done=true;x.f=x.f||'justo';const best=bestBefore(who,it.ex,+x.w>0);x.pr=best>0&&score(x.w,x.r)>Math.max(best,...it.sets.filter(y=>y!==x&&y.done).map(y=>score(y.w,y.r)))+1e-9;if(x.pr)toast(`¡Récord en ${EX[it.ex].n}! ${+x.w?x.w+' kg × ':''}${x.r}`)}
// Completar chulea lo que falte con lo que muestra la pantalla; tocarlo otra vez quita solo lo que chuleó Completar.
function completeAll(it){let w=0;it.sets.forEach(x=>{if(!x.done){if(!(+x.w>0)&&w)x.w=w;markSet(it,x);x.auto=true}w=+x.w||w});}
const faltaKg=it=>{const e=EX[it.ex];return e.inc>0&&verKg(it)&&!e.t&&exDone(it)&&!conKg(it)};
// El peso de una serie pasa a las siguientes sin hacer, hasta la primera que se haya cambiado aparte.
function setKg(it,j,v){const x=it.sets[j];x.w=v;if(j)x.own=true;for(const y of it.sets.slice(j+1)){if(y.own)break;if(!y.done)y.w=v}}
// Las repeticiones pasan igual que el peso. rc: copiada de otra serie, sin que la persona la haya escrito.
function copyR(it,j){const v=it.sets[j].r;for(const y of it.sets.slice(j+1)){if(y.ownR)break;if(!y.done){y.r=v;y.rc=true}}}
function setR(it,j,v){const x=it.sets[j];x.r=v;x.rc=false;if(j)x.ownR=true;copyR(it,j)}
// Con repeticiones copiadas y todas en el tope, la próxima vez subiría el peso: se avisa para que corrijan si hicieron menos.
const revisaR=it=>{const e=E(who,it.ex);return e.inc>0&&!e.t&&!it.pain&&exDone(it)&&conKg(it)&&it.sets.some(x=>x.rc)&&it.sets.every(x=>(+x.r||0)>=e.hi&&x.f!=='dificil')};
// Peso escrito después de completar: va a todas las series y se vuelve a revisar si hay récord.
function pesoTodas(it,v){it.sets.forEach(x=>{x.w=v;x.done=false});it.sets.forEach(x=>markSet(it,x))}
function uncomplete(it){const au=it.sets.filter(x=>x.done&&x.auto);(au.length?au:it.sets).forEach(x=>{x.done=false;x.auto=false;x.pr=false})}
function weekKey(ds){const d=pd(ds),k=(d.getDay()+6)%7;const m=new Date(d.getFullYear(),d.getMonth(),d.getDate()-k);return m.getFullYear()+'-'+String(m.getMonth()+1).padStart(2,'0')+'-'+String(m.getDate()).padStart(2,'0')}
function streak(pid){const W=new Set(S.sessions.filter(s=>s.pid===pid).map(s=>weekKey(s.date)));let n=0;const t=pd(today());for(let k=0;k<200;k++){const d=new Date(t.getFullYear(),t.getMonth(),t.getDate()-7*k);const key=weekKey(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'));if(W.has(key))n++;else if(k>0)break}return n}
let lastSum=null;
// Una sesión abierta otro día y todavía sin nada marcado es de hoy: cuenta desde que se empieza de verdad.
function hoyEs(){const d=draft;if(!d||d.from||hasDone(d)||d.date===today()||cardDone(d.day,d.date))return;d.date=today();d.start=d.tick=Date.now();d.act=0}
// ---- reabrir una sesión finalizada ----
const hasDone=(d=draft)=>!!d&&d.items.some(it=>it.sets.some(x=>x.done));
// ---- sesión en curso: se copia en el celular con cada cambio, para que salir, recargar o quedarse sin batería no la borre ----
// Una copia por perfil y sesión. Solo se guarda si la persona cambió algo (touch); at es la hora del último cambio.
const dk=(pid,day)=>`gym_d|${uid}|${pid}|${day}`,seen=new WeakMap();
function keep(){const d=draft;if(!d||!uid)return;if(d.open)tick(d);const s=JSON.stringify([d.items,d.note||'',d.cmin||0]);
 if(seen.has(d)&&seen.get(d)!==s){d.touch=true;d.at=Date.now()}seen.set(d,s);
 if(d.touch){if(routine(d.pid).days.some(x=>x.key===d.day))d.name=dayOf(d.pid,d.day).name;LS.set(dk(d.pid,d.day),d)}}
function stored(pid,day){const d=LS.get(dk(pid,day));if(!d||!Array.isArray(d.items))return null;
 d.items=d.items.filter(it=>EX[it.ex]&&Array.isArray(it.sets));
 if(!d.items.length||(d.from&&!S.reop.some(s=>s.pid===pid&&s.ts===d.from)))return null;
 return d}
const drop=d=>{if(d)LS.del(dk(d.pid,d.day))};
const inCourse=(pid,day)=>draft&&draft.pid===pid&&draft.day===day?draft:stored(pid,day);
const allStored=()=>LS.keys(`gym_d|${uid}|`).map(k=>{const [,,pid,...d]=k.split('|');return stored(pid,d.join('|'))}).filter(d=>d&&ids().includes(d.pid)).sort((a,b)=>(b.at||0)-(a.at||0));
const dName=d=>routine(d.pid).days.some(x=>x.key===d.day)?dayOf(d.pid,d.day).name:d.name||dayOf(d.pid,d.day).name;
// Si se retoma otro día, el tiempo va hasta el último cambio, no hasta hoy.
const dEnd=d=>d.date===today()?Date.now():d.at||Date.now();
// Duración: suma el tiempo entre un cambio y el siguiente. Una pausa de más de 30 min (o más larga que el cardio) no cuenta: la sesión quedó abierta.
const gapOf=(d,t)=>{const g=t-d.tick;return g>0&&g<=Math.max(30,(+d.cmin||20)+15)*60000?g:0};
function tick(d){if(!d||!d.start)return;const t=Date.now();if(!(d.tick>0)){d.act=Math.max(0,(d.at||d.start)-d.start);d.tick=d.at||d.start}d.act+=gapOf(d,t);d.tick=t}
const dMins=d=>{if(!d.start)return 0;tick(d);return Math.max(1,Math.round(d.act/60000))};
function restore(){if(draft)return;const L=allStored(),d=L.find(x=>x.date===today()&&x.open)||L.find(x=>x.pid===who&&x.date===today());if(!d)return;who=d.pid;draft=d;d.showIdx=false;if(!d.g||!(d.g.p>=0))d.g={p:0};d.g.p=Math.min(d.g.p,d.items.length+1)}
// Cambió el plan o el perfil: la sesión en curso se arma de nuevo, pero conserva los ejercicios que ya tienen series hechas.
function replan(){const d=draft&&draft.pid===who?draft:null;draft=null;if(!d)return;if(!hasDone(d)){drop(d);return}
 if(!routine(who).days.some(x=>x.key===d.day)){draft=d;return}
 const items=mkItems(who,d.day).map(pl=>{const o=d.items.find(x=>x.ex===pl.ex);return o?{...o,ss:pl.ss}:pl});
 d.items.forEach((it,k)=>{if(it.sets.some(x=>x.done)&&!items.some(x=>x.ex===it.ex))items.splice(Math.min(k,items.length),0,it)});
 draft={...d,items}}
function unsavedCards(){const L=allStored().filter(d=>d.pid===who&&!d.from&&hasDone(d));if(draft&&draft.pid===who&&!draft.from&&hasDone()&&!L.some(d=>d.day===draft.day))L.unshift(draft);
 return L.map(d=>`<section class="card reop"><div><b>Sesión sin terminar: ${esc(dName(d))}</b><div class="small">${esc(fmtD(d.date))} · ${nSer(d.items.map(it=>({sets:it.sets.filter(x=>x.done)})))}. Para que cuente, continúa y toca Guardar sesión al final.</div></div><button class="pri" data-act="open" data-day="${esc(d.day)}">Continuar</button></section>`).join('')}
function reopDraft(s){
 const plan=routine(s.pid).days.some(d=>d.key===s.day)?mkItems(s.pid,s.day):[],saved=s.items.filter(it=>EX[it.ex]);
 const back=(it,pl)=>({...(pl||{ex:it.ex,ss:'',n:it.n}),pain:!!it.pain,sets:[...it.sets.map(x=>({...x,done:true})),...(pl?pl.sets.slice(it.sets.length):[])]});
 const items=plan.map(pl=>{const it=saved.find(x=>x.ex===pl.ex);return it?back(it,pl):pl});
 saved.filter(it=>!plan.some(pl=>pl.ex===it.ex)).forEach(it=>items.push(back(it)));
 const k=items.findIndex(it=>!exDone(it));
 return{pid:s.pid,day:s.day,date:s.date,from:s.ts,note:s.note||'',items,open:true,g:{p:k<0?items.length+1:k+1}};
}
function reopen(ts){
 const s=S.sessions.find(x=>x.pid===who&&x.ts===ts);if(!s)return;
 if(hasDone()||hasDone(stored(who,s.day))){toast('Primero guarda la sesión que tienes en curso');return}
 S.sessions=S.sessions.filter(x=>x!==s);const o={...s,open:true};S.reop.push(o);put('s_'+ts,o);
 draft=reopDraft(o);lastSum=null;tab='hoy';render();window.scrollTo(0,0);toast('Sesión reabierta: tus pesos siguen ahí');
}
// ---- borrar una sesión (por ejemplo, una prueba) ----
const nSer=its=>{const n=its.reduce((a,it)=>a+it.sets.length,0);return n===1?'1 serie':n+' series'};
function delDlg(){let d=$('#deldlg');if(!d){d=document.createElement('dialog');d.id='deldlg';d.className='deldlg';document.body.appendChild(d)}return d}
function askDel(ts){
 const s=ts?[...S.sessions,...S.reop].find(x=>x.pid===who&&x.ts===ts):null;if(ts?!s:!draft)return;
 const d=delDlg();
 d.innerHTML=s?`<h2>¿Borrar esta sesión?</h2><p><b>${esc(dayOf(who,s.day).name||s.day)}</b> · ${esc(fmtD(s.date))} · ${nSer(s.items)}</p><p class="small">Se borran sus pesos y el cardio que marcaste en ella, y deja de contar en tu progreso, tus récords, los pesos sugeridos y la sesión que te toca. No se puede recuperar.</p>`
  :`<h2>${hasDone()?'¿Borrar lo que marcaste?':'¿Empezar de cero?'}</h2><p><b>${esc(dName(draft))}</b> · sin guardar</p><p class="small">La sesión vuelve a quedar sin empezar.</p>`;
 d.insertAdjacentHTML('beforeend',`<p class="small" id="delmsg" role="status" style="color:var(--warn)"></p><button type="button" class="pri big2" data-act="delyes" data-ts="${s?s.ts:''}">Sí, borrar</button><button type="button" class="big2" autofocus data-act="delno">Cancelar</button>`);
 toast('');d.showModal();
}
// Confirmación antes de quitar un perfil: se oculta con todo lo suyo y la app no tiene cómo traerlo de vuelta.
function askRm(){
 if(!S.profiles[who])return;const nm=prof(who).name,n=S.sessions.filter(s=>s.pid===who).length;
 const d=delDlg();
 d.innerHTML=`<h2>¿Eliminar ${nm?'el perfil de '+esc(nm):'este perfil sin nombre'}?</h2><p>${n?`Tiene <b>${n===1?'1 sesión guardada':n+' sesiones guardadas'}</b>.`:'No tiene sesiones guardadas.'}</p><p class="small">Deja de aparecer en la app, junto con sus sesiones, medidas y progreso. No se puede recuperar desde la app.</p><button type="button" class="pri big2" data-act="rmyes" data-pid="${esc(who)}">Sí, eliminar</button><button type="button" class="big2" autofocus data-act="delno">Cancelar</button>`;
 toast('');d.showModal();
}
// Al borrar una sesión se va también su cardio, salvo que otra igual del mismo día lo use.
function dropCard(o){if(o&&cardDone(o.day,o.date)&&![...S.sessions,...S.reop].some(s=>s.pid===who&&s.day===o.day&&s.date===o.date))setCard(o.day,o.date,0)}
async function doDel(ts,b){
 const old=ts?[...S.sessions,...S.reop].find(x=>x.pid===who&&x.ts===ts):draft;
 if(ts){
  const pid=who;b.disabled=true;b.textContent='Borrando…';
  try{await busy;await del('s_'+ts)}catch(e){b.disabled=false;b.textContent='Sí, borrar';const m=$('#delmsg');if(m)m.textContent='No se pudo borrar. Revisa tu conexión e inténtalo de nuevo.';return}
  const keep=x=>!(x.pid===pid&&x.ts===ts);S.sessions=S.sessions.filter(keep);S.reop=S.reop.filter(keep);
  if(lastSum&&lastSum.ts===ts)lastSum=null;
  // Una sesión abierta sin series marcadas se arma de nuevo, porque sus pesos sugeridos podían venir de la borrada.
  {const sd=old&&stored(pid,old.day);if(sd&&sd.from===ts)drop(sd)}
  if(draft&&(draft.from===ts||!hasDone())){drop(draft);draft=null}
 }else{drop(draft);draft=null}
 dropCard(old);
 if(!draft)stopRest()
 $('#deldlg')?.close();render();window.scrollTo(0,0);toast(ts?'Sesión borrada':'Listo: la sesión quedó sin empezar');
}
function reopCards(){return S.reop.filter(s=>s.pid===who).map(s=>`<section class="card reop"><div><b>Sesión reabierta: ${esc(dayOf(who,s.day).name||s.day)}</b><div class="small">${esc(fmtD(s.date))} · no cuenta como hecha hasta que la guardes de nuevo.</div></div><button class="pri" data-act="reopgo" data-ts="${s.ts}">Continuar</button><button class="ghostbtn delbtn" data-act="delsess" data-ts="${s.ts}">Borrar esta sesión</button></section>`).join('')}
// Minutos de un ejercicio: series (unos 4 s por repetición, el doble si es un lado a la vez), los descansos de dose() entre series y 2 min para cambiar de ejercicio y ajustar el peso.
const uniEx=x=>{const e=EX[x]||{};return['Pierna a una pierna','Equilibrio'].includes(e.pat)||/a una (mano|pierna)|lateral de pierna|Patada|Plancha lateral|Pallof|Leñador|Pájaro en polea a una|Dead bug|Bird dog/i.test(e.n||'')};
function exMin(pid,x){const d=dose(pid,x),r=(d.lo+d.hi)/2;return(d.sets*r*(EX[x]?.t?1:4)*(uniEx(x)?2:1)+(d.sets-1)*d.rest+120)/60}
function fitTime(pid,ex){const t=+prof(pid).tmin||0;if(!t)return ex;const bud=t-8-cardMin(t)+(t===75?5:0), // con 1 h 15 se aceptan 5 min de más antes que quitar un ejercicio
  core=ex.find(x=>EX[x]?.pat==='Core');let used=core?exMin(pid,core):0;const out=[];
 const pr=ssPairs(pid,ex);for(const x of ex){if(x===core)continue;const c=exMin(pid,x)*(pr[x]?0.6:1);if(used+c>bud&&out.length>=2)break;out.push(x);used+=c}
 if(core)out.push(core);return out}
const cardMin=t=>t&&t<=75?10:20;
const sessMin=(pid,ex)=>{const pr=ssPairs(pid,ex);return Math.round((ex.reduce((a,x)=>a+exMin(pid,x)*(pr[x]?0.6:1),0)+8)/5)*5};
function volWarn(pid){const p=prof(pid);if(!p.custom)return '';const D=routine(pid).days,G={pecho:0,espalda:0,pierna:0};
 D.forEach(d=>d.ex.filter(x=>EX[x]&&allowed(pid,x)).forEach(x=>{const e=EX[x],n=dose(pid,x).sets;if(e.pat==='Empuje'&&x!=='hombro')G.pecho+=n;if(e.pat==='Tracción')G.espalda+=n;if(LOWER.includes(e.pat))G.pierna+=n}));
 const low=Object.entries(G).filter(([k,v])=>v<8);if(!low.length)return '';
 return `<div class="warn">Tu rutina tiene pocas series por semana de ${low.map(([k,v])=>`${k} (${v})`).join(', ')}. Para ganar músculo se recomiendan unas 10 por grupo. Puedes agregar un ejercicio con Editar.</div>`}
function editCd(fn){const p=prof(who);const cd=(p.custom?migrate(p):routine(who).days).map(d=>({key:d.key,name:d.name,ex:[...d.ex]}));fn(cd);saveProfPatch({custom:true,cdays:cd});replan();render()}
const exDone=it=>it.sets.length>0&&it.sets.every(x=>x.done);
function vHoy(){
 const p=prof(who);let h=alerts(p);
 if(!p.onboarded)return h+vOnb(p);
 const blocked=LBS(p)&&(p.flags||[]).some(Boolean);
 if(blocked)return h+`<section class="card"><p>La rutina está pausada hasta que el médico revise las señales marcadas en el perfil.</p></section>`+aerForm();
 if(draft&&draft.pid===who&&draft.open)return h+vSession(p);
 const RT=routine(who),tgt=RT.days.length||+p.days||3,nk=nextDay(who),wm=weekMin(who),ws=weekSessions(who),thumb=k=>IMGS[k]?U(IMGS[k],0):'';
 h+=`<section class="hero"><div class="herotxt"><div class="herodate">${esc((d=>d[0].toUpperCase()+d.slice(1))(new Date().toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long'})))}</div><h2>Elige tu sesión</h2><div class="herometa">Te toca: Sesión ${RT.days.findIndex(d=>d.key===nk)+1} · ${esc(dayOf(who,nk).name)}</div></div>
 <svg class="ring" viewBox="0 0 80 80" role="img" aria-label="${ws} de ${tgt} sesiones esta semana"><circle cx="40" cy="40" r="33" stroke="rgba(255,255,255,.18)" stroke-width="8" fill="none"/>${ws>0?`<circle cx="40" cy="40" r="33" stroke="var(--acc)" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="${(207.3*Math.min(1,ws/tgt)).toFixed(1)} 207.3" transform="rotate(-90 40 40)"/>`:''}<text x="40" y="40" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">${ws}/${tgt}</text><text x="40" y="55" text-anchor="middle" font-size="9" fill="rgba(255,255,255,.7)">semana</text></svg></section>`;
 h+=unsavedCards()+reopCards();
 if(flash){h+=`<p class="okmsg" style="margin:10px 4px">${esc(flash)}</p>`;flash=''}
 if(lastSum){const L=lastSum;h+=`<div class="sumwrap"><section class="sumcard" role="dialog" aria-label="Resumen de la sesión"><div class="sumtop"><span class="sumok" aria-hidden="true">✓</span><div><div class="small">Sesión guardada</div><h2>${esc(L.name)}</h2></div></div>
 <div class="sumstats">${L.mins?`<div><b>${L.mins}</b><span>min</span></div>`:''}<div><b>${L.nsets}</b><span>series</span></div>${L.vol?`<div><b>${L.vol.toLocaleString('es-CO')}</b><span>kg movidos</span></div>`:''}</div>
 <div class="sumstreak"><b>${L.streak}</b><span>${L.streak===1?'semana entrenando':'semanas seguidas entrenando'}</span><em>Esta semana: ${L.week} de ${L.tgt}</em>${L.card?`<em style="grid-column:2">Cardio: ${L.card} min, ${weekMin(who)} de 150 en los últimos 7 días</em>`:''}</div>
 ${L.upN&&L.upN.length?`<div class="sumup"><h3>↑ La próxima vez sube el peso</h3>${L.upN.map(t=>`<div>${esc(t)}</div>`).join('')}<div class="small">Completaste todas las repeticiones; la app ya te sugiere el peso nuevo.</div></div>`:''}${L.prs.length?`<div class="sumpr"><h3>★ ${L.prs.length===1?'Nuevo récord':L.prs.length+' récords nuevos'}</h3>${L.prs.map(t=>`<div>${esc(t)}</div>`).join('')}</div>`:''}
 <button class="pri big2" data-act="sumclose">Listo</button><button class="ghostbtn" style="width:100%;margin-top:8px" data-act="reopen" data-ts="${L.ts}">¿La finalizaste sin querer? Reabrir</button><button class="ghostbtn delbtn" style="width:100%;margin-top:8px" data-act="delsess" data-ts="${L.ts}">Fue una prueba: borrarla</button></section></div>`}
 const nd=RT.days.length,wdl=i=>'Sesión '+(i+1),gd=guideDays(p);
 const tm=+p.tmin||0,info=RT.days.map((d,i)=>{const all=d.ex.filter(x=>EX[x]&&allowed(who,x)),ex=fitTime(who,all);return{d,i,ex,all,mins:sessMin(who,ex),done:S.sessions.filter(s=>s.pid===who&&s.day===d.key&&s.date===today()).sort((a,b)=>b.ts-a.ts)[0],cur:inCourse(who,d.key),last:S.sessions.filter(s=>s.pid===who&&s.day===d.key).sort((a,b)=>b.ts-a.ts)[0],rw:restWarn(who,d.key)}});info.forEach(o=>{o.prog=!!o.cur&&(hasDone(o.cur)||!!o.cur.touch)});
 h=`<div class="sblock intro" id="snapy">${h}<section class="card overview" style="margin-top:14px"><h3>Tus ${nd} sesiones</h3><p class="small">Hazlas en orden, el día que puedas: si faltas un día, sigues con la que te toca.${gd?` Días guía: ${gd}.`:''}</p>${p.custom?'<p class="small">Rutina armada por ti. <button class="linkbtn" data-act="esug">Volver a la sugerida</button></p>':'<p class="small">Sugerida para ti según tu perfil y los estudios. <button class="linkbtn" data-act="ebuild">Armar la mía desde cero</button></p>'}${wdList(p).length>nd?`<p class="small">Marcaste ${wdList(p).length} días: ${nd} de fuerza y ${wdList(p).length-nd===1?'el otro':'los otros'} para cardio o descanso${(p.inj.hombro||p.inj.lumbar||(+p.age||0)>=65)?`, porque ${p.inj.lumbar?'marcaste espalda baja':p.inj.hombro?'marcaste el hombro':'tienes 65 años o más'}. Con una lesión el plan llega hasta 4 días de fuerza; si ya no te molesta, desmárcala en Perfil`:''}.</p>`:''}${info.map(o=>`<button class="ovr" data-act="jump" data-k="${o.i}"><span class="pill${o.d.key===nk?' acc':''}">${wdl(o.i)}</span><span><b>${esc(o.d.name)}</b><span class="small"> · ${o.ex.length} ejercicios</span></span><span aria-hidden="true">${o.done?'✓':'›'}</span></button>`).join('')}</section>${p.custom?vEval(who):''}<p class="hint">Baja para ver cada sesión</p></div>`;
 h+=info.map(o=>`<div class="sblock" id="sb-${o.i}"><section class="sfull${o.d.key===nk?' next':''}"><div class="row" style="gap:6px"><span class="pill">${wdl(o.i)} de ${nd}</span>${o.d.key===nk?'<span class="pill acc">Siguiente</span>':''}${o.done?'<span class="pill ok">✓ Hecha hoy</span>':''}${o.prog?'<span class="pill">En curso</span>':''}<button class="ghostbtn sm" style="margin-left:auto" data-act="edit" data-day="${esc(o.d.key)}" aria-pressed="${editDay===o.d.key}">${editDay===o.d.key?'Listo':'Editar'}</button></div><h2 class="t">${esc(o.d.name)}</h2><div class="m">${o.ex.length} ejercicios · unos ${o.mins} min de fuerza y ${cardMin(tm)} de cardio</div>
 <div class="tchips" role="group" aria-label="Tiempo que tienes"><span class="small">Tiempo:</span>${TOPT.map(([v,t])=>`<button data-act="tmin" data-v="${v}" aria-pressed="${tm===v}">${t}</button>`).join('')}</div>
 ${editDay===o.d.key?`<div class="elist"><label class="small">Nombre de la sesión<input data-edn="${o.i}" value="${esc(o.d.name)}"></label>${o.all.length?'':'<p class="small">Toca ejercicios abajo para sumarlos a esta sesión.</p>'}${o.all.map((x,xi)=>`<div class="erow">${thumb(x)?`<img alt="" src="${thumb(x)}">`:'<span class="ph"></span>'}<span>${esc(EX[x].n)}</span><button class="mv" data-act="emv" data-day="${esc(o.d.key)}" data-x="${esc(x)}" data-d="-1" aria-label="Subir" ${xi?'':'disabled'}>↑</button><button class="mv" data-act="emv" data-day="${esc(o.d.key)}" data-x="${esc(x)}" data-d="1" aria-label="Bajar" ${xi<o.all.length-1?'':'disabled'}>↓</button><button class="mv${swapX&&swapX.x===x&&swapX.day===o.d.key?' on':''}" data-act="eswp" data-day="${esc(o.d.key)}" data-x="${esc(x)}" aria-label="Cambiar ${esc(EX[x].n)} por otro">⇄</button><button class="mv" data-act="erm" data-day="${esc(o.d.key)}" data-x="${esc(x)}" aria-label="Quitar ${esc(EX[x].n)}">✕</button></div>`).join('')}
 ${swapX&&swapX.day===o.d.key&&EX[swapX.x]?`<p class="swapnote">Toca abajo el ejercicio que reemplaza a <b>${esc(EX[swapX.x].n)}</b>. <button class="ghostbtn sm" data-act="eswp" data-day="${esc(o.d.key)}" data-x="${esc(swapX.x)}">Cancelar</button></p>`:''}<div class="gchips" role="group" aria-label="Grupo">${GRPS.map(g=>`<button data-act="egrp" data-g="${g}" aria-pressed="${addGrp===g}">${g}</button>`).join('')}</div><div class="egrid">${Object.keys(EX).filter(k=>!EX[k].cardio&&pickGrp(k)===addGrp&&allowed(who,k)&&!(p.place==='Casa'&&CASA.test(EX[k].eq||''))).sort(byPor).map((k,ix,A)=>{const on=o.d.ex.includes(k);return (ix&&porOf(A[ix-1])===porOf(k)?'':`<h4 class="eph">${esc(porOf(k)||'Varios')}</h4>`)+`<button class="etile" data-act="etap" data-day="${esc(o.d.key)}" data-x="${k}" aria-pressed="${on}">${pair(k)}<span>${esc(EX[k].n)}</span><small class="eeq">${esc(EX[k].eq||'')}</small>${EX[k].rec?'<small class="rec">Recomendado</small>':''}${on?'<b class="okmark">✓</b>':''}</button>`}).join('')}</div></div>`
 :`<ul class="exl">${o.ex.slice(0,8).map(x=>`<li>${thumb(x)?`<img alt="" loading="lazy" src="${thumb(x)}">`:'<span class="ph"></span>'}<span>${esc(EX[x].n)}</span></li>`).join('')}${o.ex.length>8?`<li class="more">y ${o.ex.length-8} más</li>`:''}${o.all.length>o.ex.length?`<li class="more">Con este tiempo quedan fuera ${o.all.length-o.ex.length} ejercicios del final.</li>`:''}${Object.keys(ssPairs(who,o.ex)).length?`<li class="more">Con poco tiempo, ${Object.keys(ssPairs(who,o.ex)).length/2} pares van en superserie para ahorrar minutos.</li>`:''}</ul>`}${o.rw?`<p class="m warnline">${o.rw.when} trabajaste ${esc(o.rw.what)}; mejor otra sesión hoy.</p>`:''}<div class="grow"></div>${o.ex.length||o.cur?`<button class="pri big2" data-act="open" data-day="${esc(o.d.key)}">${o.prog?'Continuar sesión':'Empezar esta sesión'}</button>`:`<p class="m">Esta sesión no tiene ejercicios todavía.</p>${editDay===o.d.key?'':`<button class="pri big2" data-act="edit" data-day="${esc(o.d.key)}">Agregar ejercicios</button>`}`}${o.done?`<button class="ghostbtn" style="margin-top:8px" data-act="reopen" data-ts="${o.done.ts}">Reabrir la sesión de hoy</button><button class="ghostbtn delbtn" style="margin-top:8px" data-act="delsess" data-ts="${o.done.ts}">Borrar la sesión de hoy</button>`:''}${o.cur?`<button class="ghostbtn delbtn" style="margin-top:8px" data-act="delsess" data-day="${esc(o.d.key)}" data-ts="${o.cur.from||''}">${o.cur.from?'Borrar esta sesión':hasDone(o.cur)?'Borrar lo marcado':'Empezar de cero'}</button>`:(!o.done&&o.last?`<button class="ghostbtn delbtn" style="margin-top:8px" data-act="delsess" data-ts="${o.last.ts}">Borrar la sesión del ${esc(fmtD(o.last.date))}</button>`:'')}${o.i<nd-1?'<p class="hint">Baja para ver la siguiente</p>':''}</section></div>`).join('');
 h+=`<div class="sblock last"><div class="stats"><div class="card stat"><div class="meta">Sesiones esta semana</div><div class="big">${ws}<span class="meta"> / ${tgt}</span></div><div class="bar"><i style="width:${Math.min(100,ws/tgt*100)}%"></i></div></div>
 <div class="card stat"><div class="meta">Cardio, últimos 7 días</div><div class="big">${wm}<span class="meta"> / 150 min</span></div><div class="bar"><i style="width:${Math.min(100,wm/1.5)}%"></i></div></div></div><details class="card tip"><summary>Cardio recomendado</summary><p class="small">${esc(RT.cardio.txt)}</p></details>${aerForm()}</div>`;
 return h;
}
function vSession(p){
 const hold=(+p.age||0)>=65?'30 a 60 s':'20 a 30 s',items=draft.items,ex=items.map(x=>x.ex),n=items.length,dn=dName(draft),cur=draft.g.p;
 const lab=pageLab,z=sumP(),cd=cardDone(draft.day,draft.date);
 let h=`<div class="fbar"><div class="wrap"><div class="stop"><button class="ghostbtn" data-act="close" aria-label="Volver a las sesiones">‹ Sesiones</button><div class="stitle"><b>${esc(dn)}</b><span class="small" id="gstep">${lab(cur)}</span></div><button class="ghostbtn" data-act="idx" aria-pressed="${!!draft.showIdx}">Lista</button></div>
 <div class="dots" id="dots">${Array.from({length:z+1},(_,k)=>`<i data-goto="${k}" class="${k===cur?'on':''}${(k>0&&k<=n&&exDone(items[k-1]))||(k===n+1&&k<z&&cd)?' ok':''}"></i>`).join('')}</div></div></div>`;
 if(draft.showIdx)h+=`<div class="scrim" data-act="idx"></div><section class="sheet idx"><div class="ihead"><h3>Ejercicios de la sesión</h3><button class="pri" data-act="idx">Cerrar</button></div><p class="small">Toca uno para ir. Con las flechas cambias el orden y con Cambiar eliges otro ejercicio.</p><button class="ghostbtn" data-act="goto" data-p="0" style="margin:4px 0 8px">‹ Volver al calentamiento</button>${items.map((it,i)=>`<div class="irow"><span class="num${exDone(it)?' ok':''}">${exDone(it)?'✓':i+1}</span><button class="go" data-act="goto" data-p="${i+1}"><b>${esc(EX[it.ex].n)}</b><span class="small"> · ${it.sets.filter(x=>x.done).length}/${it.sets.length} series</span></button><button class="mv" data-act="mvup" data-i="${i}" aria-label="Subir ${esc(EX[it.ex].n)}" ${i?'':'disabled'}>↑</button><button class="mv" data-act="mvdn" data-i="${i}" aria-label="Bajar ${esc(EX[it.ex].n)}" ${i<n-1?'':'disabled'}>↓</button>${exDone(it)?'':`<button class="ghostbtn sm lchg" data-act="lsalt" data-i="${i}" aria-expanded="${!!(altOpen&&altOpen.l&&altOpen.i===i)}" aria-label="Cambiar ${esc(EX[it.ex].n)}">${altOpen&&altOpen.l&&altOpen.i===i?'Cancelar':'Cambiar'}</button>`}${listAlt(it,i)}</div>`).join('')}${z>n+1?`<div class="irow"><span class="num${cd?' ok':''}">${cd?'✓':n+1}</span><button class="go" data-act="goto" data-p="${n+1}"><b>Cardio</b><span class="small"> · ${cd||cardGoal()} min</span></button></div>`:''}<button data-act="goto" data-p="${z}" class="ghostbtn" style="margin-top:8px">Ir al resumen</button></section>`;
 const pages=[];
 const ck=careKeys(who);pages.push(`<section class="card"><h2>Calentamiento</h2><p class="small">5 a 10 minutos y un ejercicio de movilidad para lo que vas a trabajar.</p>${stList(who,warmup(who,ex),'')}${ck.length?`<h3 style="margin-top:14px">Para tus molestias</h3>${stList(who,ck,'')}<div class="warn" style="margin-top:8px">Son ejercicios suaves y no reemplazan al fisioterapeuta. Para si el dolor sube, si se va hacia el brazo o la pierna, o si no mejora en 2 semanas, y consulta.</div>`:''}<p class="small">Luego 1 o 2 series livianas del primer ejercicio.</p></section><div class="gnav one"><button class="pri" data-act="goto" data-p="1">Empezar: ${esc(EX[ex[0]]?.n||'')} ›</button></div><p class="hint">Baja para pasar de ejercicio. Con Lista vas a cualquiera.</p>`);
 items.forEach((it,i)=>{const nx=items[i+1],d=exDone(it);pages.push(exCard(it,i)+`<div class="gnav stick"><button data-act="goto" data-p="${i}" aria-label="Anterior">‹</button><button class="${d?'okbtn':''}" data-act="comp" data-i="${i}" aria-pressed="${d}" aria-label="Ejercicio completado">${d?'✓ Completado':'Completar'}</button><button class="${d?'pri':''}" data-act="goto" data-p="${i+2}">${nx?'Siguiente ›':z>n+1?'Cardio ›':'Ver resumen ›'}</button></div>`)});
 if(z>n+1)pages.push(cardCard()+`<div class="gnav stick"><button data-act="goto" data-p="${n}" aria-label="Anterior">‹</button><button class="${cd?'okbtn':''}" data-act="cardio" aria-pressed="${!!cd}" aria-label="Cardio hecho">${cd?'✓ Hecho':'Marcar hecho'}</button><button class="${cd?'pri':''}" data-act="goto" data-p="${z}">Ver resumen ›</button></div>`);
 const done=items.map(it=>({it,s:it.sets.filter(x=>x.done)})),vol=done.reduce((a,d)=>a+d.s.reduce((b,x)=>b+(+x.w||0)*(+x.r||0),0),0),sets=done.reduce((a,d)=>a+d.s.length,0),mins=dMins(draft),comp=items.filter(exDone).length;
 pages.push(`<section class="hero"><div class="herotxt"><div class="herodate">Resumen</div><h2>${esc(dn)}</h2><div class="herometa">${comp} de ${n} ejercicios · ${sets} series · ${Math.round(vol)} kg${cd?` · ${cd} min de cardio`:''}${mins?` · ${mins} min${cd?' en total':''}`:''}</div></div></section>
 <section class="card" style="margin-top:14px">${done.map((d,i)=>`<div class="irow" style="grid-template-columns:30px minmax(0,1fr)"><span class="num${exDone(d.it)?' ok':''}">${exDone(d.it)?'✓':i+1}</span><button class="go" data-act="goto" data-p="${i+1}"><b>${esc(EX[d.it.ex].n)}</b><span class="small"><br>${d.s.length?d.s.map(x=>`${+x.w?esc(+x.w)+' kg × ':''}${esc(x.r)} ${EX[d.it.ex].t?'s':'reps'}`).join(' · '):'Sin series'}${d.it.pain?' · con dolor':''}</span></button></div>`).join('')}</section>
 <details class="card" open><summary>Estiramientos · 5 min</summary><p class="small">Mantén cada uno ${hold} por lado, sin dolor. Sirven para la flexibilidad; no está probado que prevengan lesiones.</p>${stList(who,cooldown(who,ex),hold)}</details>
 <label>Notas de la sesión<textarea id="snote" rows="2" placeholder="Opcional">${esc(draft.note||'')}</textarea></label>
 <div class="gnav"><button data-act="goto" data-p="${z-1}">‹ Volver</button><button class="pri" data-act="savesession">Guardar sesión</button></div><p id="sessmsg" class="okmsg"></p>${true?`<button class="ghostbtn delbtn" style="width:100%" data-act="delsess" data-ts="${draft.from||''}">${draft.from?'Borrar esta sesión':hasDone()?'Fue una prueba: borrar lo marcado':'Empezar de cero'}</button>`:''}`);
 return `<div class="focus"><div class="vpager" id="pager">${pages.map((x,k)=>`<div class="vpage" data-p="${k}"><div class="wrap">${x}</div></div>`).join('')}</div>${h}</div>`;
}
function mkItems(pid,day){return fitTime(pid,(dayOf(pid,day).ex||[]).filter(ex=>EX[ex]).filter(ex=>allowed(pid,ex))).map(ex=>{return{ex,ss:ssPairs(pid,fitTime(pid,(dayOf(pid,day).ex||[]).filter(k=>EX[k]&&allowed(pid,k))))[ex]||'',sets:mkSets(pid,ex),pain:false}})}
function nSets(pid){return 3}
function weeksFor(pid){const f=S.sessions.filter(s=>s.pid===pid).sort((a,b)=>a.ts-b.ts)[0];return f?daysBetween(f.date,today())/7:0}
function prevSet(pid,ex,j){const L=lastFor(pid,ex,1)[0];return L?L.it.sets[j]||null:null}
function altBox(it,i){const done=it.sets.some(x=>x.done),op=altOpen&&!altOpen.l&&altOpen.i===i?altOpen.m:'';const btns=`<div class="chgrow"><button class="ghostbtn sm" data-act="alts" data-m="hoy" data-i="${i}" aria-pressed="${op==='hoy'}">Ocupado</button><button class="ghostbtn sm" data-act="alts" data-m="siempre" data-i="${i}" aria-pressed="${op==='siempre'}">Cambiar ejercicio</button>${it.ss&&EX[it.ss]?`<button class="ghostbtn sm" data-act="sspair" data-i="${i}">Quitar superserie</button>`:(draft.items[i+1]&&!draft.items[i+1].ss&&EX[draft.items[i+1].ex]?.pat!=='Cardio'?`<button class="ghostbtn sm" data-act="sspair" data-i="${i}" aria-label="Superserie con el siguiente">Superserie</button>`:'')}</div>`;return op?btns+altPanel(it,i,op):btns}
// Opciones para cambiar un ejercicio: las usan la ficha y la lista de la sesión.
function listAlt(it,i){if(!altOpen||!altOpen.l||altOpen.i!==i)return '';const op=altOpen.m,pill=(m,t)=>`<button class="ghostbtn sm" data-act="alts" data-l="1" data-m="${m}" data-i="${i}" aria-pressed="${op===m}">${t}</button>`;return `<div class="lalt"><div class="chgrow">${pill('hoy','Solo por hoy')}${pill('siempre','En mi plan')}</div>${it.sets.some(x=>x.done)?'<p class="small">Las series que ya hiciste se guardan; el nuevo queda justo después.</p>':''}${altPanel(it,i,op)}</div>`}
function altPanel(it,i,op){const A=alts(who,it.ex,draft.items.map(y=>y.ex));return `<div class="altp"><p class="small"><b>${op==='hoy'?'Solo por hoy':'En tu plan desde ahora'}:</b> ${op==='hoy'?'cambia por otro que trabaja lo mismo.':'lo reemplaza en tu rutina y no vuelve a salir.'}</p>${A.length?A.map(k=>`<button class="alti" data-act="altpick" data-i="${i}" data-x="${k}">${pair(k)}<span><b>${esc(EX[k].n)}</b><small>${esc(porOf(k))} · ${esc(EX[k].eq||'')}</small>${lastTxt(who,k)?`<small>${esc(lastTxt(who,k))}</small>`:''}</span></button>`).join(''):'<p class="small">No hay otro ejercicio que sirva con tu equipo y lo que marcaste en tu perfil. Si está ocupado, haz el siguiente y vuelve a este después.</p>'}</div>`}
function exCard(it,i){
 const e=E(who,it.ex),dz=dose(who,it.ex),s=suggest(who,it.ex),u=e.t?'s':'reps',kg=verKg(it),rs=e.t?5:1,ws=e.t?1:e.inc||1;
 const nd=it.sets.filter(x=>x.done).length,tot=it.sets.length;
 const adv=canAdvance(who,it.ex)?`<div class="sug"><b>Listo para subir de nivel:</b> ${esc(EX[e.next].n)}. <button data-act="advance" data-i="${i}">Cambiar</button></div>`:'';
 const FE={facil:'Fácil',justo:'Justo',dificil:'Difícil'};
 return `<article class="card ex${nd===tot?' fin':''}">${pics(it.ex)}
 <div class="exhead"><div><h3>${esc(e.n)}</h3><div class="meta">${tot} × ${e.lo} a ${e.hi} ${u}${kg?'':' · peso corporal'}${dz.rest?' · descanso '+(dz.rest>=120?dz.rest/60+' min':dz.rest+' s'):''}</div>${dz.rir?`<div class="meta">${esc(dz.rir)}</div>`:''}</div><span class="count${nd===tot?' ok':''}">${nd}/${tot}</span></div>
 ${WHY[it.ex]?`<p class="why">${esc(WHY[it.ex])}</p>`:''}
 ${s.up?`<div class="sug upg"><span class="sugt">↑ Hoy sube el peso</span><b class="upw">${s.pir?'+'+esc(s.inc):esc(s.w)} kg</b><span>La vez pasada completaste todas las repeticiones. ${s.pir?'Ya se lo sumé a cada serie.':'Ya te dejé ese peso puesto en las series.'}</span></div>`:`<div class="sug"><span class="sugt">Sugerencia</span>${esc(s.txt)}</div>`}${adv}
 ${altBox(it,i)}
 ${it.ss&&EX[it.ss]?`<div class="ssbadge"><b>Superserie</b> con ${esc(EX[it.ss].n)}: haz una serie de cada uno, seguidas, y descansa después.</div>`:''}${faltaKg(it)?`<div class="sug falta"><label for="wa-${i}"><b>¿Con cuánto peso?</b> Va a todas las series. Si fue sin peso, toca Siguiente.</label><input class="wa" id="wa-${i}" inputmode="decimal" placeholder="kg" data-i="${i}"><button class="pri" data-act="wok">Listo</button></div>`:''}${revisaR(it)?`<div class="sug" style="border-color:var(--acc)"><b>¿Hiciste ${e.hi} o más en todas?</b> Copié las repeticiones de una serie a las demás. Si en alguna hiciste menos, tócala y corrígela; si no, la próxima vez la app te sube el peso.</div>`:''}<div class="shead"><span></span>${kg?'<span>Peso (kg)</span>':'<span></span>'}<span>${e.t?'Segundos':'Repeticiones'}</span><span></span></div><div class="sets">${it.sets.map((x,j)=>{const pv=prevSet(who,it.ex,j);return (x.done?`<div class="srow done${x.pr?' pr':''}"><span class="num">${x.pr?'★':'✓'}</span><button class="val" data-act="undo" data-i="${i}" data-j="${j}" aria-label="Deshacer serie ${j+1}">${kg?esc(+x.w||0)+' kg × ':''}${esc(x.r)} ${u}</button><div class="feel">${['facil','justo','dificil'].map(f=>`<button data-act="feel" data-i="${i}" data-j="${j}" data-f="${f}" aria-pressed="${x.f===f}">${FE[f]}</button>`).join('')}</div></div>`:`<div class="srow"><span class="num">${j+1}</span>
 ${kg?`<div class="step"><button data-act="st" data-k="w" data-d="-${ws}" data-i="${i}" data-j="${j}" aria-label="Menos peso">−</button><span><input class="wv" inputmode="decimal" aria-label="Peso de la serie ${j+1} en kg" data-i="${i}" data-j="${j}" value="${esc(+x.w||0)}"><small> kg</small></span><button data-act="st" data-k="w" data-d="${ws}" data-i="${i}" data-j="${j}" aria-label="Más peso">+</button></div>`:'<div class="step ghost"><span>Peso corporal</span></div>'}
 <div class="step"><button data-act="st" data-k="r" data-d="-${rs}" data-i="${i}" data-j="${j}" aria-label="Menos ${u}">−</button><span>${esc(x.r)}<small> ${u}</small></span><button data-act="st" data-k="r" data-d="${rs}" data-i="${i}" data-j="${j}" aria-label="Más ${u}">+</button></div>
 <button class="ck" data-act="done" data-i="${i}" data-j="${j}" aria-label="Marcar serie ${j+1} como hecha"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></button></div>`)+(pv?`<div class="prev">La vez pasada: ${+pv.w?esc(+pv.w)+' kg × ':''}${esc(pv.r)} ${u}${x.pr?' · <b>¡récord!</b>':''}</div>`:x.pr?'<div class="prev"><b>¡Récord!</b></div>':'')}).join('')}</div>
 <div class="exfoot"><span class="row" style="gap:6px"><button class="ghostbtn" data-act="addset" data-i="${i}">+ Serie</button>${it.sets.length>1?`<button class="ghostbtn" data-act="rmset" data-i="${i}" aria-label="Quitar la última serie">− Serie</button>`:''}</span>
 ${optKg(e)||(kg&&sinKg(e))?`<button class="ghostbtn" data-act="kgt" data-i="${i}">${kg?'Sin peso':'+ Agregar peso'}</button>`:''}<label class="chk"><input type="checkbox" id="pain-${i}" data-i="${i}" data-k="pain" ${it.pain?'checked':''}> Sentí dolor</label>
 <a href="${vidEx(it.ex,e.n)}" target="_blank" rel="noopener">Video</a></div></article>`;
}
let restEnd=0,restIv=null;
function restTick(){const el=$('#timer');if(!el)return;const left=Math.ceil((restEnd-Date.now())/1000);if(left<=0){if(left>-4)suena();el.innerHTML='<span>Lista la siguiente serie</span><button data-act="restskip">Cerrar</button>';clearInterval(restIv);restIv=null;try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}return}
 el.innerHTML=`<span>Descanso ${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}</span><button data-act="restm">−15</button><button data-act="restp">+15</button><button data-act="restskip">Saltar</button>`}
function startRest(sec){restEnd=Date.now()+sec*1000;const el=$('#timer');if(el)el.hidden=false;clearInterval(restIv);restIv=setInterval(restTick,500);restTick()}
function stopRest(){clearInterval(restIv);restIv=null;const el=$('#timer');if(el)el.hidden=true}
// Aviso al terminar el descanso. iPhone no deja vibrar y solo permite sonido si antes hubo un toque: por eso se prepara en cada toque de la sesión.
// 'ambient' suena encima de la música sin pausarla; con el iPhone en silencio no suena.
let ac=null;
function preparaSonido(){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!ac){if(navigator.audioSession)navigator.audioSession.type='ambient';ac=new A()}if(ac.state!=='running')ac.resume().catch(()=>{})}catch(e){}}
function suena(){try{if(!ac||ac.state!=='running')return;[0,.25,.5].forEach((d,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+d;o.frequency.value=i<2?880:1175;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+(i<2?.18:.45));o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.5)})}catch(e){}}
// Pantalla encendida mientras la sesión está abierta. Tras 30 min sin tocarla se suelta, para no gastar la batería si se queda olvidada.
let wl=null,wlP=false,toque=Date.now();
async function despierta(){
 const on=()=>!!$('#pager')&&!document.hidden&&Date.now()-toque<18e5;
 if(!on()){if(wl){wl.release().catch(()=>{});wl=null}if(ac&&!$('#pager'))ac.suspend().catch(()=>{});return}
 if((wl&&!wl.released)||wlP||!navigator.wakeLock)return;
 wlP=true;try{wl=await navigator.wakeLock.request('screen')}catch(e){}finally{wlP=false}
 if(!on())despierta();
}
setInterval(despierta,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)toque=Date.now();despierta()});
document.addEventListener('touchstart',()=>{toque=Date.now()},{passive:true});
const RM=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function fitPager(){}
// En un ejercicio la barra Completar/Siguiente queda fija abajo; el descanso pasa arriba para no taparla.
function markEx(){document.documentElement.classList.toggle('inex',!!(draft&&draft.g&&draft.g.p>0&&draft.g.p<sumP()&&$('#pager')))}
function updDots(){markEx();const d=$('#dots');if(d&&d.children){[...d.children].forEach((x,k)=>x.classList.toggle('on',k===draft.g.p))}const k=draft.g.p,st=$('#gstep');if(st)st.textContent=pageLab(k);fitPager();keep()}
function goPage(k){if(!draft||!draft.g)return;k=Math.max(0,Math.min(sumP(),k));draft.g.p=k;if(draft.showIdx){draft.showIdx=false;altOpen=null;render()}const pg=$('#pager'),el=pg&&pg.children&&pg.children[k];if(el&&pg.scrollTo)pg.scrollTo({top:el.offsetTop,behavior:RM()?'auto':'smooth'});updDots()}
let scT=null;
document.addEventListener('scroll',ev=>{const pg=ev.target;if(!pg||pg.id!=='pager'||!draft||!draft.g)return;clearTimeout(scT);scT=setTimeout(()=>{if(!draft||!draft.g)return;const y=pg.scrollTop+pg.clientHeight*0.4;let k=0;[...pg.children].forEach((c,j)=>{if(c.offsetTop<=y)k=j});if(k!==draft.g.p){draft.g.p=k;updDots()}},90)},true);
document.addEventListener('keydown',ev=>{if(!draft||!draft.open||!draft.g||$('#stdlg')?.open)return;if(/INPUT|TEXTAREA|SELECT/.test(ev.target.tagName||''))return;if(ev.key==='ArrowRight')goPage(draft.g.p+1);if(ev.key==='ArrowLeft')goPage(draft.g.p-1)});
function aerForm(){return `<section class="card"><h3>Registrar caminata o aeróbico</h3>${cardToday()?`<p class="small">Hoy ya cuentan ${cardToday()} min de cardio de tu sesión. Anota aquí solo lo que hagas aparte.</p>`:''}<div class="row" style="margin-top:8px"><input id="aermin" inputmode="numeric" placeholder="Minutos" style="max-width:140px" aria-label="Minutos"><button data-act="saveaer">Guardar minutos</button> <span id="aermsg" class="okmsg"></span></div></section>`}
let ob=null;
function alertMsg(t){const v=$('#view');if(v&&v.insertAdjacentHTML)v.insertAdjacentHTML('afterbegin',`<div class="warn">${esc(t)}</div>`)}
function tiles(k,opts,multi){return `<div class="tiles">${opts.map(([v,t,sub])=>`<button class="tile" data-act="${multi?'obm':'ob'}" data-k="${k}" data-v="${esc(v)}" aria-pressed="${multi?!!ob[k][v]:String(ob[k])===String(v)}">${esc(t)}${sub?`<small>${esc(sub)}</small>`:''}</button>`).join('')}</div>`}
function vOnb(p){
 if(!ob||ob.pid!==who)ob={pid:who,name:p.name||'',age:p.age||'',goal:p.goal||'Salud y movilidad',goalM:p.onboarded?Object.fromEntries((p.goal||'').split(', ').filter(Boolean).map(x=>[x,true])):{},zoneM:Object.fromEntries((p.zone||ZONES[0]).split(', ').map(x=>[x,true])),level:p.level||'Empezando',days:+p.days||3,place:p.place||'Gimnasio',zone:p.zone||ZONES[0],inj:{...(p.inj||{})},wd:{...(p.wd||wdDays(+p.days||3))},shSt:shSt(p),cond:!!p.cond,custom:!!p.custom,split:p.split||'grupos',lbSev:p.lbSev||'leve'};
 return `<section class="card onb"><h2>Hagamos tu plan</h2><p class="small">Toca una opción en cada pregunta. Lo puedes cambiar después en Perfil.</p>
 <div class="grid2"><label>¿Cómo te llamamos?<input id="o-name" value="${esc(ob.name)}" placeholder="Lu, Omar, Olga…" autocomplete="nickname"></label><label>Edad<input id="o-age" inputmode="numeric" value="${esc(ob.age)}" placeholder="Años"></label></div>
 <h3>Tus metas</h3><p class="small">Puedes elegir varias.</p>${tiles('goalM',[['Bajar grasa','Bajar grasa'],['Ganar músculo','Ganar músculo'],['Tonificar (más músculo y menos grasa)','Tonificar','más músculo, menos grasa'],['Fuerza','Más fuerza'],['Salud y movilidad','Salud y movilidad']],true)}
 <h3>Experiencia con pesas</h3>${tiles('level',[['Empezando','Empezando','o volviendo'],['Algo de experiencia','Algo','menos de 1 año'],['Ya entreno','Ya entreno','1 año o más']])}
 <h3>¿Qué días vas a entrenar?</h3>${tiles('wd',WD.map(x=>[x[0],x[1]]),true)}<p class="small">${(()=>{const n=Object.values(ob.wd).filter(Boolean).length;return n<2?'Marca al menos 2 días.':n>5?n+' días: la app arma 5 de fuerza y el resto queda para cardio o descanso.':n+' días de fuerza por semana.'})()} Son una guía: si cambias de día, la app sigue con la sesión que te toca.</p>
 <h3>Cómo quieres dividir la semana</h3>${tiles('split',[['grupos','Un grupo por día','pecho, espalda, pierna…'],['tren','Superior e inferior'],['completo','Cuerpo completo','todo cada día']])}
 <h3>Dónde entrenas</h3>${tiles('place',[['Gimnasio','Gimnasio'],['Casa','Casa','con mancuernas']])}
 <h3>Zonas a priorizar</h3><p class="small"${ob.zoneWarn?' style="color:var(--warn);font-weight:700"':''}>${ob.zoneWarn?'Máximo 2 zonas. Quita una para elegir otra.':'Elige hasta 2.'}</p>${tiles('zoneM',ZONES.map(z=>[z,z==='Ninguna en especial'?'Todo por igual':z]),true)}
 <h3>Lesiones o molestias</h3>${tiles('inj',Object.entries(INJ).map(([k,v])=>[k,v]),true)}
 ${ob.inj.lumbar?`<h3>¿Cómo es la molestia de espalda baja?</h3>${tiles('lbSev',[['leve','Leve','va y viene'],['fuerte','Fuerte','o baja por la pierna']])}`:''}
 ${ob.inj.hombro?`<h3>¿Qué autorizó el médico para el hombro?</h3>${tiles('shSt',[['no','Nada todavía','o no sé'],['limite','Con límite','poco y liviano'],['si','Sin límite']])}`:''}
 <label class="chk" style="margin-top:14px"><input type="checkbox" id="o-cond" ${ob.cond?'checked':''}> Presión alta, problema del corazón, embarazo u otra condición médica</label>
 <label class="chk"><input type="checkbox" id="o-custom" ${ob.custom?'checked':''}> Prefiero armar mi propia rutina</label>
 <button class="pri big2" data-act="onb">Ver mi plan</button></section>`;
}
function vHist(){
 const L=S.sessions.filter(s=>s.pid===who).sort((a,b)=>b.ts-a.ts);
 if(!L.length)return `<h3 style="margin:18px 4px 8px">Sesiones</h3><p class="small" style="margin:0 4px">La primera aparece aquí al guardarla en Hoy.</p>`;
 return `<h3 style="margin:18px 4px 8px">Sesiones</h3><div class="mlist">${L.map(s=>{const sets=s.items.reduce((a,it)=>a+it.sets.filter(x=>x.done||+x.r>0).length,0),vol=Math.round(s.items.reduce((a,it)=>a+it.sets.reduce((b,x)=>b+(+x.w||0)*(+x.r||0),0),0));
  return `<details class="mrow hrow"><summary><div class="mdate"><b>${esc(fmtD(s.date).split(' ')[0])}</b><span>${esc(fmtD(s.date).split(' ').slice(1).join(' '))}</span></div><div><b>${esc(dayOf(who,s.day).name||s.day)}</b><div class="small">${s.items.length} ejercicios · ${sets} series${vol?` · ${vol.toLocaleString('es-CO')} kg movidos`:''}${cardDone(s.day,s.date)?` · ${cardDone(s.day,s.date)} min de cardio`:''}</div></div></summary>
  <div class="hdet">${s.items.map(it=>`<div class="small"><b>${esc(EX[it.ex]?.n||it.ex)}</b>: ${it.sets.map(x=>`${+x.w?esc(x.w)+' kg × ':''}${esc(x.r)}`).join(', ')}${it.pain?' (dolor)':''}</div>`).join('')}${s.note?`<div class="small">${esc(s.note)}</div>`:''}<button class="ghostbtn" style="margin-top:6px" data-act="reopen" data-ts="${s.ts}">Reabrir esta sesión</button><button class="ghostbtn delbtn" data-act="delsess" data-ts="${s.ts}">Borrar esta sesión</button></div></details>`}).join('')}</div>`;
}
function exList(pid){const set=new Set();S.sessions.filter(s=>s.pid===pid).forEach(s=>s.items.forEach(i=>{if(i.sets.some(x=>+x.w>0||+x.r>0))set.add(i.ex)}));return[...set]}
function vProg(){
 const exs=exList(who);if(!chartEx||!exs.includes(chartEx))chartEx=exs[0]||'';
 const hasM=S.measures.some(m=>m.pid===who);
 if(!exs.length&&!hasM)return `<section class="empty"><svg viewBox="0 0 240 140" class="emptyart" aria-hidden="true"><circle cx="120" cy="72" r="58" fill="var(--accsoft)"/><path d="M70 100 L100 76 L124 88 L170 48" stroke="var(--acc)" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="170" cy="48" r="9" fill="var(--ink)"/></svg><h2>Aquí verás tu progreso</h2><p>Cuando guardes tu primera sesión aparecen tus pesos, tus series por semana y, con las medidas, tu cintura.</p></section>`;
 const mine=S.sessions.filter(s=>s.pid===who),mo=mine.filter(s=>daysBetween(s.date,today())<30).length;
 const vol={};mine.filter(s=>daysBetween(s.date,today())<7).forEach(s=>s.items.forEach(i=>{let g=grpOf(i.ex);if(g==='Glúteo')g='Pierna';vol[g]=(vol[g]||0)+i.sets.filter(x=>x.done||+x.r>0).length}));
 const ws=Object.values(vol).reduce((a,v)=>a+v,0);
 const prs=prList(who);
 return `<h2>Progreso de ${esc(prof(who).name)}</h2>
 <div class="ptiles"><div class="ptile"><b>${mo}</b><span>sesiones en 30 días</span></div><div class="ptile"><b>${ws}</b><span>series esta semana</span></div><div class="ptile acc"><b>${prs.length}</b><span>récords personales</span></div></div>
 <section class="card"><h3>Fuerza</h3>${exs.length?`<div class="gchips">${exs.map(x=>`<button data-act="chartex" data-x="${x}" aria-pressed="${x===chartEx}">${esc(EX[x].n)}</button>`).join('')}</div><div class="bign" id="c1big"></div><svg class="chart" id="c1" role="img" aria-label="Fuerza por sesión"></svg>`:'<p class="small">Guarda sesiones para ver la gráfica.</p>'}</section>
 ${prs.length?`<section class="card"><h3>Récords recientes</h3>${prs.slice(0,4).map(r=>`<div class="prrow"><span class="trophy" aria-hidden="true">★</span><span><b>${esc(EX[r.ex].n)}</b><span class="small"> · ${fmtD(r.date)}</span></span><b>${esc(r.txt)}</b></div>`).join('')}</section>`:''}
 <div class="grid2c"><section class="card"><h3>Cintura</h3><div class="bign" id="c2big"></div><svg class="chart sm" id="c2" role="img" aria-label="Cintura"></svg></section>
 <section class="card"><h3>Peso</h3><div class="bign" id="c3big"></div><svg class="chart sm" id="c3" role="img" aria-label="Peso promedio"></svg></section></div>
 <section class="card"><h3>Series por grupo esta semana</h3><p class="small">La línea marca 10, lo recomendado para ganar músculo.</p>${['Pecho','Espalda','Pierna','Hombro','Brazos','Abdomen'].map(g=>{const v=vol[g]||0;return `<div class="gbar"><span>${g}</span><div class="gtrack"><i style="width:${Math.min(100,v/20*100)}%" class="${v>=10?'ok':''}"></i><em style="left:50%"></em></div><b>${v}</b></div>`}).join('')}</section>`;
}
function prList(pid){const best={},out=[];S.sessions.filter(s=>s.pid===pid).sort((a,b)=>a.ts-b.ts).forEach(s=>s.items.forEach(it=>{const e=EX[it.ex];if(!e||!cuenta(pid,it.ex)(it))return;const w=Math.max(0,...it.sets.map(x=>+x.w||0)),r=Math.max(0,...it.sets.map(x=>+x.r||0));const sc=w>0?w*(1+r/30):r;if(!(sc>0))return;const b=best[it.ex];if(b!==undefined&&sc>b+1e-9)out.push({ex:it.ex,date:s.date,txt:w>0?`${w} kg × ${r}`:`${r} ${e.t?'s':'reps'}`});if(b===undefined||sc>b)best[it.ex]=sc}));return out.reverse()}
function series(){
 const pid=who,out={};
 if(chartEx){const e=EX[chartEx],ok=cuenta(pid,chartEx);out.c1=S.sessions.filter(s=>s.pid===pid).sort((a,b)=>a.ts-b.ts).map(s=>{const it=s.items.find(i=>i.ex===chartEx);if(!it||!ok(it))return null;const w=Math.max(...it.sets.map(x=>+x.w||0));const r=Math.max(...it.sets.map(x=>+x.r||0));const y=w>0?(e.t?w:Math.round(w*(1+r/30)*10)/10):r;return y>0?{x:s.date,y}:null}).filter(Boolean);out.c1u=e.t?'s':(out.c1.length&&S.sessions.some(s=>s.pid===pid&&s.items.some(i=>i.ex===chartEx&&i.sets.some(x=>+x.w>0)))?'kg (máximo estimado)':'reps')}
 const ms=S.measures.filter(m=>m.pid===pid).sort((a,b)=>a.ts-b.ts);
 out.c2=ms.filter(m=>+m.cintura>0).map(m=>({x:m.date,y:+m.cintura}));
 const ws=ms.filter(m=>+m.peso>0);out.c3=ws.map((m,i)=>{const sl=ws.slice(Math.max(0,i-3),i+1);return{x:m.date,y:Math.round(sl.reduce((s,v)=>s+(+v.peso),0)/sl.length*10)/10}});
 return out;
}
function line(svg,pts,unit,big,goodDown){
 if(!svg)return;const W=svg.clientWidth||320,H=svg.classList.contains('sm')?130:190,P=8;
 if(big){if(!pts.length)big.innerHTML='<span class="small">Sin datos todavía</span>';else{const v=pts.at(-1).y,d=Math.round((v-pts[0].y)*10)/10,good=goodDown?d<0:d>0;big.innerHTML=`${esc(v)}<small> ${esc(unit)}</small>${pts.length>1&&d?`<span class="delta ${good?'up':'dn'}">${d>0?'▲ +':'▼ '}${d}</span>`:''}`}}
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 if(pts.length<2){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="currentColor" font-size="13" opacity=".6">${pts.length?'Un registro más y aparece la línea':'Sin datos todavía'}</text>`;return}
 const ys=pts.map(p=>p.y),mn=Math.min(...ys),mx=Math.max(...ys),rg=mx-mn||1,id='g'+svg.id;
 const X=i=>P+i*(W-2*P)/(pts.length-1),Y=v=>H-22-(v-mn)/rg*(H-48);
 const d=pts.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(p.y).toFixed(1)).join(' ');
 svg.innerHTML=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--acc)" stop-opacity=".35"/><stop offset="1" stop-color="var(--acc)" stop-opacity="0"/></linearGradient></defs>
 <path d="${d} L${X(pts.length-1).toFixed(1)} ${H-22} L${X(0).toFixed(1)} ${H-22} Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
 ${pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.y)}" r="${i===pts.length-1?6:3.5}" fill="${i===pts.length-1?'var(--acc)':'var(--surface)'}" stroke="var(--acc)" stroke-width="2.5"/>`).join('')}
 <text x="${P}" y="${H-5}" font-size="11" fill="currentColor" opacity=".6">${fmtD(pts[0].x)}</text><text x="${W-P}" y="${H-5}" font-size="11" fill="currentColor" opacity=".6" text-anchor="end">${fmtD(pts.at(-1).x)}</text>`;
}
let ro=null;
function drawCharts(){const s=series(),p=prof(who);line($('#c1'),s.c1||[],s.c1u||'',$('#c1big'));line($('#c2'),s.c2,'cm',$('#c2big'),true);line($('#c3'),s.c3,'kg',$('#c3big'),/grasa|Tonificar/.test(p.goal||''))}
function vMed(){
 const p=prof(who),ms=S.measures.filter(m=>m.pid===who).sort((a,b)=>b.ts-a.ts);
 const lastM=ms.find(m=>+m.cintura>0);const due=!lastM||daysBetween(lastM.date,today())>=28;
 const F=[['cintura','Cintura','cm'],['cadera','Cadera','cm'],['brazo','Brazo','cm'],['muslo','Muslo','cm'],['peso','Peso','kg']];
 const of=k=>ms.filter(m=>+m[k]>0),stat=(k,lab,u)=>{const L=of(k);if(!L.length)return `<div class="mtile"><div class="ml">${lab}</div><div class="mv">–</div><div class="md">Sin registro</div></div>`;const v=+L[0][k],d=L.length>1?Math.round((v-+L.at(-1)[k])*10)/10:null,good=d!==null&&((k==='cintura'||(k==='peso'&&/grasa|Tonificar/.test(p.goal)))?d<0:d>0);
  return `<div class="mtile"><div class="ml">${lab}</div><div class="mv">${esc(v)}<small> ${u}</small></div><div class="md ${d===null?'':d===0?'':good?'up':'dn'}">${d===null?'Primer registro':(d>0?'▲ +':d<0?'▼ ':'')+(d||'Sin cambio')+(d?' '+u:'')+' desde el inicio'}</div></div>`};
 const prevOf=(m,k)=>{const L=of(k);const i=L.indexOf(m);return L[i+1]};
 return `<h2>Medidas de ${esc(p.name)}</h2>
 <div class="mtiles">${stat('cintura','Cintura','cm')}${stat('peso','Peso','kg')}</div>
 <section class="card"><h3>Medidas del mes ${due?'<span class="pill acc">Toca medir</span>':'<span class="pill">Próxima en '+(28-daysBetween(lastM.date,today()))+' días</span>'}</h3>
 <p class="small">De pie, en ayunas y siempre en el mismo punto.</p>
 <div class="grid mgrid"><label>Cintura<span class="unit"><input id="mc" inputmode="decimal" placeholder="0"><i>cm</i></span></label><label>Cadera<span class="unit"><input id="mh" inputmode="decimal" placeholder="0"><i>cm</i></span></label><label>Brazo<span class="unit"><input id="mb" inputmode="decimal" placeholder="0"><i>cm</i></span></label><label>Muslo<span class="unit"><input id="mm" inputmode="decimal" placeholder="0"><i>cm</i></span></label></div>
 <button class="pri big2" data-act="savemes">Guardar medidas</button><p id="medmsg" class="small" style="color:var(--warn)"></p></section>
 <section class="card"><h3>Peso de la semana</h3><p class="small">Misma hora cada semana. La gráfica usa el promedio, porque el peso de un día sube y baja.</p>
 <div class="row"><span class="unit" style="max-width:160px"><input id="mp" inputmode="decimal" placeholder="0" aria-label="Peso en kg"><i>kg</i></span><button class="pri" data-act="savepeso">Guardar peso</button></div><p id="pesomsg" class="small" role="status" style="color:var(--warn)"></p></section>
 ${ms.length?`<h3 style="margin:18px 4px 8px">Historial</h3><div class="mlist">${ms.map((m,i)=>`<div class="mrow${i===0?' new':''}"><div class="mdate"><b>${esc(fmtD(m.date).split(' ')[0])}</b><span>${esc(fmtD(m.date).split(' ').slice(1).join(' '))}</span></div><div class="mchips">${F.filter(([k])=>+m[k]>0).map(([k,lab,u])=>{const pv=prevOf(m,k),d=pv?Math.round((+m[k]-+pv[k])*10)/10:null;return `<span class="mchip"><b>${esc(m[k])}</b> ${u} <small>${lab}${d?` <em class="${(k==='cintura'?d<0:d>0)?'up':'dn'}">${d>0?'+':''}${d}</em>`:''}</small></span>`}).join('')}</div></div>`).join('')}</div>`:'<p class="small" style="margin:14px 4px">Tus registros van a aparecer aquí.</p>'}`;
}
function vPerfil(){
 const p=prof(who),r=routine(who);
 let h=`<h2>Perfil de ${esc(p.name||'esta persona')}</h2><p class="small">Cada persona pone sus datos y la app arma la rutina según edad, meta, lugar y lesiones.</p><button class="ghostbtn delbtn" style="margin:0 0 14px" data-act="rmperson">Eliminar este perfil</button><section class="card"><div class="grid">
 <label>Nombre<input id="pname" value="${esc(p.name)}"></label>
 <label>Edad<input id="page" inputmode="numeric" value="${esc(p.age||'')}"></label>
 <label>Peso inicial (kg)<input id="pweight" inputmode="decimal" value="${esc(p.weight||'')}"></label>
 <label>División de la semana<select id="psplit">${[['grupos','Un grupo por día'],['tren','Superior e inferior'],['completo','Cuerpo completo']].map(([v,t])=>`<option value="${v}" ${(p.split||'grupos')===v?'selected':''}>${t}</option>`).join('')}</select></label>
 <div><p class="meta" style="margin:0 0 6px">Metas</p>${['Bajar grasa','Ganar músculo','Tonificar (más músculo y menos grasa)','Fuerza','Salud y movilidad'].map((o,i)=>`<label class="chk" style="margin:0 0 4px"><input type="checkbox" id="pgoal-${i}" data-v="${esc(o)}" ${(p.goal||'').split(', ').includes(o)?'checked':''}> ${esc(o.replace(' (más músculo y menos grasa)',''))}</label>`).join('')}</div>
 <label>Experiencia<select id="plevel">${['Empezando','Algo de experiencia','Ya entreno'].map(o=>`<option ${p.level===o?'selected':''}>${o}</option>`).join('')}</select></label>
 <div><p class="meta" style="margin:0 0 6px">Zonas a priorizar (hasta 2)</p><p class="small" id="pzonemsg" style="color:var(--warn)"></p>${ZONES.slice(1).map((o,i)=>`<label class="chk" style="margin:0 0 4px"><input type="checkbox" id="pzone-${i}" data-v="${esc(o)}" ${(p.zone||'').split(', ').includes(o)?'checked':''}> ${esc(o)}</label>`).join('')}</div>
 <div><p class="meta" style="margin:0 0 6px">Días que entrena (guía: puedes ir otro día)</p><div class="tiles">${WD.map(x=>`<label class="chk" style="margin:0 8px 0 0"><input type="checkbox" id="pwd-${x[0]}" ${(p.wd||wdDays(+p.days||3))[x[0]]?'checked':''}> ${x[1]}</label>`).join('')}</div></div>
 <label>Dónde entrena<select id="pplace">${['Gimnasio','Casa'].map(o=>`<option ${p.place===o?'selected':''}>${o}</option>`).join('')}</select></label></div>
 <h3 style="margin-top:8px">Lesiones o molestias</h3><div class="grid">${Object.entries(INJ).map(([k,v])=>`<label class="chk"><input type="checkbox" id="pinj-${k}" ${p.inj[k]?'checked':''}> ${v}</label>`).join('')}</div>
 <label>Detalle<textarea id="pinj" rows="2">${esc(p.injTxt||'')}</textarea></label>
 <label class="chk"><input type="checkbox" id="pcond" ${p.cond?'checked':''}> Presión alta, problema del corazón, embarazo u otra condición médica</label>
 <label class="chk"><input type="checkbox" id="pcustom" ${p.custom?'checked':''}> Quiero elegir mis propios ejercicios</label>`;
 if(p.inj.hombro)h+=`<h3 style="margin-top:12px">Hombro</h3><label>¿Qué autorizó el médico o fisioterapeuta?<select id="pshst">${[['no','Todavía nada de hombro'],['limite','Hombro con límite (poco y liviano)'],['si','Hombro sin límite']].map(([v,t])=>`<option value="${v}" ${shSt(p)===v?'selected':''}>${t}</option>`).join('')}</select></label><label>Nota para recordar (opcional, sale como aviso en Hoy)<input id="pshnote" value="${esc(p.shNote||'')}"></label>`;
 if(p.inj.lumbar)h+=`<h3 style="margin-top:12px">Espalda baja</h3><label>¿Cómo es la molestia?<select id="plbsev">${[['leve','Leve, va y viene'],['fuerte','Fuerte, o baja por la pierna']].map(([v,t])=>`<option value="${v}" ${(p.lbSev||'leve')===v?'selected':''}>${t}</option>`).join('')}</select></label>`+(LBS(p)?`<p class="small">¿Te pasa alguna de estas? Si no, deja todo sin marcar.</p>${FLAGS.map((f,i)=>`<label class="chk"><input type="checkbox" id="pflag-${i}" ${(p.flags||[])[i]?'checked':''}> ${f}</label>`).join('')}`:'');
 h+=`<div class="row"><button class="pri" data-act="saveprof">Guardar perfil</button><span id="profmsg" class="okmsg"></span></div></section>`;
 h+=`<section class="card"><h3>${p.custom?'Tu rutina':'Tu plan de la semana'}</h3>${r.days.map((d,i)=>`<p><b>Sesión ${i+1} · ${esc(d.name)}:</b> ${d.ex.map(x=>`<span class="pill">${esc(EX[x]?.n||x)}${allowed(who,x)?'':' (bloqueado)'}</span>`).join('')}</p>`).join('')}<p class="small"><b>Cardio:</b> ${esc(r.cardio.txt.split('. ')[0])}.</p><details class="why"><summary>Por qué este plan</summary><ul>${r.why.map(w=>`<li class="small">${esc(w)}</li>`).join('')}</ul><p class="small">${esc(r.cardio.txt)}</p></details></section>`+(p.custom?editor(p):'');
 h+=`<section class="card"><h3>Tu contraseña</h3><p class="small">Ponla una vez y entras con tu correo y esta contraseña, sin esperar enlaces.</p><form id="setpwf"><label>Contraseña nueva<input id="newpw" type="password" autocomplete="new-password" minlength="6" required></label><button type="submit">Guardar contraseña</button></form><p id="setpwmsg" class="okmsg"></p></section>`;
 if(p.weight)h+=`<section class="card"><h3>Proteína orientativa</h3><p>Entre ${Math.round(p.weight*1.0)} y ${Math.round(p.weight*1.6)} g al día, repartida en las comidas. Es un rango de estudios, no un plan; con enfermedad renal u otra condición, consulta antes.</p></section>`;
 return h;
}
function editor(p){const cd=migrate(p),opts=Object.entries(EX).map(([k,e])=>`<option value="${k}">${esc(e.n)}</option>`).join('');
 return `<section class="card"><h3>Editar tu rutina</h3><p class="small">Carga tu rutina tal como la haces: un bloque por sesión.</p>${cd.map((d,di)=>`<div class="card" style="background:var(--bg)"><label>Nombre de la sesión<input id="cdn-${di}" data-cdn="${di}" value="${esc(d.name)}"></label>
 <div>${d.ex.map((x,xi)=>`<span class="pill">${esc(EX[x]?.n||x)} <button class="x" data-act="cdrm" data-di="${di}" data-xi="${xi}" aria-label="Quitar ${esc(EX[x]?.n||x)}">×</button></span>`).join('')||'<span class="small">Sin ejercicios todavía.</span>'}</div>
 <div class="row" style="margin-top:8px"><select id="cdadd-${di}" aria-label="Ejercicio para añadir" style="flex:1">${opts}</select><button data-act="cdadd" data-di="${di}">Añadir</button></div>
 <button data-act="cdrmday" data-di="${di}" style="margin-top:8px">Quitar esta sesión</button></div>`).join('')}
 <button data-act="cdaddday">+ Añadir sesión</button>
 <h3 style="margin-top:14px">Ejercicio que no está en la lista</h3><div class="grid"><label>Nombre<input id="cx-n" placeholder="Por ejemplo hack squat"></label><label>Reps mínimas<input id="cx-lo" inputmode="numeric" value="8"></label><label>Reps máximas<input id="cx-hi" inputmode="numeric" value="12"></label><label>Subir de a (kg)<input id="cx-inc" inputmode="decimal" value="2.5"></label></div><button data-act="cxadd">Crear ejercicio</button> <span id="cxmsg" class="okmsg"></span></section>`;
}
function vLib(){
 const p=prof(who),tech=p.tech||{};
 return `<h2>Ejercicios</h2>${p.custom?'<p>Toca Añadir a A o B para armar tus rutinas, y Quitar para sacarlo.</p>':'<p>Marca "Técnica revisada" cuando alguien haya revisado que el ejercicio se hace bien. Es una de las condiciones para pasar al siguiente escalón.</p>'}
 ${Object.entries(EX).map(([k,e])=>`<div class="card"><h3>${esc(e.n)}</h3><div class="meta">${esc(e.pat)} · ${esc(e.eq)}${e.next?' · siguiente: '+esc(EX[e.next].n):''}${allowed(who,k)?'':' · bloqueado hasta autorización del hombro'}</div>
 <ul>${e.c.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>
 <div class="row"><label class="chk" style="margin:0"><input type="checkbox" id="tech-${k}" data-tech="${k}" ${tech[k]?'checked':''}> Técnica revisada</label></div>
 ${pics(k)}<div class="links"><a href="${vidEx(k,e.n)}" target="_blank" rel="noopener">${VID[k]?'Ver video':'Buscar video de técnica'}</a></div></div>`).join('')}`;
}

// ---- eventos ----
const igual=v=>JSON.stringify(!v||v===''?null:typeof v==='object'&&!Array.isArray(v)?Object.entries(v).filter(x=>x[1]).sort():v);
function saveProfPatch(patch){const cur=S.profiles[who]||{},k='p_'+who;const v={...cur,...patch,type:'profile',pid:who};S.profiles[who]=v;
 const pend=Q.has(k)?JSON.parse(Q.get(k)):null;
 if(pend&&!pend._p){put(k,v);return} // perfil recién creado que aún no se envía
 put(k,{...v,_p:{...pend?._p,...Object.fromEntries(Object.entries(patch).filter(([x,y])=>igual(y)!==igual(cur[x])))}})}
document.addEventListener('click',ev=>{
 {const dg=ev.target.closest&&ev.target.closest('[data-goto]');if(dg){goPage(+dg.dataset.goto);return}}
 const b=ev.target.closest('button,img[data-act="zoom"]');if(!b)return;
 if(b.dataset.who){who=b.dataset.who;draft=null;render();window.scrollTo(0,0);return}
 if(b.dataset.tab){tab=b.dataset.tab;render();window.scrollTo(0,0);return}
 const a=b.dataset.act,i=+b.dataset.i;
 if(a==='delsess'){if(b.dataset.day&&!(draft&&draft.pid===who&&draft.day===b.dataset.day))draft=stored(who,b.dataset.day)||draft;askDel(+b.dataset.ts||0);return}
 if(a==='delno'){$('#deldlg').close();return}
 if(a==='delyes'){doDel(+b.dataset.ts||0,b);return}
 if(a==='reopen'){reopen(+b.dataset.ts);return}
 if(a==='reopgo'){const s=S.reop.find(x=>x.pid===who&&x.ts===+b.dataset.ts);if(!s)return;if(draft&&draft.from===s.ts)draft.open=true;else{const sd=stored(who,s.day);if(sd&&sd.from===s.ts){draft=sd;draft.open=true}else if(hasDone()||hasDone(sd)){toast('Primero guarda la sesión que tienes en curso');return}else draft=reopDraft(s)}render();window.scrollTo(0,0);return}
 if(a==='open'){const k=b.dataset.day,ro=S.reop.find(s=>s.pid===who&&s.day===k&&s.date===today());if(draft&&draft.pid===who&&draft.day===k){}else if(stored(who,k))draft=stored(who,k);else if(ro)draft=reopDraft(ro);else{const items=mkItems(who,k);if(!items.length){toast('Agrega al menos un ejercicio a esta sesión');return}draft={pid:who,day:k,date:today(),items}}draft.open=true;if(!draft.from&&!draft.touch&&!hasDone())draft.items=mkItems(who,k);hoyEs();draft.g=draft.g&&draft.g.p!==undefined?draft.g:{p:0};if(!draft.from)draft.start=draft.start||Date.now();render();window.scrollTo(0,0);return}
 if(a==='sumclose'){lastSum=null;render();return}
 if(a==='chartex'){chartEx=b.dataset.x;render();return}
 if(a==='tmin'){saveProfPatch({tmin:+b.dataset.v});if(draft&&draft.pid===who&&!hasDone()){drop(draft);draft=null}render();return}
 if(a==='egrp'){addGrp=b.dataset.g;render();return}
 if(a==='eswp'){const x=b.dataset.x;swapX=swapX&&swapX.x===x&&swapX.day===b.dataset.day?null:{day:b.dataset.day,x};if(swapX)addGrp=pickGrp(x);render();return}
 if(a==='etap'&&swapX&&swapX.day===b.dataset.day&&b.dataset.x!==swapX.x){const k=b.dataset.day,x=b.dataset.x,f=swapX.x;swapX=null;editCd(cd=>{const d=cd.find(y=>y.key===k);if(!d)return;d.ex=d.ex.filter(y=>y!==x);const j=d.ex.indexOf(f);if(j>=0)d.ex[j]=x;else d.ex.push(x)});toast('Listo: '+EX[x].n+' en lugar de '+EX[f].n);return}
 if(a==='etap'){const k=b.dataset.day,x=b.dataset.x;editCd(cd=>{const d=cd.find(y=>y.key===k);if(!d)return;const j=d.ex.indexOf(x);if(j>=0)d.ex.splice(j,1);else{const ci=d.ex.findIndex(y=>EX[y]?.pat==='Core');if(EX[x]?.pat!=='Core'&&ci>=0)d.ex.splice(ci,0,x);else d.ex.push(x)}});return}
 if(a==='ebuild'){const D=routine(who).days;saveProfPatch({custom:true,cdays:D.map((d,i)=>({key:'c'+i+'_'+Date.now(),name:'Entrenamiento '+(i+1),ex:[]}))});replan();editDay=prof(who).cdays[0].key;render();const el=document.getElementById('sb-0');if(el&&el.scrollIntoView)el.scrollIntoView();return}
 if(a==='edit'){swapX=null;editDay=editDay===b.dataset.day?null:b.dataset.day;render();return}
 if(a==='esug'){saveProfPatch({custom:false,cdays:null});editDay=null;replan();render();return}
 if(a==='emv'||a==='erm'||a==='eadd'){const k=b.dataset.day,x=b.dataset.x;editCd(cd=>{const d=cd.find(y=>y.key===k);if(!d)return;const j=d.ex.indexOf(x);if(a==='erm'&&j>=0)d.ex.splice(j,1);if(a==='emv'&&j>=0){const t=j+(+b.dataset.d);if(t>=0&&t<d.ex.length){[d.ex[j],d.ex[t]]=[d.ex[t],d.ex[j]]}}if(a==='eadd'){const v=$('#eadd-'+b.dataset.i)?.value;if(v&&!d.ex.includes(v))d.ex.push(v)}});return}
 if(a==='jump'){const el=document.getElementById('sb-'+b.dataset.k);if(el&&el.scrollIntoView)el.scrollIntoView({behavior:RM()?'auto':'smooth'});return}
 if(a==='close'){draft.open=false;draft.showIdx=false;altOpen=null;render();window.scrollTo(0,0);return}
 if(a==='idx'){altOpen=null;draft.showIdx=!draft.showIdx;render();return}
 if(a==='goto'){goPage(+b.dataset.p);return}
 if(a==='mvup'||a==='mvdn'){const j=a==='mvup'?i-1:i+1,L=draft.items;if(j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];altOpen=null;render();return}
 if(a==='wok'){render();return}
 if(a==='comp'){hoyEs();const it=draft.items[i],was=exDone(it);if(was)uncomplete(it);else completeAll(it);render();if(!was&&!faltaKg(it)&&!revisaR(it))setTimeout(()=>{if(draft&&draft.g&&draft.g.p===i+1&&draft.items[i]===it&&exDone(it))goPage(i+2)},900);return}
 if(a==='gstart'){draft.g={i:-1};draft.start=draft.start||Date.now();render();window.scrollTo(0,0);return}
 if(a==='gnext'){draft.g.i=Math.min(draft.items.length,draft.g.i+1);render();window.scrollTo(0,0);return}
 if(a==='gprev'){draft.g.i=Math.max(-1,draft.g.i-1);render();window.scrollTo(0,0);return}
 if(a==='gexit'){draft.g=null;render();window.scrollTo(0,0);return}
 if(a==='skipday'){const D=routine(who).days,i=D.findIndex(d=>d.key===draft.day),nd=(D[(i+1)%D.length]||D[0]).key;draft={pid:who,day:nd,date:today(),items:mkItems(who,nd)};render();return}
 if(a==='pickday'){const nd=b.dataset.day;draft={pid:who,day:nd,date:today(),items:mkItems(who,nd)};render()}
 if(a==='rmset'){const L=draft.items[i].sets;if(L.length>1)L.pop();render();return}
 if(a==='kgt'){const it=draft.items[i],on=!verKg(it);it.kg=on;if(!on)it.sets.forEach(x=>{x.w=0;x.own=false;x.pr=false});render();return}
 if(a==='addset'){const l=draft.items[i].sets.at(-1)||{w:0,r:EX[draft.items[i].ex].lo};draft.items[i].sets.push({w:l.w,r:l.r,f:'',done:false,rc:true});render()}
 if(a==='st'){const it=draft.items[i],j=+b.dataset.j,x=it.sets[j],k=b.dataset.k,v=Math.max(0,Math.round(((+x[k]||0)+(+b.dataset.d))*10)/10);if(k==='w')setKg(it,j,v);else setR(it,j,v);render()}
 if(a==='restm'){restEnd-=15000;restTick();return}
 if(a==='restp'){restEnd+=15000;if(!restIv)startRest(Math.ceil((restEnd-Date.now())/1000));restTick();return}
 if(a==='restskip'){stopRest();return}
 if(a==='done'){hoyEs();const it=draft.items[i],x=it.sets[+b.dataset.j];x.auto=false;markSet(it,x);{const pi=it.ss?draft.items.findIndex(y=>y.ex===it.ss):-1;const first=pi>i;startRest(first?15:(dose(who,it.ex).rest||60))}const nx=draft.items[i].sets[+b.dataset.j+1];if(nx&&!nx.done&&!nx.own){nx.w=x.w;}copyR(it,+b.dataset.j);render()}
 if(a==='undo'){Object.assign(draft.items[i].sets[+b.dataset.j],{done:false,auto:false,pr:false});render()}
 if(a==='feel'){draft.items[i].sets[+b.dataset.j].f=b.dataset.f;render()}
 if(a==='sspair'){const it=draft.items[i],U={...(prof(who).ssu||{})};if(it.ss&&EX[it.ss]){const o=draft.items.find(y=>y.ex===it.ss);U[it.ex]='-';U[it.ss]='-';if(o)o.ss='';it.ss='';toast('Superserie quitada')}else{const nx=draft.items[i+1];if(!nx)return;U[it.ex]=nx.ex;U[nx.ex]=it.ex;it.ss=nx.ex;nx.ss=it.ex;toast('Superserie: '+EX[it.ex].n+' + '+EX[nx.ex].n+'. La app la recuerda.')}saveProfPatch({ssu:U});render();return}
 if(a==='lsalt'){altOpen=altOpen&&altOpen.l&&altOpen.i===i?null:{i,m:'hoy',l:1};render();const sh=$('.sheet.idx'),rw=sh&&sh.querySelectorAll('.irow')[i];if(altOpen&&rw){const s=sh.getBoundingClientRect(),q=rw.getBoundingClientRect();if(q.bottom>s.bottom)sh.scrollTop+=q.top-s.top-sh.querySelector('.ihead').offsetHeight-4}return}
 if(a==='alts'){const m=b.dataset.m;if(b.dataset.l){altOpen={i,m,l:1};render();return}altOpen=altOpen&&altOpen.i===i&&altOpen.m===m?null:{i,m};render();return}
 if(a==='altpick'){const x=b.dataset.x,it=draft.items[i],f=it.ex,m=altOpen&&altOpen.m;altOpen=null;const ni=mkItem(who,x);if(it.sets.some(y=>y.done))draft.items.splice(i+1,0,ni);else{draft.items[i]=ni;draft.items.forEach(y=>{if(y.ss===f)y.ss=''})}if(m==='siempre'){const p=prof(who);if(p.custom){saveProfPatch({cdays:migrate(p).map(d=>({...d,ex:d.ex.map(y=>y===f?x:y)}))})}else{const sw={...(p.swap||{})};for(const k in sw)if(sw[k]===f)sw[k]=x;sw[f]=x;delete sw[x];saveProfPatch({swap:sw})}toast(EX[x].n+' reemplaza a '+EX[f].n+' en tu plan')}else toast('Hoy: '+EX[x].n+' en lugar de '+EX[f].n);render();return}
 if(a==='advance'){const ex=draft.items[i].ex,nx=EX[ex].next,p=prof(who);if(p.custom){saveProfPatch({cdays:migrate(p).map(d=>({...d,ex:d.ex.map(x=>x===ex?nx:x)}))})}else{const adv={...(p.adv||{})};for(const k in adv)if(adv[k]===ex)adv[k]=nx;adv[ex]=nx;saveProfPatch({adv})}replan();render()}
 if(a==='newperson'){const id='u'+Date.now();who=id;tab='hoy';draft=null;S.profiles[id]={...BASE,type:'profile',pid:id};put('p_'+id,S.profiles[id]);render();return}
 if(a==='signout'){LS.del(CK);signOut().then(()=>location.reload());return}
 if(a==='rmperson'){askRm();return}
 if(a==='rmyes'){$('#deldlg').close();if(b.dataset.pid!==who)return;saveProfPatch({removed:true});who=ids()[0]||'';tab='hoy';draft=null;render();return}
 if(a==='cardst'){draft.cmin=Math.max(5,Math.min(120,cardGoal()+(+b.dataset.d)));render();return}
 if(a==='cardio'){hoyEs();const D=draft,was=cardDone(D.day,D.date);if(was)D.cmin=was;setCard(D.day,D.date,was?0:cardGoal());render();if(!was)setTimeout(()=>{if(draft===D&&D.g&&D.g.p===sumP()-1&&cardDone(D.day,D.date))goPage(sumP())},900);return}
 if(a==='savesession'){
  const items=draft.items.map(it=>({ex:it.ex,pain:it.pain,n:Math.max(it.sets.length,it.n||0),sets:it.sets.filter(x=>x.done).map(({w,r,f})=>({w,r,f}))})).filter(it=>it.sets.length);
  if(!items.length){$('#sessmsg').textContent=cardDone(draft.day,draft.date)?'El cardio ya quedó guardado. Para guardar la sesión, marca al menos una serie.':'Marca al menos una serie como hecha.';return}
  const ts=draft.from||dEnd(draft),s={type:'session',pid:who,day:draft.day,date:draft.date,ts,items,note:draft.note||''};
  const prs=draft.items.filter(it=>it.sets.some(x=>x.done&&x.pr)).map(it=>{const x=it.sets.filter(y=>y.done&&y.pr).sort((a,b)=>score(b.w,b.r)-score(a.w,a.r))[0];return `${EX[it.ex].n}: ${+x.w?x.w+' kg × ':''}${x.r}`});
  const mins=dMins(draft),nsets=items.reduce((a,it)=>a+it.sets.length,0),vol=Math.round(items.reduce((a,it)=>a+it.sets.reduce((b,x)=>b+(+x.w||0)*(+x.r||0),0),0)),dn=dName(draft),card=cardDone(draft.day,draft.date);
  S.reop=S.reop.filter(x=>!(x.pid===who&&x.ts===ts));S.sessions.push(s);put('s_'+ts,s);drop(draft);draft=null;stopRest();const upN=items.filter(it=>{const e=E(who,it.ex);return e.inc>0&&!e.t&&conKg(it)&&it.sets.length>=it.n&&it.sets.every(x=>(+x.r||0)>=e.hi&&x.f!=='dificil')}).map(it=>EX[it.ex].n);
  lastSum={ts,upN,card,name:dn,mins,nsets,vol,prs,streak:streak(who),week:weekSessions(who),tgt:routine(who).days.length};render();window.scrollTo(0,0);
 }
 if(a==='ob'){ob[b.dataset.k]=b.dataset.k==='days'?+b.dataset.v:b.dataset.v;render();return}
 if(a==='obm'){const k=b.dataset.k,v=b.dataset.v;ob[k][v]=!ob[k][v];if(k==='zoneM'){if(v===ZONES[0]&&ob[k][v])ob[k]={[v]:true};else if(v!==ZONES[0]){delete ob[k][ZONES[0]];if(ob[k][v]&&Object.keys(ob[k]).filter(z=>ob[k][z]).length>2){ob[k][v]=false;ob.zoneWarn=1}else ob.zoneWarn=0}}render();return}
 if(a==='zoom'){const k=b.dataset.x,fi=[...(b.closest('.fig')||b.parentElement).querySelectorAll('img')].map(x=>x.src),src=IMGS[k]?[thN(k,0),thN(k,1)]:fi,tt=EX[k]?EX[k].n:(b.dataset.t||'');if(src.length<2)return;const z=document.createElement('div');z.className='zoom';z.setAttribute('role','dialog');z.setAttribute('aria-label','Fotos de '+tt);z.innerHTML=`<div class="zhead"><b>${esc(tt)}</b><button class="zx" aria-label="Cerrar">✕</button></div><div class="zimgs"><figure><img src="${src[0]}" alt="Posición inicial"><figcaption>Inicio</figcaption></figure><figure><img src="${src[1]}" alt="Posición final"><figcaption>Final</figcaption></figure></div><p class="zfoot">Toca en cualquier parte para cerrar</p>`;z.addEventListener('click',()=>z.remove());document.body.appendChild(z);return}
 if(a==='fig'){const f=b.closest('.fig');if(!f)return;const n=+b.dataset.n;[...f.querySelectorAll('img,.svgpic')].forEach((el,k)=>el.classList.toggle('on',k===n));f.querySelectorAll('.figtabs button').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.n===n)));return}
 if(a==='onb'){ob.name=$('#o-name').value.trim();ob.age=$('#o-age').value;const nm=ob.name;if(!nm){$('#o-name').focus();$('#o-name').placeholder='Escribe un nombre';return}const nwd=Object.values(ob.wd).filter(Boolean).length;if(nwd<2){window.scrollTo(0,0);alertMsg('Marca al menos 2 días para entrenar.');return}const patch={name:nm,custom:$('#o-custom').checked,age:ob.age,goal:Object.keys(ob.goalM).filter(x=>ob.goalM[x]).join(', ')||'Salud y movilidad',level:ob.level,zone:Object.keys(ob.zoneM).filter(x=>ob.zoneM[x]).join(', ')||ZONES[0],shSt:ob.shSt,split:ob.split,lbSev:ob.lbSev,wd:{...ob.wd},days:Math.min(5,nwd),place:ob.place,cond:$('#o-cond').checked,inj:{...ob.inj},onboarded:true};ob=null;window.scrollTo(0,0);if(patch.custom&&!prof(who).cdays){patch.cdays=plan({...prof(who),...patch}).days}saveProfPatch(patch);draft=null;render();return}
 if(a==='cdadd'||a==='cdrm'||a==='cdrmday'||a==='cdaddday'){const p=prof(who);const cd=migrate(p).map(d=>({...d,ex:[...d.ex]}));const di=+b.dataset.di;
  if(a==='cdadd'){const v=$('#cdadd-'+di).value;if(cd[di].ex.includes(v)){toast(EX[v].n+' ya está en esta sesión');return}cd[di].ex.push(v)}if(a==='cdrmday'&&cd.length<2){toast('Tu rutina necesita al menos una sesión');return}if(a==='cdrm')cd[di].ex.splice(+b.dataset.xi,1);if(a==='cdrmday')cd.splice(di,1);if(a==='cdaddday')cd.push({key:'c'+Date.now(),name:'Entrenamiento '+(cd.length+1),ex:[]});
  saveProfPatch({cdays:cd});replan();render();return}
 if(a==='cxadd'){const n=$('#cx-n').value.trim();if(!n)return;const lo=+$('#cx-lo').value||8,hi=Math.max(lo,+$('#cx-hi').value||12);const id='x'+Date.now();const def={n,pat:'Propio',eq:'',lo,hi,inc:Math.max(0,num($('#cx-inc').value)||0),c:['Ejercicio creado por ti']};EX[id]=def;const p=prof(who);saveProfPatch({cex:{...(p.cex||{}),[id]:def}});render();const m=$('#cxmsg');if(m)m.textContent='Creado: ya aparece en la lista para añadir.';return}
 if(a==='saveaer'){const v=num($('#aermin').value);if(!(v>0))return;const ts=Date.now(),o={type:'aer',pid:who,date:today(),ts,min:v};S.aer.push(o);put('a_'+ts,o);render();$('#aermsg').textContent='Guardado.'}
 if(a==='savemes'){const o={type:'measure',pid:who,date:today(),ts:Date.now(),cintura:num($('#mc').value),cadera:num($('#mh').value),brazo:num($('#mb').value),muslo:num($('#mm').value)};{const mal=[['#mc','la cintura'],['#mh','la cadera'],['#mb','el brazo'],['#mm','el muslo']].find(([q])=>$(q).value.trim()&&!(num($(q).value)>0));if(mal){$('#medmsg').textContent='Revisa '+mal[1]+': escribe solo el número, por ejemplo 82,5.';return}}if(!(+o.cintura>0)){$('#medmsg').textContent='La cintura es la medida principal.';return}S.measures.push(o);put('m_'+o.ts,o);render();toast('Medidas guardadas')}
 if(a==='savepeso'){const v=num($('#mp').value);if(!(v>0)){$('#pesomsg').textContent='Escribe tu peso en kg, por ejemplo 70,5.';return}const o={type:'measure',pid:who,date:today(),ts:Date.now(),peso:v};S.measures.push(o);put('m_'+o.ts,o);render();toast('Peso guardado')}
 if(a==='saveprof'){if($('#pweight').value.trim()&&!(num($('#pweight').value)>0)){$('#profmsg').textContent='Revisa el peso: escribe solo el número, por ejemplo 70,5.';return}const cur=prof(who);const patch={name:$('#pname').value.trim()||cur.name,age:$('#page').value,weight:num($('#pweight').value)||'',goal:[...document.querySelectorAll('[id^=pgoal-]')].filter(x=>x.checked).map(x=>x.dataset.v).join(', ')||cur.goal,lbSev:$('#plbsev')?$('#plbsev').value:cur.lbSev,split:$('#psplit')?$('#psplit').value:cur.split,level:$('#plevel').value,zone:[...document.querySelectorAll('[id^=pzone-]')].filter(x=>x.checked).map(x=>x.dataset.v).join(', ')||ZONES[0],wd:Object.fromEntries(WD.map(x=>[x[0],$('#pwd-'+x[0]).checked])),days:Math.min(5,WD.filter(x=>$('#pwd-'+x[0]).checked).length)||cur.days,place:$('#pplace').value,injTxt:$('#pinj').value,cond:$('#pcond').checked,custom:$('#pcustom').checked,onboarded:true,inj:Object.fromEntries(Object.keys(INJ).map(k=>[k,$('#pinj-'+k).checked]))};
  {const n=Object.values(patch.wd).filter(Boolean).length;if(n<2){$('#profmsg').textContent='Marca al menos 2 días.';return}patch.days=Math.min(5,n)}
  if(patch.custom&&!cur.cdays){patch.cdays=plan({...cur,...patch}).days}
  if($('#pshst')){patch.shSt=$('#pshst').value;patch.shNote=$('#pshnote').value}
  if($('#pflag-0')){patch.flags=FLAGS.map((_,k)=>$('#pflag-'+k).checked);patch.flagsChecked=true}
  saveProfPatch(patch);replan();render();$('#profmsg').textContent='Perfil guardado.'}
 if(a==='add'||a==='rm'){const p=prof(who),d=b.dataset.d,ex=b.dataset.ex;const L=a==='add'?[...(p[d]||[]),ex]:(p[d]||[]).filter(x=>x!==ex);saveProfPatch({[d]:L});replan();render()}
});
document.addEventListener('input',ev=>{
 const t=ev.target;
 if(ob&&t.id==='o-name'){ob.name=t.value;return}
 if(ob&&t.id==='o-age'){ob.age=t.value;return}
 if(t.id==='snote'&&draft){draft.note=t.value;return}
 if(t.dataset.k&&draft&&t.dataset.i!==undefined){const it=draft.items[+t.dataset.i];if(t.dataset.k==='pain')it.pain=t.checked;else it.sets[+t.dataset.j][t.dataset.k]=t.value}
});
document.addEventListener('change',ev=>{
 const t=ev.target;
 if(t.id&&t.id.startsWith('pzone-')&&t.checked){const n=[...document.querySelectorAll('[id^=pzone-]')].filter(x=>x.checked).length;if(n>2){t.checked=false;const m=$('#pzonemsg');if(m)m.textContent='Máximo 2 zonas. Quita una para elegir otra.'}return}
 if(t.dataset.edn!==undefined){const i=+t.dataset.edn,v=t.value.trim();if(v)editCd(cd=>{if(cd[i])cd[i].name=v});return}
 if(t.dataset.cdn!==undefined){const cd=migrate(prof(who)).map(d=>({...d}));cd[+t.dataset.cdn].name=t.value.trim()||cd[+t.dataset.cdn].name;saveProfPatch({cdays:cd});return}
 if(t.id&&t.id.startsWith('pwd-')){const wd=Object.fromEntries(WD.map(x=>[x[0],!!$('#pwd-'+x[0])?.checked]));const n=Object.values(wd).filter(Boolean).length,m=$('#profmsg');if(n<2){if(m)m.textContent='Marca al menos 2 días.';return}saveProfPatch({wd,days:Math.min(5,n)});if(m)m.textContent='Días guardados.';return}
 if(t.id==='chartex'){chartEx=t.value;drawCharts()}
 if(t.dataset.k==='pain'&&draft){draft.items[+t.dataset.i].pain=t.checked}
 if(t.classList&&t.classList.contains('wa')&&draft){const v=Math.max(0,+String(t.value).replace(',','.')||0),it=draft.items[+t.dataset.i];if(v>0&&it){pesoTodas(it,v);setTimeout(render,250)}return}
 if(t.classList&&t.classList.contains('wv')&&draft){const v=Math.max(0,+String(t.value).replace(',','.')||0);const it=draft.items[+t.dataset.i];setKg(it,+t.dataset.j,v);
  // Sin redibujar: si el toque que cierra el teclado es en ✓ o Completar, redibujar aquí lo perdía y había que tocar dos veces.
  document.querySelectorAll(`input.wv[data-i="${t.dataset.i}"]`).forEach(x=>{x.value=+it.sets[+x.dataset.j]?.w||0});keep()}
 if(t.dataset.tech){const p=prof(who);saveProfPatch({tech:{...(p.tech||{}),[t.dataset.tech]:t.checked}})}
});
// Al salir de la app: toma el peso que se estaba escribiendo y copia la sesión. Al volver, envía lo pendiente.
document.addEventListener('input',keep);
document.addEventListener('visibilitychange',()=>{if(document.hidden){const t=document.activeElement;if(t&&t.classList.contains('wv'))t.blur();keep()}else refresh()});
addEventListener('pageshow',ev=>{if(ev.persisted)refresh()});
document.addEventListener('input',ev=>{if((tab==='perfil'||tab==='med')&&ev.target.closest('#view'))sucio=true});
addEventListener('pagehide',keep);
addEventListener('online',()=>{if(loadBad||off)start();else if(uid)flush()});
document.addEventListener('click',ev=>{if(ev.target.closest('[data-act="retry"]'))start()});
ro=new ResizeObserver(()=>{if(tab==='prog')drawCharts()});ro.observe(document.body);


// ---- imágenes de free-exercise-db: se usa el primer id que exista en el catálogo ----
const IMGS={prensahoriz:'Leg_Press',curlpredmanc:'One_Arm_Dumbbell_Preacher_Curl',curlmaqsent:'Incline_Dumbbell_Curl',jalonsup:'Underhand_Cable_Pulldowns',extlumbarmaq:'Hyperextensions_Back_Extensions',remomaq:'Leverage_Iso_Row',remoaltomaq:'Leverage_High_Row',jalonlat1:'One_Arm_Lat_Pulldown',pajaropolea1:'Cable_Rear_Delt_Fly',eliptica:'Elliptical_Trainer',bancainc:'Barbell_Incline_Bench_Press_-_Medium_Grip',smithinc:'Smith_Machine_Incline_Bench_Press',apertinc:'Incline_Dumbbell_Flyes',cruceabajo:'Low_Cable_Crossover',aperpoleainc:'Incline_Cable_Flye',pressneutro:'Dumbbell_Bench_Press_with_Neutral_Grip',pressmaq:'Machine_Bench_Press',pecdeck:'Butterfly',cruce:'Cable_Crossover',flexiones:'Pushups',flexdec:'Decline_Push-Up',bancadec:'Decline_Barbell_Bench_Press',pressdec:'Decline_Dumbbell_Bench_Press',fondospecho:'Dips_-_Chest_Version',dominadas:'Pullups',chinup:'Chin-Up',jalonv:'Close-Grip_Front_Lat_Pulldown',pullover:'Straight-Arm_Pulldown',remobarra:'Bent_Over_Barbell_Row',remot:'T-Bar_Row_with_Handle',remopecho:'Dumbbell_Incline_Row',remoinv:'Inverted_Row',encogbarra:'Barbell_Shrug',encogmanc:'Dumbbell_Shrug',hiperext:'Hyperextensions_Back_Extensions',militar:'Standing_Military_Press',militarsent:'Seated_Barbell_Military_Press',arnold:'Arnold_Dumbbell_Press',pressmaqh:'Machine_Shoulder_Military_Press',elevfront:'Front_Dumbbell_Raise',elevlatpolea:'Cable_Seated_Lateral_Raise',remoalto:'Upright_Barbell_Row',pajaropolea:'Cable_Rear_Delt_Fly',pajaromaq:'Reverse_Machine_Flyes',facepull:'Face_Pull',curlbarra:'Barbell_Curl',curlz:'EZ-Bar_Curl',curlpolea:'Standing_Biceps_Cable_Curl',curlpred:'Preacher_Curl',curlpredmaq:'Machine_Preacher_Curls',curlarana:'Spider_Curl',curlconc:'Concentration_Curls',martillopolea:'Cable_Hammer_Curls_-_Rope_Attachment',martilloinc:'Incline_Hammer_Curls',curlinv:'Reverse_Barbell_Curl',tricepsnuca:'Cable_Rope_Overhead_Triceps_Extension',rompecraneos:'EZ-Bar_Skullcrusher',tricepsbarra:'Triceps_Pushdown',patada:'Tricep_Dumbbell_Kickback',fondostri:'Dips_-_Triceps_Version',fondosbanco:'Bench_Dips',presscerrado:'Close-Grip_Barbell_Bench_Press',flexcerradas:'Push-Ups_-_Close_Triceps_Position',sentfront:'Front_Barbell_Squat',hack:'Hack_Squat',smithsent:'Smith_Machine_Squat',extuna:'Single-Leg_Leg_Extension',zancada:'Dumbbell_Lunges',zancadaatras:'Dumbbell_Rear_Lunge',zancadadeficit:'Dumbbell_Rear_Lunge',zancadacam:'Bodyweight_Walking_Lunge',rdlbarra:'Romanian_Deadlift',buenosdias:'Good_Morning',sumo:'Sumo_Deadlift',pantpie:'Standing_Calf_Raises',pantsent:'Seated_Calf_Raise',pantprensa:'Calf_Press_On_The_Leg_Press_Machine',aductorpolea:'Cable_Hip_Adduction',stepbarra:'Barbell_Step_Ups',puentebarra:'Barbell_Glute_Bridge',pullthrough:'Pull_Through',patadapolea:'One-Legged_Cable_Kickback',patadacuadr:'Glute_Kickback',elevlatpierna:'Side_Leg_Raises',rueda:'Ab_Roller',crunchdec:'Decline_Crunch',elevpiernasbanco:'Flat_Bench_Lying_Leg_Raise',bicicleta:'Air_Bike',giroruso:'Russian_Twist',lenador:'Standing_Cable_Wood_Chop',pallof:'Pallof_Press',escalador:'Mountain_Climbers',remo1polea:'Seated_One-arm_Cable_Pulley_Rows',jalon1:'One_Arm_Lat_Pulldown',smithhombro:'Smith_Machine_Overhead_Shoulder_Press',pajaroacost:'Lying_Rear_Delt_Raise',curlfempie:'Standing_Leg_Curl',glutham:'Natural_Glute_Ham_Raise',rdl1:'Kettlebell_One-Legged_Deadlift',prensaestrecha:'Narrow_Stance_Leg_Press',puente1:'Single_Leg_Glute_Bridge',pantsent1:'Dumbbell_Seated_One-Leg_Calf_Raise',aperturas:'Dumbbell_Flyes',remosent:'Seated_Cable_Rows',crunch:'Crunches',crunchpolea:'Cable_Crunch',elevpiernas:'Hanging_Leg_Raise',crunchinv:'Reverse_Crunch',curlsent:'Seated_Leg_Curl',curlinc:'Incline_Dumbbell_Curl',silla:'Chair_Squat',goblet:'Goblet_Squat',sentbarra:'Barbell_Full_Squat',split:'Split_Squat_with_Dumbbells',escalon:'Dumbbell_Step_Ups',puente:'Butt_Lift_Bridge',rumano:'Stiff-Legged_Dumbbell_Deadlift',muerto:'Barbell_Deadlift',pressmanc:'Dumbbell_Bench_Press',banca:'Barbell_Bench_Press_-_Medium_Grip',hombro:'Dumbbell_Shoulder_Press',remo1:'One-Arm_Dumbbell_Row',remo2:'Bent_Over_Two-Dumbbell_Row',jalon:'Wide-Grip_Lat_Pulldown',plancha:'Plank',lateral:'Side_Bridge',deadbug:'Dead_Bug',extension:'Superman',talones:'Rocking_Standing_Calf_Raise',curl:'Dumbbell_Bicep_Curl',flexinc:'Incline_Push-Up',bulgara:'Split_Squat_with_Dumbbells',hipthrust:'Barbell_Hip_Thrust',prensa:'Leg_Press',extcuad:'Leg_Extensions',curlfem:'Lying_Leg_Curls',abductor:'Thigh_Abductor',aductor:'Thigh_Adductor',pressinc:'Incline_Dumbbell_Press',elevlat:'Side_Lateral_Raise',pajaro:'Seated_Bent-Over_Rear_Delt_Raise',triceps:'Triceps_Pushdown_-_Rope_Attachment',tricepsmanc:'Dumbbell_One-Arm_Triceps_Extension',martillo:'Hammer_Curls',antebrazo:'Seated_Dumbbell_Palms-Up_Wrist_Curl',rotext:'External_Rotation_with_Band'};
const SV=(b)=>`<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#1b1b1b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="138" x2="195" y2="138" stroke="#c9d1d4" stroke-width="4"/>${b}</svg>`;
const MV='#e5484d';
const SVGS={
 birddog:[SV(`<circle cx="38" cy="72" r="11" fill="#1b1b1b" stroke="none"/><path d="M55 84 L140 84"/><path d="M60 86 L60 135"/><path d="M140 86 L140 135 L178 135"/>`),
          SV(`<circle cx="38" cy="72" r="11" fill="#1b1b1b" stroke="none"/><path d="M55 84 L140 84"/><path d="M60 86 L60 135"/><path d="M140 86 L140 135 L150 135"/><path d="M58 82 L12 74" stroke="${MV}"/><path d="M142 84 L194 80" stroke="${MV}"/>`)],
 pared:[SV(`<line x1="160" y1="8" x2="160" y2="138" stroke="#8a9599" stroke-width="5"/><circle cx="112" cy="30" r="12" fill="#1b1b1b" stroke="none"/><path d="M122 44 Q140 70 138 96"/><path d="M138 96 L132 135"/><path d="M138 96 L146 135"/><path d="M126 52 L118 92"/><text x="20" y="40" font-size="18" fill="${MV}" stroke="none" font-family="sans-serif">Así no</text>`),
        SV(`<line x1="160" y1="8" x2="160" y2="138" stroke="#8a9599" stroke-width="5"/><circle cx="145" cy="24" r="12" fill="#1b1b1b" stroke="none"/><path d="M150 40 L150 96" stroke="${MV}"/><path d="M150 96 L144 135"/><path d="M150 96 L154 135"/><path d="M148 48 L140 92"/><text x="40" y="40" font-size="18" fill="#1f7a4d" stroke="none" font-family="sans-serif">Así</text>`)],
 escapulas:[SV(`<circle cx="100" cy="24" r="13" fill="#1b1b1b" stroke="none"/><path d="M62 48 Q100 40 138 48 L130 128 L70 128 Z" stroke-width="5"/><ellipse cx="80" cy="72" rx="10" ry="16" stroke="${MV}" stroke-width="5"/><ellipse cx="120" cy="72" rx="10" ry="16" stroke="${MV}" stroke-width="5"/><path d="M62 50 L50 110"/><path d="M138 50 L150 110"/>`),
            SV(`<circle cx="100" cy="24" r="13" fill="#1b1b1b" stroke="none"/><path d="M62 50 Q100 44 138 50 L130 128 L70 128 Z" stroke-width="5"/><ellipse cx="90" cy="74" rx="9" ry="16" stroke="${MV}" stroke-width="5"/><ellipse cx="110" cy="74" rx="9" ry="16" stroke="${MV}" stroke-width="5"/><path d="M62 52 L54 110"/><path d="M138 52 L146 110"/><path d="M42 74 L64 74 M58 68 L64 74 L58 80" stroke="${MV}" stroke-width="4"/><path d="M158 74 L136 74 M142 68 L136 74 L142 80" stroke="${MV}" stroke-width="4"/>`)],
 equilibrio:[SV(`<path d="M150 70 L150 138 M150 100 L185 100 L185 138 M185 100 L185 60" stroke="#8a9599" stroke-width="5"/><circle cx="90" cy="24" r="12" fill="#1b1b1b" stroke="none"/><path d="M90 38 L90 88"/><path d="M90 88 L82 135"/><path d="M90 88 L98 135"/><path d="M90 48 L78 86"/><path d="M90 48 L102 86"/>`),
             SV(`<path d="M150 70 L150 138 M150 100 L185 100 L185 138 M185 100 L185 60" stroke="#8a9599" stroke-width="5"/><circle cx="90" cy="24" r="12" fill="#1b1b1b" stroke="none"/><path d="M90 38 L90 88"/><path d="M90 88 L90 135"/><path d="M90 88 L106 108 L100 126" stroke="${MV}"/><path d="M90 48 L72 80"/><path d="M90 48 L140 66"/>`)]
};
const IMGNOTE={zancadadeficit:'La foto muestra la zancada hacia atrás desde el piso; tú hazla parado sobre un step, así la rodilla de atrás baja más.',prensahoriz:'La foto muestra la prensa inclinada; en la horizontal empujas hacia adelante, sentado o recostado.',curlmaqsent:'La foto muestra el curl inclinado con mancuernas; en la máquina el movimiento es igual, con el respaldo menos inclinado y jalando los mangos.',extlumbarmaq:'La foto muestra la hiperextensión en banco; en la máquina haces el mismo movimiento, sentado y empujando el cojín hacia atrás.',jalonlat1:'La foto muestra el jalón a una mano sentado; tú hazlo de pie y de lado a la polea, bajando el codo por el costado.',pajaropolea1:'La foto muestra la versión a dos brazos; tú hazlo con un brazo, de lado a la polea puesta a la altura del mentón, abriendo hacia atrás en diagonal.',rotext:'Hazlo con una banda suave y el codo pegado al cuerpo.',bulgara:'En la búlgara el pie de atrás va sobre un banco.',silla:'La imagen muestra una sentadilla con apoyo; tú bájate hasta rozar una silla y vuelve a pararte.',extension:'En la imagen los brazos van arriba; con hombro lesionado, déjalos a los lados.',talones:'Puedes hacerlo sin el escalón.'};
const imgFor=k=>IMGS[k]||'';
// Fotos propias (ilustraciones subidas por Felipe) en img/my_*
Object.assign(IMGS,{escapulas:'my_escapulas',pared:'my_pared2',zancadadeficit:'my_zancadadeficit',birddog:'my_birddog2',equilibrio:'my_equilibrio'});delete SVGS.escapulas;delete SVGS.pared;delete SVGS.birddog;delete SVGS.equilibrio;delete IMGNOTE.zancadadeficit;
ST.c_escap.img='my_escapulas';ST.c_menton.img='my_menton';ST.c_antebrazo.img='my_antebrazo';ST.calorc.img='my_marcha';
function pics(k){const S2=(k,n)=>U(IMGS[k],n);
 if(SVGS[k])return `<div class="fig">${SVGS[k].map((x,n)=>`<div class="svgpic${n?'':' on'}" role="img" aria-label="${n?'Final':'Inicio'} de ${esc(EX[k].n)}">${x}</div>`).join('')}<div class="figtabs"><button data-act="fig" data-n="0" aria-pressed="true">Inicio</button><button data-act="fig" data-n="1" aria-pressed="false">Final</button></div></div>`;
 if(!IMGS[k])return '';
 return `<div class="fig"><img class="on" data-act="zoom" data-x="${k}" alt="Posición inicial de ${esc(EX[k].n)}" loading="lazy" src="${S2(k,0)}"><img data-act="zoom" data-x="${k}" alt="Posición final de ${esc(EX[k].n)}" loading="lazy" src="${S2(k,1)}"><span class="zhint" aria-hidden="true">⤢</span><div class="figtabs"><button data-act="fig" data-n="0" aria-pressed="true">Inicio</button><button data-act="fig" data-n="1" aria-pressed="false">Final</button></div></div>${IMGNOTE[k]?`<p class="small">${IMGNOTE[k]}</p>`:''}`}
let AUTHS=null;
async function vLogin(msg){
 $('#who').innerHTML='';$('#tabs').innerHTML='';
 $('#savestate').textContent='Entra para ver tus datos';
 if(!AUTHS)AUTHS=await authSettings()||{};
 const g=!!(AUTHS.external&&AUTHS.external.google);
 $('#view').innerHTML=`<section class="card login"><h2>Entrar</h2><p class="small">Cada persona ve solo sus datos.</p>
 ${g?`<button class="gbtn" data-act="google" type="button"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.8 6C12.3 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.3.8-4.7l-7.8-6C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg>Entrar con Google</button><div class="or"><span>o con tu correo y una contraseña</span></div>`:'<h3>Con correo y contraseña</h3>'}
 <form id="pwf"><label>Correo o usuario<input id="pemail" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="tu@correo.com o un usuario" required></label><label>Contraseña<input id="ppass" type="password" autocomplete="current-password" minlength="6" required></label>
 <div class="row"><button class="pri" type="submit" data-m="in">Entrar</button><button type="submit" data-m="up">Crear cuenta</button></div></form><p class="small">¿Sin correo? Escribe un usuario, por ejemplo omar.machado, y una contraseña de al menos 6 caracteres. Con usuario no hay forma de recuperar la contraseña: guárdala bien.</p><p id="pmsg" class="okmsg">${esc(msg||'')}</p>
 <details class="why"><summary>Prefiero que me llegue un enlace al correo</summary><form id="loginf"><label>Correo<input id="lemail" type="email" autocomplete="email" required></label><button type="submit">Enviarme el enlace</button></form><p id="lmsg" class="okmsg"></p></details><p class="small" style="margin-top:14px"><a href="privacidad.html">Política de privacidad</a></p></section>`;
}
document.addEventListener('click',ev=>{const gb=ev.target.closest('[data-act="google"]');if(gb){gb.disabled=true;googleIn().then(({error})=>{if(error){gb.disabled=false;$('#pmsg').textContent='No se pudo abrir Google. Entra con correo y contraseña.'}})}},true);
const toLogin=v=>{v=v.trim();if(v.includes('@'))return {email:v.toLowerCase(),user:false};const u=v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,'');if(!/^[a-z0-9._]{3,20}$/.test(u))return {bad:true};return {email:u+'@'+USER_DOMAIN,user:true,u}};
const authErr=(e,m)=>{const t=(e&&e.message||'').toLowerCase();if(/rate|security purposes|too many/.test(t))return 'Se hicieron muchos intentos seguidos. Espera unos minutos o entra de otra forma.';if(/invalid login/.test(t))return 'El correo o la contraseña no coinciden. Si antes entrabas con enlace, todavía no tienes contraseña: entra con Google o con el enlace y ponla en Perfil.';if(/already registered|already exists/.test(t))return 'Ese correo ya tiene cuenta. Toca Entrar.';if(/not confirmed/.test(t))return 'Falta confirmar el correo: abre el mensaje que te llegó.';if(/password/.test(t))return 'La contraseña necesita al menos 6 caracteres.';return m};
document.addEventListener('submit',async ev=>{
 if(ev.target.id==='pwf'){ev.preventDefault();const pwMode=ev.submitter?.dataset.m||'in',L=toLogin($('#pemail').value),pw=$('#ppass').value,M=$('#pmsg');if(L.bad){M.textContent='El usuario debe tener de 3 a 20 letras o números, sin espacios. Puede llevar punto o guion bajo.';return}const email=L.email;if(!email||!pw)return;M.textContent=pwMode==='up'?'Creando tu cuenta…':'Entrando…';
  if(pwMode==='up'){const {data,error}=await passUp(email,pw);if(error){const t=(error.message||'').toLowerCase();M.textContent=L.user&&/already|registered|exists/.test(t)?'Ese usuario ya existe. Toca Entrar o elige otro.':L.user&&/invalid|email/.test(t)?'No se pudo crear la cuenta con usuario. Usa tu correo por ahora y avísale a Felipe.':authErr(error,'No se pudo crear la cuenta. Inténtalo de nuevo.');return}if(!data.session&&L.user){M.textContent='La cuenta quedó creada, pero falta activarla. Avísale a Felipe.';return}if(!data.session){M.textContent='Te mandamos un correo para confirmar la cuenta. Ábrelo y después entra con tu contraseña.';return}}
  else{const {error}=await passIn(email,pw);if(error){M.textContent=L.user&&/invalid login/.test((error.message||'').toLowerCase())?'El usuario o la contraseña no coinciden.':authErr(error,'No se pudo entrar. Inténtalo de nuevo.');return}}
  if(!uid)start();return}
 if(ev.target.id==='setpwf'){ev.preventDefault();const pw=$('#newpw').value,M=$('#setpwmsg');if(pw.length<6){M.textContent='Usa al menos 6 caracteres.';return}M.textContent='Guardando…';const {error}=await setPass(pw);M.textContent=error?authErr(error,'No se pudo guardar la contraseña. Inténtalo de nuevo.'):'Listo. La próxima vez entras con tu correo y esta contraseña.';if(!error)$('#newpw').value='';return}
 if(ev.target.id!=='loginf')return;ev.preventDefault();
 const email=$('#lemail').value.trim();if(!email)return;
 $('#lmsg').textContent='Enviando…';
 const {error}=await sendLink(email);
 $('#lmsg').textContent=error?'No se pudo enviar el enlace: el correo de la app manda pocos por hora. Entra con contraseña o con Google, o espera un rato.':'Revisa tu correo y abre el enlace desde este mismo celular.';
});
const noNet=()=>{loadBad=true;$('#savestate').textContent='No se pudieron cargar tus datos';$('#view').innerHTML='<section class="card"><h2>Sin conexión</h2><p>No pudimos traer tus datos, pero no se borraron. Revisa tu internet e inténtalo de nuevo.</p><button class="pri big2" data-act="retry">Reintentar</button></section>'};
// Sin conexión pero con copia en este celular: se abre con lo último guardado. Lo que se registre queda en Q y se envía al volver la señal.
function sinRed(){const c=copia();if(!c){noNet();return}
 uid=c.uid;off=true;loadBad=false;$('#out').hidden=false;take(c.rows);mergeCex();restore();render();
 $('#savestate').textContent='Sin conexión: ves lo último guardado en este celular. Puedes entrenar normal.'}
let loading=false;
async function start(){
 if(loading)return;
 if(!off)$('#savestate').textContent='Cargando…';
 // Con el acceso vencido y sin señal, Supabase reintenta por mucho tiempo: a los 4 s se abre la copia, o a los 10 s se ofrece Reintentar.
 let s;try{if(navigator.onLine===false&&copia())throw new Error('sin conexión');s=await conTope(currentSession(),copia()?4000:10000)}catch(e){if(!off&&(!uid||loadBad)&&!loading)sinRed();return}
 if(loading||(uid&&!loadBad&&!off))return; // otro arranque ya cargó los datos
 if(!s){if(off){keep();draft=null;Q.clear();uid=null;off=false}loadBad=false;LS.del(CK);vLogin();return}
 if(off&&uid===s.user.id)return reconecta();
 if(off){keep();draft=null;Q.clear();off=false}
 uid=s.user.id;loading=true;
 $('#out').hidden=false;
 // Sin datos no se dibuja la app: se vería vacía, como si se hubiera borrado todo.
 try{await loadData();loadBad=false}catch(e){if(copia()?.uid===uid)sinRed();else noNet();return}finally{loading=false}
 mergeCex();restore();render();fotos();
}
// Volvió la señal con la app abierta: trae lo nuevo y envía lo pendiente sin sacar a nadie de su sesión.
async function reconecta(){
 loading=true;const r=rev;
 try{const rows=await conTope(loadAll());off=false;if(r===rev){guardaCopia(rows);take(rows)}else leido=0}catch(e){return}finally{loading=false}
 $('#savestate').textContent='Tus datos son privados: solo tú los ves';
 if(Q.size)flush();
 if(!sucio&&!document.querySelector('dialog[open]')&&!document.activeElement?.matches('input,textarea'))render();
 fotos();
}
setInterval(()=>{if(off&&!document.hidden)start()},30000);
// Va al final: corre después de que el toque ya abrió, cambió o cerró la sesión.
document.addEventListener('click',()=>{toque=Date.now();if($('#pager'))preparaSonido();despierta()});
// Guarda el programa y las fotos de las rutinas para abrir sin internet (sw.js).
const SW='serviceWorker'in navigator&&navigator.serviceWorker;
if(SW)SW.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
function fotos(){if(!SW||navigator.connection?.saveData)return;const L=new Set();
 ids().filter(k=>prof(k).onboarded).forEach(k=>routine(k).days.forEach(d=>d.ex.forEach(x=>{if(IMGS[x])[0,1].forEach(n=>L.add(U(IMGS[x],n)))})));
 if(L.size)Object.values(ST).forEach(t=>{if(t.img)[0,1].forEach(n=>L.add(stImg(t.img,n)))});
 SW.ready.then(r=>r.active&&r.active.postMessage({fotos:[...L].map(u=>new URL(u,location.href).href)})).catch(()=>{})}
onAuth(s=>{if(s&&(!uid||off))start()});
start();
