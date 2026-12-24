import LumiAudio, {QuestionAudio} from '../../LumiAudio'
import { useState, useRef, useEffect } from 'react'
import './LumiPlan.css'

const names = ['Comunicación y lenguaje','Emociones y conducta','Juego y aprendizaje','Autonomía','Sueño y descanso','Bienestar familiar']
const images = ['comunicacion','emociones','aprendizaje','autonomia','descanso','familia']
const source = 'https://www.who.int/publications/i/item/9789240048911'
const nice = 'https://www.nice.org.uk/guidance/cg170/chapter/Recommendations'
const cards = [
 ['Dar a elegir sin exigir palabras','Ofrece dos objetos familiares y seguros a su alcance. Nombra cada uno una vez.','Haz una pausa. Acepta que acerque la mano, mire o use su comunicador. Confirma su elección y respóndele.','Si no está claro, presenta una opción y acepta también un «no».','¿Qué señal te ayudó a entender su elección?'],
 ['Hacer más predecible un cambio','Elige un cambio cotidiano y avisa antes con pocas palabras, por ejemplo «primero guardamos, después salimos».','Muestra un objeto de la siguiente rutina, como el zapato. Dale tiempo y observa si quiere participar.','Si se agobia, reduce las palabras y ofrece una pausa en un lugar tranquilo.','¿Qué aviso le resultó más cómodo?'],
 ['Compartir un juego a su manera','Observa qué le interesa. Si acepta tu compañía, ponte a su lado y copia una acción sencilla.','Haz una pausa para que pueda repetir, cambiar el juego o terminar.','Si se aparta, deja espacio. Puedes seguir a su lado sin intervenir.','¿Qué momento disfrutaron juntos?'],
 ['Participar al vestirse','Elige una prenda cómoda y muestra un solo paso, como acercar el brazo a la manga.','Dale tiempo y ofrece ayuda si la acepta. Tú puedes completar el resto.','Si la tela le molesta, cambia de prenda o deja que elija entre dos.','¿Qué parte hizo con gusto y dónde prefirió ayuda?'],
 ['Anticipar el descanso','Escoge dos acciones tranquilas que ya conozca, como ponerse el pijama y escuchar un cuento.','Avísale qué viene después. Repite el orden si le resulta cómodo.','Si el cuento lo activa, prueba un momento de silencio con menos luz.','¿Qué ocurrió antes de dormir y cómo fue el descanso?'],
 ['Pedir un relevo que sí sea posible','Elige una sola tarea que te quite tiempo y que otra persona pueda asumir hoy.','Prueba una petición concreta: «¿Puedes preparar la ropa de mañana mientras yo lo acompaño?».','Si no pueden ayudarte, pospón una tarea no esencial y conserva la supervisión del niño.','¿Qué tarea pudiste compartir o simplificar?'],
 ['Aligerar una rutina cuando estás a solas','Elige el momento más pesado de hoy. Separa lo imprescindible de lo que puede esperar.','Por ejemplo, antes del baño deja lista la ropa y aplaza ordenar el resto. Mantén al niño acompañado y seguro.','Si no puedes aplazar tareas, aprovecha una actividad tranquila que ya comparten para sentarte junto a él.','¿Qué paso podrías quitar mañana sin descuidar a nadie?'],
 ['Encontrar una forma de decir «pausa»','En un momento tranquilo, di «pausa» y acompáñalo con una mano abierta. Detén el juego para mostrar qué significa.','Si se aleja, aparta el objeto o dice que no, respeta esa señal de inmediato.','Si no usa la mano, acepta cualquier señal clara de rechazo. No esperes una palabra.','¿Qué hizo para indicar que quería terminar?'],
 ['Reducir el ruido sin aislarlo','Antes de una rutina, identifica un sonido que parece molestarle. Baja el volumen si es posible.','Ofrécele un lugar más tranquilo y quédate cerca si así lo prefiere.','Si el ruido no se puede evitar, ofrece salir juntos de ese ambiente cuando sea seguro.','¿Qué cambio pareció reducir el malestar?'],
 ['Entender los despertares','Al despertar por la mañana, anota aproximadamente cuándo se durmió y cuándo se despertó.','Durante dos semanas, si te resulta posible, añade siestas, ruidos y molestias que hayas observado.','Si anotar horas te agota, registra solo qué lo despertó y qué le dio consuelo.','¿Se repite algún ruido, molestia o cambio de rutina?'],
 ['Guardar juntos sin convertirlo en examen','Al terminar de jugar, pon un juguete grande y seguro en su lugar mientras dices «a guardar».','Invítalo a poner otro si quiere. Reconoce cualquier intento y termina tú si hace falta.','Puede elegir qué guardar primero o indicar dónde va.','¿Qué forma de participar eligió?'],
 ['Compartir una pausa sin turnos obligatorios','Empieza una canción o un juego conocido que disfrute. Haz una pausa natural.','Si se acerca o da una señal de interés, continúa. Si no, permite que termine.','Si prefiere el silencio, prueba a imitar un movimiento sencillo sin sonidos.','¿Cómo te mostró que quería seguir o parar?'],
]
const prompts = [
 ['¿Qué edad tiene?',['12 a 23 meses','2 a 3 años','4 a 5 años','6 a 9 años','Otra edad o no sé']],
 ['¿Ha dejado de usar palabras, gestos o movimientos que antes usaba habitualmente?',['Sí','No','No estoy seguro']],
 ['¿Qué quieren trabajar primero?',['Comunicar lo que necesita','Acompañar el malestar','Jugar juntos','Participar en las rutinas','Descansar mejor','Compartir o aliviar el cuidado']],
 ['¿Cómo suele comunicar lo que quiere?',['Gestos y palabras','Gestos o movimientos','Sonidos','Palabras o frases','Imágenes o comunicador','Todavía me cuesta reconocerlo']],
 ['¿Qué disfruta?',['Una canción','Un juguete conocido','Mirar un cuento','Estar en silencio','Todavía lo estoy descubriendo']],
 ['¿En qué situación están?',['Tiene un diagnóstico profesional','Esperamos una evaluación','Sin evaluación previa','Prefiero no responder']],
 ['¿Cuánto tiempo tienes hoy?',['Un momento breve','Dos momentos separados']],
 ['¿Quién puede ayudarte hoy?',['Otro adulto de confianza','Solo puedo contar conmigo','No estoy seguro de tener ayuda']],
 ['¿Qué otra área te gustaría explorar?',[...names,'Solo la primera por ahora']],
]
const details = [
 ['¿Qué le cuesta más comunicar?',['Elegir o pedir algo','Rechazar o pedir una pausa','No lo sé todavía']],
 ['¿Cuándo aparece el malestar?',['Al cambiar de actividad','Con ruidos del ambiente','Aún no veo un patrón']],
 ['¿Qué les gustaría probar?',['Compartir su juego favorito','Hacer pausas y retomar','No estoy seguro']],
 ['¿En qué rutina quiere participar?',['Vestirse','Guardar sus cosas','Todavía no lo sé']],
 ['¿Qué momento les cuesta más?',['Prepararse para dormir','Los despertares','Ambos']],
 ['¿Qué momento te resulta más pesado?',['Prepararse para salir','La hora de dormir','Organizar las tareas del día']],
]
const cues = ['Si señala y dice «agua», responde a las dos señales: «Agua, aquí tienes». No le pidas repetir ni completar la frase.','Si señala o se acerca, nombra lo que crees que pide y comprueba si acertaste.','Deja una pausa para sus sonidos y responde sin exigir palabras.','Usa frases breves y dale tiempo para contestar.','Deja su comunicador disponible también para decir «no» o «terminé».','Observa qué pasa justo antes de su señal. Si dudas, ofrece una opción y acepta que la rechace.']
const ages = ['Acompaña de cerca y usa objetos grandes sin piezas pequeñas.','Muestra un paso a la vez con objetos familiares.','Invítalo a elegir entre dos maneras de participar.','Pregúntale qué cambiaría de la actividad y respeta su elección.']
const interests = ['Canta un fragmento conocido si lo disfruta.','Empieza con su juguete favorito.','Miren una página que elija.','Prueba acompañarlo en silencio.','Observa qué busca espontáneamente.']
const moments = ['Deja lista la bolsa antes de salir.','Prepara el pijama antes de empezar la rutina nocturna.','Escoge una tarea doméstica que pueda esperar.']
function pick(area:number, detail:number, help:number) {
  if(area===5) return help===0?5:6
  return detail===1 ? [7,8,11,10,9][area] : area
}
const extra = [
 ['¿Qué sucede al hablar? Puedes marcar varias.',['Usa pocas palabras para pedir','Habla, pero cuesta entenderle','Habla más en casa que fuera','Me preocupa si oye o entiende','Nada de esto o no sé']],
 ['¿Qué ocurre cuando se acercan otros niños?',['Parece asustarse o se aleja','Observa tranquilo sin participar','Se acerca a su manera','No he podido observarlo']],
 ['Si llora, ¿qué has observado antes?',['Alguien le habla o le corrige','No consiguen entender lo que pide','Hay ruido o cambios','No encuentro un patrón','No es una preocupación ahora']],
 ['¿Dónde notas estas dificultades?',['En casa y fuera','Sobre todo en casa','Sobre todo fuera de casa','Aún no lo sé']],
 ['Cuando algo le cuesta, ¿qué suele hacer el adulto?',['Se adelanta y lo hace por él','Espera u ofrece ayuda','Depende de la situación']],
]
const observe=['Descubrir qué ocurre antes de elegir una meta','Elige una rutina habitual que transcurra con calma. Observa sin pedirle nada nuevo.','Fíjate en qué intenta hacer, qué ayuda acepta y qué le hace detenerse.','Si hoy no hay ocasión, pregunta a otro cuidador por un ejemplo concreto.','¿En qué paso se sintió cómodo y dónde quiso ayuda?']
const more=[
 ['Sumar una palabra a su mensaje','En un juego habitual, escucha o mira qué le interesa. Si dice «auto» o lo señala, puedes decir «auto rojo».','Deja una pausa y continúa jugando. Si pide algo que necesita, atiéndelo enseguida, sin exigir que hable.','Si se incomoda, usa solo el gesto o una palabra conocida y deja que siga jugando.','¿Pudo compartir su interés con un gesto, sonido o palabra?'],
 ['Entender sin pedir que repita','Si entiendes parte de su mensaje, confirma con naturalidad: «¿La pelota?». Muéstrala si está cerca.','Si asiente, continúa. Si no, reconoce que no entendiste y acepta que te muestre lo que necesita.','Si se frustra, deja de preguntar, ofrece una pausa y atiende su necesidad.','¿Qué ayudó más: mostrar, señalar o escuchar una palabra conocida?'],
 ['Estar cerca de otros sin presión','Cuando haya otros niños en una rutina habitual, deja que elija observar desde una distancia cómoda o retirarse.','Si quiere quedarse, juega a su lado con algo familiar. No le pidas saludar, hablar ni acercarse.','Si busca irse, acompáñalo. Otro día pueden elegir un lugar más tranquilo o jugar con alguien conocido si él quiere.','¿Pudo elegir quedarse, mirar o retirarse? Mirar tranquilo también cuenta.'],
 ['Acompañar el llanto','Interrumpe la exigencia. Comprueba si hay dolor, hambre, cansancio o algo del entorno que molesta.','Con voz tranquila di «Estoy aquí, podemos parar». Respeta si prefiere espacio. Deja las preguntas para después.','Si hablar parece aumentar el llanto, acompaña en silencio. Si es inusual, persistente o hay posible dolor, busca atención médica.','Cuando esté tranquilo, ¿qué pasó justo antes y qué pareció darle alivio?'],
 ['Dar tiempo antes de ayudar','En una tarea segura que ya conoce, observa si intenta un paso por su cuenta.','Pregunta «¿te ayudo?» y acepta su respuesta. Ayuda cuando lo necesite sin retirar apoyos necesarios.','Si le cuesta, haz el paso junto a él solo si acepta.','¿En qué momento pidió ayuda y cómo lo indicó?'],
 ['Hablar sin sentirse observado','En una situación en la que habla menos, avisa a los adultos de que puede responder con gestos.','Comenta algo que le guste sin hacerle preguntas. Espera y acepta que no responda.','Si hay tensión, pausa la conversación y vuelve a una actividad familiar.','¿Con quién y en qué lugar parece comunicarse con más comodidad?'],
]
const key='lumi.guia.v4'
const feedback=['Le resultó cómodo','Necesitó ayuda','Mostró malestar','No pudimos probarlo']
const follow=['En otra ocasión repite el paso que disfrutó. Si quiere, prueba con otro objeto o persona conocida.','La próxima vez haz solo el primer paso y ofrece la ayuda que aceptó.','Detente y atiende su necesidad. Antes de retomarlo revisa si hubo dolor, cansancio, ruido o presión.','Puedes dejarlo para otro día. Elige un momento tranquilo de una rutina que ya exista.']
type LogItem={id:string; title:string; result:number; date:string}
type Plan={answers:number[][];log:LogItem[];active:string}
function readPlan():Plan|null{
 try {
  const p=JSON.parse(localStorage.getItem(key)||'null')
  if(!p || !Array.isArray(p.answers)||!Array.isArray(p.log)||typeof p.active!=='string')return null
  const rows:number[][]=p.answers
  if(rows.length<15||!rows.every(row=>Array.isArray(row)&&row.length>0&&row.every(i=>Number.isInteger(i)&&i>=0)))return null
  const first=rows[2][0],second=rows[8][0]
  const all=[...prompts,details[first],...(second<6?[details[second]]:[]),...extra]
  if(rows.length!==all.length||rows[0][0]>3||!rows.every((row,n)=>row.every(i=>i<all[n][1].length)))return null
  if(!p.log.every((v:LogItem)=>typeof v.title==='string'&&typeof v.date==='string'&&typeof v.id==='string'&&Number.isInteger(v.result)&&v.result>=0&&v.result<4))return null
  return p
 }catch{return null}
}
function LegacyGuide({onExit}:{onExit:()=>void}) {
  const [step,setStep]=useState(0)
  const [answers,setAnswers]=useState<number[][]>([])
  const [big,toggle]=useState(false)
  const heading=useRef<HTMLHeadingElement>(null)
  useEffect(()=>{heading.current?.focus()},[step])
  const a=answers.map(x=>x[0])
  const first=a[2]??0
  const qs=[...prompts,details[first]]
  const second=a[8]
  if(second!==undefined && second<6 && second!==first) qs.push(details[second])
  const offset=qs.length
  qs.push(...extra)
  const [saved,setSaved]=useState(readPlan)
  const [log,setLog]=useState<LogItem[]>([])
  const [active,open]=useState('')
  const [message,tell]=useState('')
  function remember(){
    try{
      if(saved&&!window.confirm('Solo hay un espacio en este navegador. ¿Reemplazar el plan guardado?'))return
      const plan={answers,log,active}
      localStorage.setItem(key,JSON.stringify(plan))
      setSaved(plan)
      tell('Guardado en este navegador. Vuelve a guardar después de cada cambio.')
    }catch{tell('No se pudo guardar. Puedes imprimir la guía.')}
  }
  function forget(){
    if(!window.confirm('¿Borrar la copia guardada en este navegador?'))return
    try{localStorage.removeItem(key);setSaved(null);tell('Copia borrada. Sal para cerrar la sesión actual.')}catch{tell('No se pudo borrar la copia.')}
  }
  const done=step>=qs.length
  const current=answers[step]??[]
  const warn=step>=1 && a[1]!==undefined && a[1]!==1
  const selected=second===undefined || second===6?[first]:[first,second]
  const speech=answers[offset]??[]
  const peers=a[offset+1],cry=a[offset+2],place=a[offset+3],adult=a[offset+4]
  const routes:{id:string;area:number;why:string;c:string[]}[]=[]
  function add(id:string,area:number,why:string,c:string[]){routes.push({id,area,why,c})}
  if(done){
    if(cry<4)add('calm',1,extra[2][1][cry],more[3])
    if(speech.includes(0))add('words',0,extra[0][1][0],more[0])
    if(speech.includes(1))add('clear',0,extra[0][1][1],more[1])
    if(peers===0)add('peers',2,extra[1][1][0],more[2])
    if(speech.includes(2))add('outside',0,extra[0][1][2],more[5])
    if(adult===0)add('wait',3,'El adulto suele anticiparse a ayudar. Eso no explica por sí solo lo que ocurre.',more[4])
    selected.forEach((area,n)=>{
      const d=a[9+n]
      const uncertain=d===2 && area<4
      const why=details[area][1][d]+(area===5?' · '+moments[d]:'')
      add('area'+area+'-'+d+'-'+a[7],area,why,uncertain?observe:cards[pick(area,d,a[7])])
    })
  }
  const currentRoute=routes.find(r=>r.id===active)
  const recent=log[0]
  const previous=recent && routes.find(r=>r.id===recent.id)
  const focusRoute=currentRoute??previous??routes[0]
  const show=currentRoute?[currentRoute]:routes
  function switchTo(id:string){open(id);tell('');heading.current?.focus();heading.current?.scrollIntoView({block:'start'})}
  function choose(i:number){
    const next=answers.slice()
    const multi=step===3||step===offset
    const none=step===3?5:4
    next[step]=multi && i!==none ? (current.includes(i)?current.filter(v=>v!==i):[...current.filter(v=>v!==none && !(step===3 && ((i===0 && (v===1||v===3)) || (v===0 && (i===1||i===3))))),i]):[i]
    tell('')
    open('')
    if(step===2 && first!==i)next.splice(8)
    if(step===8 && second!==i)next.splice(10)
    setAnswers(next)
  }
  if(step===0 && saved && !answers.length) return <main className="lp"><section className="lp-box">
    <small>Lumi · Tu espacio familiar</small>
    <h1>¿Quieres continuar donde te quedaste?</h1>
    <p>Este navegador tiene un plan guardado. Puedes retomarlo sin repetir las preguntas.</p>
    <div className="lp-list">
      <button className="lp-go" onClick={()=>{setAnswers(saved.answers);setLog(saved.log);open(saved.active);setStep(saved.answers.length)}}>Continuar mi plan</button>
      <button onClick={()=>setAnswers([[]])}>Comenzar una guía nueva</button>
      <button onClick={forget}>Borrar copia local</button>
      <button onClick={onExit}>Volver al inicio</button>
    </div></section></main>
  return <main className={'lp l6'+(big?' lp-big':'')}>
    <div className="lp-top"><button onClick={onExit} aria-label="Lumi, volver al inicio"><strong>lumi<span>.</span></strong></button><button aria-pressed={big} onClick={()=>toggle(!big)}>{big?'Texto normal':'A+ Texto grande'}</button><button onClick={onExit}>Salir de la guía</button></div>
    <section className="lp-box">
      <small>{done?'Tu guía familiar':step<9?'Pregunta '+(step+1)+' de 9 · Perfil familiar':'Situaciones cotidianas · '+(step-8)+' de '+(qs.length-9)}</small>
      {!done && <progress aria-label="Avance de esta parte" max={step<9?9:qs.length-9} value={step<9?step+1:step-8}/>}
      <h1 ref={heading} tabIndex={-1}>{done?currentRoute?'Actividad guiada':'Tu plan de acompañamiento':qs[step][0]}</h1>
      {message && <aside role="status">{message}</aside>}
      {step===0 && <p>De 1 a 9 años. Son 15 o 16 preguntas. Puedes responder sin diagnóstico. Solo se guardan en este navegador si al final eliges guardar. Esta guía no diagnostica.</p>}
      {step===offset && <p>Puedes elegir más de una opción.</p>}
      {step===3 && <p>Puedes marcar varias opciones. Si usa gestos y palabras, marca la opción combinada.</p>}
      {warn && <aside role="status">Si ha perdido habilidades o sospechas que ha ocurrido, pide una evaluación médica pronta. No esperes al final de la guía. Si ahora no responde o tiene dificultad para respirar, acude a emergencias de inmediato.</aside>}
      {!done ? <div className="lp-list">{(qs[step][1] as string[]).map((label,i)=>step===8 && i===first?null:
        <button key={i} aria-pressed={current.includes(i)} onClick={()=>choose(i)}><span aria-hidden="true">{current.includes(i)?'✓':(step===3||step===offset)?'□':'○'}</span>{label}</button>)}</div> :
       <>
        <p>{prompts[0][1][a[0]]} · {extra[3][1][place]} · {prompts[6][1][a[6]]}</p>
        {!currentRoute && focusRoute && <div className="lp-note">
          <small>{previous?'Para retomar · '+recent.date:'Una primera actividad para hoy'}</small>
          <h2>{focusRoute.c[0]}</h2>
          {previous?<><p>La última vez marcaste «{feedback[recent.result]}».</p><p>{follow[recent.result]}</p></>:<p>{focusRoute.why}</p>}
          <p>{previous && recent.result===2?'Si sigue incómodo, deja la actividad por hoy. Puedes elegir otra opción más abajo.':previous && recent.result===1?focusRoute.c[3]:focusRoute.c[1]}</p>
          <button className="lp-go" onClick={()=>switchTo(focusRoute.id)}>{previous?'Ver pasos y alternativas':'Empezar paso a paso'}</button>
          <button onClick={remember}>Guardar mi plan en este navegador</button>
          <p><small>Se guarda una sola copia sin cifrar. Evita guardar en un dispositivo compartido.</small></p>
        </div>}
        {speech.some(i=>i<4) && <aside>Si preocupan el habla, la comprensión o la audición, pide una revisión de lenguaje y audición sin esperar a terminar el plan. Si solo habla en algunos entornos y esto le dificulta participar, cuéntalo también en la consulta.</aside>}
        {selected.includes(4) && <aside>Si ronca fuerte, se atraganta o hace pausas al respirar durante el sueño, busca evaluación médica pronta.</aside>}
        <div className="lp-note"><h2>{currentRoute?'A su manera':'Lo que pueden aprovechar'}</h2>
        <p>{answers[3].map(i=>prompts[3][1][i]).join(' · ')}</p>
        {answers[3].map(i=><p key={i}>{cues[i]}</p>)}<p>{ages[a[0]]} {interests[a[4]]}</p>
        <p>{place===2?'Compara qué cambia fuera de casa: ruido, personas o presión para hablar.':place===0?'Compara una situación en casa y otra fuera. Observa qué ayuda en ambas.':'Anota si cambia según el lugar, la hora o las personas presentes.'}</p>
        {peers===1 && <p>Observar con tranquilidad también es una forma de participar. No hace falta que se acerque.</p>}
        </div>
        {!currentRoute && <p>Estas opciones responden a lo que observaste. Elige solo una para hoy. Puedes cambiar de actividad cuando quieras. {a[5]===0?'Respeta las indicaciones de su equipo de atención.':''}</p>}
        {show.map(({area,c,id,why})=>{
          const last=log.find(v=>v.id===id)
          return <article key={id}>
            <div className="lp-title"><img width="108" height="108" alt="" src={import.meta.env.BASE_URL+'images/categories/'+images[area]+'.png'} onError={e=>{e.currentTarget.hidden=true}}/><div><small>{names[area]}</small><h2>{c[0]}</h2></div></div>
            <p><b>Por qué aparece</b> · {why}</p>
            {last && <div className="lp-alt"><b>Última vez · {feedback[last.result]}</b><p>{follow[last.result]}</p>{last.result===1 && <p>{c[3]}</p>}</div>}
            {!currentRoute ? <button className="lp-go" onClick={()=>switchTo(id)}>{last?'Retomar actividad':'Empezar actividad'}</button> : <>
            <ol><li>{c[1]}</li><li>{c[2]}</li></ol>
            {id==='calm' && <p>{['Pide a los demás que hagan una pausa y hablen de uno en uno.','Cuando recupere la calma, acepta que señale o muestre lo que necesita.','Prueba a reducir un ruido o anticipa el siguiente cambio.','No intentes provocar el llanto para averiguar qué ocurre.'][cry]}</p>}
            <div className="lp-alt"><b>Si no funciona</b><p>{c[3]}</p></div>
            <p>Si hay rechazo o cansancio, detente. {c[4]}</p>
            <h2>¿Cómo les fue?</h2>
            <div className="lp-list">{feedback.map((label,i)=><button key={label} onClick={()=>{setLog([{id,title:c[0],date:new Date().toLocaleDateString('es-PE'),result:i},...log]);switchTo('');tell(follow[i]+' El registro queda en esta sesión hasta que guardes el plan.')}}>{label}</button>)}</div>
            <button onClick={()=>switchTo('')}>Elegir otra actividad</button></>}
          </article>})}
        {log.length>0 && <details><summary>Registro de actividades ({log.length})</summary>{log.map((v,i)=><p key={i}>{v.date} · {v.title} · {feedback[v.result]}</p>)}</details>}
        <p>Guardar es opcional. Las respuestas y registros quedan sin cifrar en este navegador y otras personas que lo usen podrían verlos. Evita guardar en equipos compartidos. No hay sincronización.</p>
        <button className="lp-go" onClick={remember}>Guardar para continuar</button>
        {saved && <button onClick={forget}>Borrar copia local</button>}
        <p>Prototipo educativo pendiente de revisión profesional. Referencias generales: <a href={source}>OMS (2 a 9 años)</a> · <a href={nice}>NICE</a> · <a href="https://www.asha.org/Practice-Portal/Clinical-Topics/Late-Language-Emergence/">ASHA</a>.</p>
        <button className="lp-go" onClick={()=>window.print()}>Imprimir esta vista o guardar PDF</button>
       </>}
      {step===0 && a[0]===4 && <p>La guía cubre de 1 a 9 años. Puedes salir y consultar los recursos generales.</p>}
      {!currentRoute && <div className="lp-nav">
       {step>0 && <button onClick={()=>{open("");tell("");setStep(step-1)}}>Volver</button>}
       {done?<button onClick={()=>{open("");tell("");setStep(0)}}>Revisar respuestas</button>:<button className="lp-go" disabled={!current.length || (step===0 && a[0]===4)} onClick={()=>setStep(step+1)}>{step===qs.length-1?'Ver mi guía':'Continuar →'}</button>}
      </div>}
    </section>
  </main>
}

type Q = {title:string; options:string[]; multi?:boolean; other?:boolean}
const questions:Q[]=[
 {title:'¿Qué edad tiene tu niño o niña?',options:prompts[0][1] as string[]},
 {title:'¿Dejó de hacer algo que antes hacía con frecuencia, como hablar, caminar o señalar?',options:['Sí','No','Tengo dudas']},
 {title:'Cuando quiere algo, ¿cómo te lo hace saber?',multi:true,options:['Usa gestos y palabras','Señala o te lleva de la mano','Hace sonidos','Dice palabras o frases','Usa dibujos o un comunicador','A veces llora y no logro entender qué pide','No lo sé todavía']},
 {title:'Cuando alguien le habla, ¿qué notas?',multi:true,options:['Usa pocas palabras y eso me preocupa','Habla, pero cuesta entenderle','En casa habla más que fuera','A veces parece no oír o no entender','Responde con palabras o gestos','No estoy seguro']},
 {title:'¿Qué ocurre cuando se acercan otros niños?',multi:true,options:['Se asusta o se esconde','Mira tranquilo sin acercarse','Juega cerca de ellos con sus propios juguetes','Se acerca y comparte el juego','A veces llora o se va','No lo he visto con otros niños']},
 {title:'¿Hay ocasiones en que llora o se angustia?',multi:true,other:true,options:['Cuando alguien le habla o lo corrige','Cuando no entendemos lo que pide','Al escuchar ruidos fuertes','Al terminar un juego o cambiar de lugar','Cuando se separa de alguien','Cuando parece tener dolor o malestar','A veces llora y no sé por qué','Otro momento. Quiero contarlo','No ocurre o no me preocupa por ahora']},
 {title:'Cuando está jugando, ¿qué suele pasar?',multi:true,options:['Disfruta si alguien juega a su lado','Prefiere jugar a solas y está tranquilo','Le cuesta seguir el juego si alguien se acerca','Se molesta mucho cuando el juego termina','Cambia de juego muy rápido y eso le dificulta participar','No he tenido ocasión de observarlo']},
 {title:'En un día normal, ¿hay algún momento que le resulte difícil?',multi:true,options:['Ponerse la ropa o los zapatos','Lavarse las manos o la cara','Guardar los juguetes','Dejar una actividad para salir','Pedir ayuda cuando algo no le sale','No lo tengo claro o no veo dificultades']},
 {title:'A la hora de dormir, ¿qué has notado?',multi:true,options:['Le cuesta quedarse dormido','Se despierta y le cuesta volver a dormir','Ronca fuerte, se atraganta o parece dejar de respirar','No he notado dificultades o no lo sé']},
 {title:'¿Dónde notas lo que te preocupa?',multi:true,options:['En casa','En el nido o colegio','En el parque o con otros niños','En lugares con mucha gente o ruido','Todavía no lo sé']},
 {title:'¿Con qué frecuencia ocurre lo que más te preocupa?',options:['Fue algo aislado','Ocurre de vez en cuando','Se repite casi todos los días','No estoy seguro']},
 {title:'¿Cómo afecta esto a su día?',multi:true,options:['Le dificulta pedir lo que necesita','Le impide disfrutar de juegos o salidas','Le dificulta descansar','Le cuesta participar en actividades diarias','Todavía no sé cuánto le afecta']},
 {title:'¿Ya le han hecho una evaluación del desarrollo?',options:['Sí, tiene indicaciones profesionales','Estamos esperando una cita','Todavía no','Prefiero no responder']},
]
const extraCards=[
 ['Lavarse sin apuro','Enséñale la toalla antes de empezar. Comprueba que el agua esté a una temperatura cómoda.','Dile «primero las manos, luego secamos». Permite que elija cómo secarse.','Si le molesta el chorro, prueba con menos caudal. Mantén la supervisión.','¿Le molestó el agua, el sonido o que le tocaran la cara?'],
 ['Preparar una despedida','Cuando esté tranquilo, cuéntale quién se quedará a su lado y cuándo volverás usando una referencia que entienda.','Si hay una despedida prevista, mantén el mensaje breve y cumple lo que prometiste.','Si se angustia, acompáñalo con alguien de confianza. No provoques separaciones para entrenarlo.','¿Qué persona o qué objeto familiar le dio tranquilidad?'],
 ['Un juego de un solo paso','Elige algo que le guste. Deja a la vista solo lo necesario para ese juego.','Muestra una acción sencilla, como hacer rodar una pelota grande. Espera sin pedir que termine.','Si pierde interés, deja que cambie. Prueba otra ocasión con menos ruido.','¿En qué ambiente pudo disfrutarlo mejor?'],
 ['Una señal para pedir ayuda','Durante una tarea habitual, muestra tu mano abierta y di «ayuda» mientras le ofreces apoyo.','Si te acerca un objeto o te mira buscando ayuda, responde enseguida.','Si no usa ese gesto, acepta cualquier otra señal. No le quites objetos para obligarlo a pedir.','¿Cómo reconociste que necesitaba ayuda?'],
 ['Cuando parece no escuchar','En una rutina tranquila, ponte cerca sin exigirle que te mire. Acompaña una frase breve con un gesto conocido.','Observa si el gesto o mostrar el objeto le facilita entender lo que viene.','Evita probar su audición con ruidos fuertes. Pide una revisión de audición y lenguaje.','¿Qué entiende mejor cuando ve el objeto?'],
]
const book=[...cards,...more,observe,...extraCards]
const meanings=[
 'Elegir entre objetos permite expresar preferencias incluso sin hablar.',
 'A veces cuesta más dejar lo que disfruta que empezar lo siguiente. Un aviso permite anticipar el cambio.',
 'Jugar al lado de otra persona también es participar. Observa si acepta compañía sin exigir turnos.',
 'Vestirse combina movimiento, texturas y varios pasos. Observa cuál le resulta difícil antes de ofrecer ayuda.',
 'Conviene distinguir si le cuesta empezar a dormir o volver a dormirse después.',
 'El descanso de quien cuida también importa.','Se puede simplificar una tarea cotidiana.',
 'Poder decir «no» o «basta» ayuda a comunicar límites.',
 'Si el malestar coincide con un sonido, observa si cambia al reducirlo. Esto no confirma una causa.',
 'Anotar cuándo despierta puede ayudar a identificar patrones para una consulta.',
 'Guardar implica dejar el juego y saber dónde va cada cosa. Mostrar un paso puede aclararlo.',
 'Una pausa permite que el niño decida si quiere seguir.',
 'Expresar una idea y pronunciar con claridad son habilidades distintas. Puedes responder al significado aunque use pocas palabras.',
 'Si sabes qué intenta decir, reconocer el mensaje puede reducir la frustración de tener que repetirlo.',
 'Sentir miedo al acercarse otros niños es distinto de observarlos con calma. Puede variar con el ruido, la confianza o la distancia.',
 'El llanto comunica malestar. Por sí solo no explica la causa. Comprueba primero si necesita consuelo o hay dolor.',
 'Participar puede significar hacer solo una parte con apoyo.',
 'Hablar menos en ciertos lugares puede depender de la comodidad o de la presión para responder. No significa que esté desobedeciendo.',
 'Con lo contado aún no hay un patrón claro. Un ejemplo concreto será más útil que adivinar la causa.',
 'El agua, la temperatura o el contacto pueden resultar incómodos en distintos momentos.',
 'Saber qué viene después puede hacer más predecible una despedida.',
 'Cambiar de juego puede reflejar interés, cansancio o distracciones. Por sí solo no identifica TDAH.',
 'Pedir ayuda también puede hacerse sin palabras.',
 'No responder puede relacionarse con la audición, la comprensión o el entorno. Una observación en casa no distingue esas causas.',
]
const art=[0,1,2,3,4,5,5,0,1,4,3,2,0,0,2,1,3,0,5,3,1,2,0,0]
const examples=['¿Pelota o cuento?','Primero guardamos y después salimos.','Voy a jugar aquí a tu lado.','¿Quieres que te ayude con la manga?','Ahora pijama y luego cuento.','¿Me ayudas?','Esto puede esperar.','Podemos parar.','Hay mucho ruido. Podemos salir.','Estoy aquí contigo.','Este va aquí.','¿Otra vez?','Auto rojo.','¿Me muestras cuál?','Podemos mirar desde aquí.','Estoy aquí. No tienes que hablar ahora.','¿Lo hacemos juntos?','Puedes señalar si quieres.','Te acompaño.','Vamos a secarnos.','Volveré después de la merienda.','Mira cómo rueda.','¿Te ayudo?','Aquí están tus zapatos.']
const keywords:[number,string,RegExp][]=[
 [8,'Ruido o sonidos',/ruido|licuadora|aspiradora|grito|cohete|musica/],
 [14,'Otros niños',/niñ|nin[oa]|parque|compan|colegio|recreo/],
 [20,'Separación',/separ|desped|me voy|se va|dejo en/],
 [4,'Descanso',/dorm|suen|noche|cama/],
 [19,'Agua o aseo',/bano|banar|agua|lavar|ducha/],
 [1,'Cambios de actividad',/termin|salir|cambi|apagar/],
 [13,'No se entiende lo que dice',/entiend|entend|habla|palabra/],
 [3,'Ropa o zapatos',/ropa|zapato|vestir/],
]
function suggest(text:string){
 const plain=text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 return keywords.filter(x=>x[2].test(plain))
}
function matches(rows:number[][],tags:number[]){
 const list=new Map<number,string[]>()
 function add(id:number,why:string){list.set(id,[...(list.get(id)??[]),why])}
 const links:number[][]=[
 [],[],[-1,-1,-1,-1,-1,0],[12,13,17,23],[14,-1,-1,-1,14],
 [15,0,8,1,20,15,15,15],[-1,-1,2,1,21],[3,19,10,1,22],[4,9],
 [],[],[0,2,18,18]]
 for(const k of [5,3,4,6,7,8,2,11]){
   for(const v of rows[k]??[]){
     const id=links[k][v]
     if(id>=0 && !(k===11 && list.size))add(id,questions[k].options[v])
   }
 }
 for(const id of tags)add(id,'Tema que confirmaste: '+keywords.find(x=>x[0]===id)?.[1])
 if(!list.size)add(18,'Necesitamos conocer mejor una situación cotidiana.')
 return Array.from(list,([id,why])=>({id,why}))
}
const storage='lumi.observaciones.5'
type Entry={id:number;outcome:number;date:string}
type WeekDay = Entry | 'rest'
function restoreWeek(value:unknown):WeekDay[]{
 if(!Array.isArray(value)||value.length>7)return []
 return value.filter(d=>d==='rest'||(d&&Number.isInteger(d.id)&&book[d.id]&&Number.isInteger(d.outcome)&&feedback[d.outcome]&&typeof d.date==='string'))
}
function schedule(ids:number[],days:WeekDay[],history:Entry[]){
 const options=ids.filter(id=>history.find(e=>e.id===id)?.outcome!==2)
 const lastDay=days[days.length-1]
 const lastId=lastDay && lastDay!=='rest'?lastDay.id:undefined
 const repeat=lastDay&&lastDay!=='rest'&&[1,3].includes(lastDay.outcome)
 const next=lastId===undefined?-1:options.indexOf(lastId)
 const start=next<0?0:repeat?next:(next+1)%options.length
 return Array.from({length:7-days.length},(_,i)=>options.length?options[(start+i)%options.length]:-1)
}
function recover(){
 try{
 const p=JSON.parse(localStorage.getItem(storage)||'null') as {rows:number[][];tags:number[];history:Entry[];extraAnswers?:DetailMap;week?:WeekDay[];choice?:number|null}|null
 if(p && Array.isArray(p.rows)&&p.rows.length===questions.length&&p.rows.every((r,k)=>Array.isArray(r)&&r.length&&r.every(i=>Number.isInteger(i)&&questions[k].options[i]))&&Array.isArray(p.tags)&&p.tags.every(i=>keywords.some(k=>k[0]===i))&&Array.isArray(p.history)&&p.history.every(e=>book[e.id]&&feedback[e.outcome]&&typeof e.date==='string'))return p
 }catch{return null}
 return null
}
type DetailMap = Record<number,number>
const clarify:Record<number,string[]>={
 4:['Al acostarse, ¿qué suele pasar primero?','Sigue con ganas de jugar','Busca compañía cuando me alejo','Parece incómodo o le duele algo','No veo un patrón'],
 9:['¿Qué notas al despertar de noche?','Busca compañía','Se despierta con ruidos','Parece tener molestias','No lo sé'],
 15:['Cuando llora, ¿qué cambia si le dan tiempo?','Se calma si esperan en silencio','Busca que alguien se quede cerca','Sigue muy incómodo','Aún no lo he observado'],
 14:['¿También se asusta con un niño conocido en un lugar tranquilo?','Allí suele sentirse cómodo','También se asusta allí','Depende del día','No lo he visto en esa situación'],
 1:['¿Qué pasa si sabe con anticipación que el juego va a terminar?','Le resulta más fácil parar','Se angustia igualmente','Varía según el juego','No lo hemos probado'],
 12:['Cuando le falta una palabra, ¿cómo te muestra lo que quiere?','Señala o muestra algo','Usa un sonido o una palabra','Se frustra y me cuesta entenderlo','No lo sé'],
 13:['¿Quién suele entender lo que dice?','Sobre todo la familia','También personas poco conocidas','Incluso en casa cuesta entenderlo','No lo sé'],
 17:['¿Dónde se comunica con mayor comodidad?','Con una persona conocida','En un lugar tranquilo','No encuentro diferencias claras','No lo sé'],
 8:['¿Qué ocurre cuando el ruido termina?','Suele recuperar la calma','Sigue molesto','A veces cambia y a veces no','No lo sé']
}
const adjust:Record<number,string[]>={
 4:['El paso del juego al descanso merece atención. Prueba un cierre tranquilo antes del pijama.','Puede costarle la despedida. Avísale dónde estarás y ofrece compañía sin imponer distancia.','Antes de cambiar hábitos, pide que revisen la molestia.','Conviene distinguir cuándo termina el juego y cuándo empieza a tener sueño.'],
 9:['Anota si se tranquiliza al notar tu presencia.','Compara una noche tranquila con otra de más ruido.','Comenta las molestias con el centro de salud antes de atribuirlas al horario.','Registra si cuesta más quedarse dormido o volver a dormir.'],
 15:['La pausa parece darle tiempo para expresarse. El tono, la sorpresa o tener que responder rápido podrían influir.','Parece buscar cercanía. Ofrécela y deja que decida si quiere contacto.','Como sigue incómodo, comprueba primero si hay dolor o algo que le molesta.','Falta saber si le incomoda el volumen, la interrupción o lo que le piden.'],
 14:['La confianza o la cantidad de gente podrían influir. No significa que rechace jugar con otros.','El miedo aparece también en un entorno conocido. Si limita sus salidas, coméntalo en una consulta.','Que a veces observe y otras se retire puede depender de cómo se acercan los demás.','Falta saber si cambia cuando hay menos gente o conoce a quien se acerca.'],
 1:['El aviso parece ayudar. La sorpresa de terminar puede ser parte de la dificultad.','Aunque reciba un aviso, puede ser difícil dejar algo que disfruta. Observa qué actividad viene después.','Compara un juego que puede retomar con otro que queda interrumpido.','Todavía no sabemos si le cuesta cerrar el juego o empezar lo siguiente.'],
 12:['Señalar ya transmite una intención. Puedes dar nombre a lo que muestra.','Responde a su mensaje y añade una palabra si le resulta cómodo.','Si se frustra, primero acepta otra forma de pedir.','Observa cómo pide algo en una rutina conocida.'],
 13:['Conocer el contexto puede facilitar entenderlo en casa.','Observa en qué palabras o situaciones resulta más difícil entenderlo.','Si cuesta entenderlo incluso en casa, merece una revisión del habla y la audición.','Pregunta a alguien conocido qué entendió sin pedirle al niño que repita.'],
 17:['La confianza puede cambiar cuánto habla.','El ruido o la cantidad de gente podrían influir.','Conviene comparar ejemplos concretos antes de atribuirlo a timidez.','Observa con quién habla espontáneamente.'],
 8:['El sonido podría influir, aunque la coincidencia no confirma la causa.','Tal vez necesite tiempo para calmarse o haya otra molestia.','Observa si también influyen la distancia y el cansancio.','No hace falta exponerlo al ruido para averiguarlo.']
}
const coaching:Record<number,string[]>={
 4:['Al final del día','Si pasa de jugar a estar en la cama y se inquieta, identifica el último momento en que todavía estaba tranquilo.','Antes de apagar la luz, enséñale el pijama y el cuento. Deja que elija un cuento corto o un momento de silencio.','Si levantarse a buscarte es lo que más se repite, anota cuándo ocurre y qué le da tranquilidad. Evita cambiar todo el horario a la vez.','En los próximos días registra cuándo se acuesta, cuándo parece dormirse y cómo despierta. Si es posible, lleva dos semanas de ejemplos a consulta.'],
 9:['Cuando se despierta','Si te llama en la noche, observa primero si hay molestias o dificultad para respirar.','Si está cómodo, usa pocas palabras y reduce el ruido que puedas controlar.','Al día siguiente anota una sola cosa que haya cambiado respecto a la noche anterior.','Si los despertares afectan el día, comparte el registro en una consulta.'],
 15:['Alguien le pide algo y rompe a llorar','Imagina que en una visita le dicen «saluda» y se esconde. No des por hecho que se porta mal.','Pide que hable una sola persona. Ponte cerca, deja de insistir y acepta un gesto o silencio. Si hay dolor, atiéndelo primero.','Una vez tranquilo, muestra que puede saludar con la mano o seguir a tu lado. No tiene que demostrarlo en ese momento.','La próxima vez observa si lo que ayudó fue bajar la voz, esperar o dejar de pedir una respuesta.'],
 14:['En el parque','Si mira a otros desde tu lado pero se esconde cuando se acercan, deja que elija la distancia.','Ofrece jugar contigo en un lugar que le resulte cómodo. Puede mirar, jugar cerca o irse.','Si otro niño quiere participar, pregunta antes. Si se aparta, respeta la distancia y termina el intento.','Compara cómo se siente cerca de un niño conocido y en un grupo, solo si ocurre de forma natural.'],
 1:['Cuando toca guardar','Si está construyendo una torre y van a salir, muéstrale qué viene después antes de retirar las piezas.','Ofrece un cierre concreto, como colocar una última pieza o dejar la torre donde está si es seguro.','Si se angustia, deja de explicar. Acompáñalo y muestra el siguiente objeto, por ejemplo sus zapatos.','Repite el mismo aviso en otra ocasión y observa si anticipa mejor el cambio.'],
 12:['Durante el juego','Si señala un carro, ya te está contando algo.','Nombra el objeto una vez. Si dice «carro», puedes decir «carro rojo» y seguir jugando.','Evita convertir el juego en una serie de preguntas o pedirle repetir.','Observa si vuelve a compartir algo contigo de cualquier manera.'],
 13:['Cuando no entiendes una palabra','Si reconoces parte de lo que dice, confirma solo esa parte.','Si se acerca a la mesa, ofrece mostrarte el objeto sin exigir otra pronunciación.','Si te equivocas, reconoce que no entendiste y dale tiempo.','Anota un ejemplo de algo que le resultó fácil comunicar y otro que costó.']
}
function referenceFor(id:number,age:number){
 if([0,7,12,13,17,22,23].includes(id))return ['Academia Americana de Pediatría · Habla, comprensión y audición','https://www.healthychildren.org/Spanish/ages-stages/toddler/Paginas/Language-Delay.aspx']
 if(id===14)return ['Academia Americana de Pediatría · Temperamento','https://www.healthychildren.org/Spanish/ages-stages/gradeschool/Paginas/How-to-Understand-Your-Childs-Temperament.aspx']
 if(id===15||id===1)return ['Academia Americana de Pediatría · Berrinches','https://www.healthychildren.org/Spanish/family-life/family-dynamics/communication-discipline/Paginas/temper-tantrums.aspx']
 if([4,9,8].includes(id)||age===0)return ['NICE · Apoyos para menores autistas, entorno y descanso',nice]
 return ['OMS · Guía de cuidadores de 2 a 9 años',source]
}
function prioritized(rows:number[][],tags:number[]){
 const list=matches(rows,tags)
 const impact=rows[11]??[]
 const extraIds=[0,2,9,18]
 for(const i of impact){
  const categories=[[0],[2],[4],[3,5]][i]
  if(categories && !list.some(x=>categories.includes(art[x.id]))){
    const id=i===2?18:extraIds[i]
    if(!list.some(x=>x.id===id))list.push({id,why:[questions[11].options[i]]})
  }
 }
 const rank=(id:number)=>impact.some(i=>[[0],[2],[4],[3,5],[]][i]?.includes(art[id]))?0:1
 return list.sort((a,b)=>rank(a.id)-rank(b.id))
}
const headings:Record<number,string>={4:'Le cuesta quedarse dormido',9:'Se despierta por la noche',14:'Cuando se acercan otros niños',15:'El llanto y lo que pasa justo antes',1:'Cuando termina una actividad',12:'Las palabras que usa para pedir',13:'Cuánto se entiende cuando habla',17:'Hablar dentro y fuera de casa',8:'Cómo reacciona al ruido'}

export default function FamilyStart({onExit}:{onExit:()=>void}){
 const [rows,write]=useState<number[][]>([])
 const [step,go]=useState(0)
 const [text,type]=useState('')
 const [tags,mark]=useState<number[]>([])
 const [history,record]=useState<Entry[]>([])
 const [saved,keep]=useState(recover)
 const [legacy,setLegacy]=useState(false)
 const [hasOld]=useState(()=>!!readPlan())
 const [active,select]=useState(-1)
 const [msg,say]=useState('')
 const [big,size]=useState(false)
 const title=useRef<HTMLHeadingElement>(null)
 const q=questions[step]
 const choices=rows[step]??[]
 const has=(k:number,v:number)=>!!rows[k]?.includes(v)
 const topics=prioritized(rows,tags)
 const [detailsById,answerMore]=useState<DetailMap>({})
 const pending=q?undefined:topics.find(item=>clarify[item.id]&&detailsById[item.id]===undefined)?.id
 const card=book[active]
 const found=suggest(text)
 const [days,setDays]=useState<WeekDay[]>([])
 const [fromPlan,planning]=useState(false)
 const [choice,pick]=useState<number|null>(null)
 const queue=schedule(topics.map(t=>t.id),days,history)
 const today=choice!==null&&queue.length>0&&history.find(e=>e.id===choice)?.outcome!==2?choice:(queue[0]??-1)
 const suggested=topics.find(t=>t.id===today)
 const latest=history.find(e=>e.id===today)
 const previous=days[days.length-1]
 function visit(id:number,plan=false){
   planning(plan)
   select(id)
   say('')
 }
 function finish(outcome:number){
   const entry={id:active,outcome,date:new Date().toLocaleDateString('es-PE')}
   record([entry,...history])
   if(fromPlan){
     setDays([...days,entry]);pick(null);visit(-3)
   }
   say(follow[outcome]+' Guarda si quieres conservar el registro.')
   title.current?.focus();window.scrollTo(0,0)
 }
 function updateWeek(next:WeekDay[]){
   setDays(next);pick(null);say('Plan actualizado. Guarda para continuar en este navegador.')
   title.current?.focus();window.scrollTo(0,0)
 }
 const last=history.find(e=>e.id===active)
 useEffect(()=>{title.current?.focus();window.scrollTo(0,0)},[step,active,pending])
 function home(){onExit();window.setTimeout(()=>{window.location.hash='inicio';window.scrollTo(0,0)},50)}
 if(legacy)return <LegacyGuide onExit={home}/>
 function choose(i:number){
   const end=q.options.length-1
   const copy=rows.slice()
   copy[step]=!q.multi||i===end?[i]:choices.includes(i)?choices.filter(j=>j!==i):[...choices.filter(j=>j!==end),i]
   if(step===5&&!copy[5].includes(7)){type('');mark([])}
   pick(null);answerMore({});write(copy);say('')
 }
 function saveLocal(){
   if(saved&&!window.confirm('¿Reemplazar la guía guardada en este navegador?'))return
   try{const data={rows,tags,history,week:days,choice,extraAnswers:detailsById};localStorage.setItem(storage,JSON.stringify(data));keep(data);title.current?.focus();window.scrollTo(0,0);say('Guardado en este navegador. Guarda de nuevo después de cada cambio.')}catch{say('No se pudo guardar. Puedes imprimir la cartilla.')}
 }
 function remove(){
   if(window.confirm('¿Eliminar la copia local de esta versión?'))try{localStorage.removeItem(storage);keep(null);say('Copia eliminada. Vuelve al inicio para cerrar esta guía.')}catch{say('No se pudo borrar la copia.')}
 }
 return <main className={'lp l6'+(big?' lp-big':'')}>
 <style>{`.lp.l6 .weekTabs,.weekActions{display:flex;gap:8px;flex-wrap:wrap;margin:1em 0}
.lp.l6 .weekTabs button,.lp.l6 .weekActions button{flex:1 1 8em;background:#eff5f3;border-radius:12px;padding:10px;text-decoration:none}
.lp.l6 .weekTabs button[aria-current]{background:#125e56;color:white}
.weekStrip{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:1.3em 0}
.weekStrip span{padding:10px 0;text-align:center;background:#f0f4f3;border-radius:12px;font-weight:700}
.weekStrip b{display:block;font-size:.76em}
.weekStrip span[aria-current]{background:#ffdfa4;color:#473016}
.weekRow{display:flex;align-items:baseline;gap:1.3em;padding:16px 0;border-bottom:1px solid #dce5e4;break-inside:avoid}
.weekRow>b{color:#13675f;flex-shrink:0}
.weekChange{border-block:1px solid #dce5e4}
@media(max-width:560px){.weekStrip{grid-template-columns:repeat(4,1fr)}.weekRow{display:block}}
@media print{.weekTabs,.weekActions,.weekChange{display:none!important}}
.lp.l6{--ink:#172f40;--sea:#10685f;--rule:#dce5e4;background:#f6f7f4;color:#344b55;font:400 1.125rem/1.62 "Segoe UI Variable Text","Segoe UI",system-ui,sans-serif;padding:0 4vw 4rem;overflow-wrap:anywhere}
.lp.l6.lp-big{font-size:1.4rem}
.l6 *{box-sizing:border-box}
.lp.l6 .lp-top,.lp.l6 .lp-box{width:100%;max-width:1040px;margin:auto}
.lp.l6 .lp-top{display:flex;align-items:center;flex-wrap:wrap;padding:12px 0;gap:14px}
.l6 .lp-top button:first-child{margin-right:auto;font-size:1.55em;letter-spacing:-.06em;text-decoration:none}
.l6 .lp-top strong span{color:#e36b4f}
.lp.l6 .lp-box{background:white;padding:clamp(20px,5vw,64px);border:1px solid var(--rule);border-radius:24px;box-shadow:0 12px 36px #20374008}
.lp.l6 :is(p,li,small,button,blockquote,h1,h2,aside){font-family:inherit;line-height:inherit;font-size:inherit;color:inherit}
.lp.l6 p{margin:.65em 0;max-width:72ch}
.lp.l6 :is(h1,h2){font-weight:730;color:var(--ink);line-height:1.19;text-wrap:balance}
.lp.l6 h1{font-size:clamp(1.7em,4vw,2.48em);margin:0 0 .55em;letter-spacing:-.04em}
.lp.l6 h2{font-size:1.35em;letter-spacing:-.025em;margin:1.45em 0 .5em}
.lp.l6 small,.lp.l6 .label7{display:block;font-size:.88em;font-weight:650;color:var(--sea)}
.lp.l6 .l6-lead{display:flex;align-items:center;gap:5%;padding:clamp(18px,4vw,38px);border-radius:20px;background:#e6f3ed;margin:24px 0}
.lp.l6 .l6-lead img{width:23%;max-width:170px;height:auto;object-fit:contain}
.lp.l6 .l6-lead h2{font-size:1.52em;margin:.35em 0}
.l6 .l6-lead p:last-child,.l6 .l6-line p:last-child{margin-bottom:0}
.lp.l6 aside{padding:1em 1.3em;background:#fff3dc;color:#693b15;border-left:4px solid #c0782a;border-radius:4px 14px 14px 4px;margin:1em 0}
.l6 .intro7 b{display:block;font-size:1.16em;color:var(--ink);margin-bottom:.35em}
.l6 .facts7{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:20px;margin:1.5em 0}
.lp.l6 .facts7 p{border-left:3px solid #62a698;padding-left:1em;margin:0}
.l6 .facts7 b{display:block;color:var(--ink)}
.l6 .notes7{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,335px),1fr))}
.lp.l6 .l6-line,.lp.l6 .l6-grid article{margin:0;border:1px solid var(--rule);padding:clamp(18px,3vw,28px);border-radius:18px;background:white}
.l6 .topic7{display:flex;align-items:center;gap:14px;margin-bottom:14px}
.l6 .topic7 img{width:68px;height:76px;object-fit:contain}
.lp.l6 .topic7 h2,.lp.l6 .l6-grid h2{font-size:1.19em;margin:.25em 0}
.lp.l6 .l6-line small{color:#485867;font-weight:600;border-top:1px solid var(--rule);padding-top:14px}
.lp.l6 .l6-line p{font-size:.97em}
.l6 .l6-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:20px;margin:2em 0}
.lp.l6 .l6-grid article{display:flex;flex-direction:column;align-items:start;background:#fcfaf5}
.l6 .l6-grid img{align-self:center;object-fit:contain;margin-bottom:12px}
.lp.l6 .l6-grid p{margin-bottom:24px}
.lp.l6 .l6-grid button{margin-top:auto;width:100%}
.l6 .practice7{max-width:74ch;margin:auto}
.lp.l6 ol{padding:0;list-style:none;counter-reset:paso;margin:1.2em 0}
.lp.l6 ol li{position:relative;counter-increment:paso;padding:0 0 24px 3.1em;min-height:3em;margin:0}
.l6 ol li:before{content:counter(paso);display:grid;place-items:center;position:absolute;left:0;top:0;width:2.15em;height:2.15em;border-radius:50%;color:white;background:var(--sea);font-weight:700}
.l6 ol li:not(:last-child):after{content:"";position:absolute;top:2.15em;bottom:0;left:1.075em;border-left:2px dotted #9bc5bb}
.lp.l6 blockquote{background:#e6f3ed;color:#164b43;font-size:1.2em;font-weight:600;line-height:1.45;font-style:normal;padding:1em 1.25em;margin:0 0 1.5em;border:0;border-radius:3px 18px 18px 18px}
.lp.l6 blockquote small{font-size:.72em;margin-bottom:.45em}
.l6 .tip7{padding:1.25em 1.45em;background:#fff6e7;border-radius:16px}
.lp.l6 .tip7 h2,.lp.l6 .l6-screen h2{margin-top:0}
.lp.l6 .l6-screen{background:#f2f6f7;padding:1.5em;margin-top:2em;border-radius:18px}
.lp.l6 .lp-list{display:grid;gap:12px;margin:1em 0}
.l6 .l6-screen .lp-list{grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))}
.lp.l6 button,.lp.l6 a{color:var(--sea);font-weight:600;text-underline-offset:4px}
.lp.l6 button{min-height:48px;cursor:pointer;font-size:.96em;line-height:1.35}
.lp.l6 .lp-list button,.lp.l6 .lp-go{padding:15px 20px;border-radius:13px;border:1px solid #b2c5c3;text-decoration:none;background:white;text-align:left;color:var(--ink);margin:0}
.lp.l6 .lp-list button[aria-pressed=true]{background:#e2f3ee;border-color:var(--sea);box-shadow:inset 0 0 0 1px var(--sea)}
.lp.l6 .lp-go{background:var(--sea);color:white;justify-content:center;text-align:center;border-color:transparent}
.lp.l6 button:disabled{opacity:.6;cursor:default}
.l6 :is(button,a,summary):focus-visible{outline:3px solid #285cc5;outline-offset:4px}
.l6 .l6-action,.l6 .l6-foot{display:flex;gap:12px 22px;align-items:center;flex-wrap:wrap;margin-top:28px}
.l6 .l6-foot{border-top:1px solid var(--rule);padding-top:20px;font-size:.91em}
.l6 .l6-foot>*:is(p,details){flex-basis:100%}
.l6 summary{cursor:pointer;font-weight:650}
@media(hover:hover){.lp.l6 .lp-list button:hover{border-color:var(--sea);background:#eef8f5}.lp.l6 .lp-go:hover{background:#094c47}}
@media(prefers-reduced-motion:no-preference){.l6 button{transition:background-color .16s,border-color .16s}}
@media(max-width:640px){.lp.l6{padding:0;background:white;font-size:1.0625rem}.lp.l6.lp-big{font-size:1.32rem}.lp.l6 .lp-box{padding:22px 5vw;border:0;border-radius:0;box-shadow:none}.lp.l6 .lp-top{padding:6px 5vw;gap:10px;font-size:.88em;border-bottom:1px solid var(--rule)}.lp.l6 .l6-lead{display:block}.lp.l6 .l6-lead img{float:right;width:28%;margin:0 0 8px 10px}.l6 .l6-lead:after{content:"";display:block;clear:both}.lp.l6 .lp-go{width:100%}.lp.l6 .l6-screen{padding:18px}}
@media print{.lp.l6{padding:0;background:white;font-size:11pt}.lp.l6 .lp-box{border:none;box-shadow:none;padding:0}.lp.l6 :is(.lp-top,.l6-foot,.l6-screen,button){display:none!important}.l6 .notes7,.l6 .l6-grid{display:block}.lp.l6 :is(.l6-line,.l6-lead,article,li,blockquote){break-inside:avoid;margin-bottom:12pt}.l6 h2{break-after:avoid}.l6 ol li:before{color:black;border:1px solid}}
`}</style>
 <div className="lp-top"><button aria-label="Lumi, volver al inicio" onClick={home}><strong>lumi<span>.</span></strong></button><button onClick={()=>size(!big)}>{big?'Texto normal':'A+ Texto grande'}</button><button onClick={home}>Ir al inicio</button></div>
 <section className="lp-box">
 {step===0&&saved&&<div className="lp-note"><button className="lp-go" onClick={()=>{answerMore(saved.extraAnswers??{});write(saved.rows);mark(saved.tags);record(saved.history);setDays(restoreWeek(saved.week));pick(typeof saved.choice==='number'&&prioritized(saved.rows,saved.tags).some(t=>t.id===saved.choice)?saved.choice:null);type('');go(questions.length);say('Guía recuperada. Por privacidad no guardamos el texto libre.')}}>Continuar mi guía</button><button onClick={remove}>Borrar copia</button></div>}
 {step===0&&hasOld&&<button onClick={()=>setLegacy(true)}>Abrir mi plan anterior (v0.4)</button>}
 {q&&<><small>Pregunta {step+1} de {questions.length}</small><progress max={questions.length} value={step+1} aria-label="Avance"/></>}
 <h1 ref={title} tabIndex={-1}>{q?q.title:pending!==undefined?clarify[pending][0]:card?card[0]:active===-3?'Mi plan semanal':active===-4?'Mis avances':active===-2?'Cartillas para tu familia':'¿Qué puede estar pasando?'}</h1>
 {msg&&<div role="status" className="lp-alt">{msg}</div>}
 {step===0&&<LumiAudio track="Cuestionario" />}
{step===0&&<p>Si no sabes qué le pasa, empieza por lo que ves. No necesitas un diagnóstico. Al volver al inicio se pierde lo que no hayas guardado.</p>}
 {step>=1&&rows[1]&&!has(1,1)&&<aside role="alert">Si perdió habilidades o tienes dudas sobre un cambio reciente, pide evaluación médica pronta. No esperes a terminar la guía.</aside>}
 {(step===5||has(8,2)||has(5,5))&&<p>Si ahora le cuesta respirar o no consigues despertarlo, busca atención de emergencia inmediatamente.</p>}
 {step>=5&&has(5,5)&&<aside>Si hay dolor o llanto inconsolable o muy distinto al habitual, busca atención médica urgente.</aside>}
 {step>=8&&has(8,2)&&<aside>Ronquidos intensos, atragantamientos o pausas al respirar durante el sueño requieren evaluación médica pronta.</aside>}
  {q?<><QuestionAudio code={'P'+String(step+1).padStart(2,'0')}/><p>{q.multi?'Marca todas las que hayas visto, aunque pasen en días distintos.':'Elige una opción.'}</p>
 <div className="lp-list">{q.options.map((label,i)=><button key={i} aria-pressed={choices.includes(i)} onClick={()=>choose(i)}><span aria-hidden="true">{choices.includes(i)?'✓':q.multi?'□':'○'}</span>{label}</button>)}</div>
 {q.other&&choices.includes(7)&&<div className="lp-note"><label>¿Qué pasaba justo antes? Evita nombres o datos personales.
 <textarea className="block w-full rounded-xl border bg-white p-3" rows={3} maxLength={450} value={text} placeholder="Por ejemplo, llora cuando prendo la licuadora" onChange={e=>{type(e.target.value);mark([])}}/></label>
 <p>El texto queda solo en esta sesión y no se guarda. Buscamos palabras, sin evaluar urgencias ni deducir causas.</p>
 {found.length>0?<><b>¿Alguno de estos temas encaja? Marca solo los que correspondan.</b><div className="lp-list">{found.map(([i,label])=><button key={i} aria-pressed={tags.includes(i)} onClick={()=>mark(tags.includes(i)?tags.filter(j=>j!==i):[...tags,i])}>{tags.includes(i)?'✓ ':''}{label}</button>)}</div></>:text.trim()&&<p>No reconozco un tema concreto. Puedes continuar con la cartilla de llanto.</p>}</div>}
 {step===0&&has(0,4)&&<p>Esta versión cubre de 1 a 9 años. Puedes volver al inicio para explorar las áreas.</p>}
 <div className="lp-nav">{step>0&&<button onClick={()=>go(step-1)}>Volver</button>}<button className="lp-go" disabled={!choices.length||(step===0&&has(0,4))} onClick={()=>{say('');go(step+1)}}>{step===questions.length-1?'Continuar':'Continuar →'}</button></div></>:
 <>
 {pending!==undefined?<><QuestionAudio code={'A'+String(pending).padStart(2,'0')}/><p>Elige lo que hayas visto. Si no lo sabes, puedes decirlo sin tener que hacer una prueba.</p>
 <div className="lp-list">{clarify[pending].slice(1).map((label,i)=><button key={label} onClick={()=>answerMore({...detailsById,[pending]:i})}>{label}</button>)}</div>
 <button onClick={()=>{go(questions.length-1);answerMore({})}}>Revisar respuestas</button></>:
 <>
 {active<0&&<nav className="weekTabs" aria-label="Mi guía familiar">
 {['Mi informe','Cartillas','Mi semana','Mis avances'].map((label,i)=><button type="button" key={label} aria-current={active===-1-i?'page':undefined} onClick={()=>visit(-1-i)}>{label}</button>)}
 </nav>}
 {active===-3&&<>
 <p>Una propuesta para siete días. Puedes parar y volver cuando quieras. Cada vez que registres una actividad o un descanso, pasarás al día siguiente.</p>
 <div className="weekStrip">{Array.from({length:7},(_,i)=><span key={i} aria-current={i===days.length?'step':undefined}>{i+1}<b>{days[i]==='rest'?'Pausa':days[i]?'Listo':i===days.length?'Hoy':'·'}</b></span>)}</div>
 {days.length<7?<>
 {suggested?<section className="l6-lead">
 <img src={import.meta.env.BASE_URL+'images/categories/'+images[art[today]]+'.png'} alt="" onError={e=>{e.currentTarget.hidden=true}}/>
 <div><small>Día {days.length+1} de 7 · {names[art[today]]}</small>
 <h2>{book[today][0]}</h2>
 <p>{suggested.why.join(' · ')}</p>
 <p>{latest?follow[latest.outcome]:book[today][1]}</p>
 <button className="lp-go" onClick={()=>visit(today,true)}>Abrir la actividad de hoy</button></div>
 </section>:<aside>Hoy dejamos las actividades que causaron malestar en pausa. Puedes descansar y volver a revisar lo ocurrido en Mis avances.</aside>}
 <div className="weekActions">
 {previous&&previous!=='rest'&&previous.outcome!==2&&history.find(e=>e.id===previous.id)?.outcome!==2&&previous.id!==today&&topics.some(t=>t.id===previous.id)&&<button onClick={()=>pick(previous.id)}>Repetir la anterior</button>}
 <button onClick={()=>updateWeek([...days,'rest'])}>Hoy descansamos</button>
 {days.length>0&&<button onClick={()=>{if(window.confirm('¿Volver al día anterior? El historial de actividades se conserva.')) updateWeek(days.slice(0,-1))}}>Volver un día</button>}
 </div>
 {topics.some(t=>t.id!==today&&history.find(e=>e.id===t.id)?.outcome!==2)&&<details className="weekChange"><summary>Cambiar de actividad</summary>
 <div className="lp-list">{topics.filter(t=>t.id!==today&&history.find(e=>e.id===t.id)?.outcome!==2).map(t=><button key={t.id} onClick={()=>{pick(t.id);say('Actividad elegida para hoy.');title.current?.focus();window.scrollTo(0,0)}}>{book[t.id][0]}</button>)}</div></details>}
 </>:<section className="tip7"><h2>Tu semana en familia</h2><p>Registraste {days.filter(d=>d!=='rest').length} días con respuesta y {days.filter(d=>d==='rest').length} de descanso. ¿Qué momento les gustaría repetir?</p>
 <button className="lp-go" onClick={()=>visit(-4)}>Revisar avances</button> <button onClick={()=>updateWeek([])}>Empezar otra semana</button></section>}
 <h2>Tu semana, día a día</h2><p>Las propuestas pueden cambiar según lo que registres. Si una actividad causó malestar, se retira de las sugerencias. Las cartillas siguen disponibles para consultarlas.</p>
 {Array.from({length:7},(_,i)=>{
 const d=days[i]
 const id=d==='rest'?-1:d?d.id:i===days.length?today:queue[i-days.length]
 return <div className="weekRow" key={i}><b>Día {i+1}</b><div>{id<0?'Descanso':book[id][0]}<small>{d==='rest'?'Pausa registrada':d?feedback[d.outcome]:i===days.length?'Hoy':'Propuesta'}</small></div></div>
 })}
 </>}
 {active===-4&&<>
 <p>Estas son tus observaciones, sin notas ni puntuaciones. Los descansos se ven en Mi semana.</p>
 {!history.length&&<p>Cuando abras una cartilla, elige una respuesta en «¿Cómo les fue?» para guardarla en este historial.</p>}
 {history.map((e,i)=><div className="weekRow" key={i}><b>{e.date}</b><div><strong>{book[e.id][0]}</strong><small>{feedback[e.outcome]}</small><p>{follow[e.outcome]}</p></div></div>)}
 <button className="lp-go" onClick={()=>visit(-3)}>Ir a mi semana</button>
 </>}
 {active===-1&&<>
<LumiAudio track="Resultados" />
 <div className="l6-lead"><img src={import.meta.env.BASE_URL+'images/categories/'+images[art[topics[0].id]]+'.png'} alt="" onError={e=>{e.currentTarget.hidden=true}}/><div><small>{questions[0].options[rows[0][0]]} · {questions[10].options[rows[10][0]]}</small>
 <h2>{has(11,2)?'El descanso merece atención':has(11,0)?'Hacerse entender le está costando':has(11,1)?'Participar en juegos o salidas le cuesta':has(11,3)?'Hay momentos del día que le cuestan':'Lo que sabemos hasta ahora'}</h2>
 <p>{has(11,2)&&has(8,0)?'Mencionaste que le cuesta dormirse y que eso afecta su descanso. Conviene distinguir lo que ocurre al dejar de jugar de lo que pasa una vez en la cama.':rows[11].map(i=>questions[11].options[i]).join(' · ')+'.'} {has(11,2)&&has(6,3)&&'Ambas dificultades pueden coincidir, pero aún no sabemos si una provoca la otra.'}</p></div></div>
 <p className="intro7"><b>¿Esto significa que tiene autismo o TDAH?</b> Estas respuestas no permiten confirmarlo ni descartarlo. Para entender qué ocurre importan su edad, cómo ha cambiado con el tiempo y qué sucede en distintos lugares.</p>
 <div className="facts7"><p><b>Dónde lo notas</b>{rows[9].map(i=>questions[9].options[i]).join(' · ')}.</p>
 <p><b>Cómo te comunica lo que quiere</b>{rows[2].map(i=>questions[2].options[i]).join(' · ')}.</p></div>
 {has(4,1)&&has(4,0)&&<p>A veces mira tranquilo y otras se asusta. Es importante distinguir cuándo disfruta observando y cuándo realmente necesita alejarse.</p>}
 {has(3,0)&&has(5,1)&&<p>Cuando no logra hacerse entender también aparece el llanto. La frustración podría influir, pero no explica necesariamente todos los episodios.</p>}
 {has(3,2)&&has(4,0)&&<p>Que hable más en casa y se asuste con otros niños invita a comparar lugares y personas. No basta para atribuirlo a timidez.</p>}
 <h2>Lo que notas en su día a día</h2><div className="notes7">{topics.map(({id,why})=><section className="l6-line" key={id}><div className="topic7"><img alt="" loading="lazy" src={import.meta.env.BASE_URL+'images/categories/'+images[art[id]]+'.png'} onError={e=>{e.currentTarget.hidden=true}}/><div><span className="label7">{names[art[id]]}</span><h2>{headings[id]??book[id][0]}</h2></div></div><small>{why.join(' · ')}</small>
 <p>{meanings[id]}</p>{adjust[id]&&<p>{adjust[id][detailsById[id]]}</p>}</section>)}
 </div><h2>Qué conviene consultar</h2>
 {rows[3].some(i=>i<4)&&<p>Por lo que cuentas del habla o la comprensión, pide una revisión del lenguaje y la audición. Puedes solicitarla desde ahora.</p>}
 <p>{has(10,2)||!has(11,4)?'Como se repite con frecuencia o afecta su día, pide una evaluación de desarrollo en tu centro de salud.':'Si te preocupa su desarrollo, puedes pedir una evaluación aunque la dificultad sea ocasional.'} {has(12,0)?'Comparte lo que ha cambiado con el equipo que ya lo atiende.':has(12,1)?'Si ya tienes una cita, lleva este resumen. En caso de empeoramiento pide que adelanten la atención.':'Lleva un ejemplo de lo que pasó antes, qué hizo el niño y qué lo ayudó.'}</p>
 <p>Esta guía familiar está en revisión. No sustituye una evaluación. Mientras consigues atención puedes consultar las cartillas gratuitas.</p>
 <div className="l6-action"><button className="lp-go" onClick={()=>visit(-3)}>Ver mi plan semanal</button><button className="lp-go" onClick={()=>select(-2)}>Ver mis cartillas ({topics.length})</button><button onClick={()=>{answerMore({});go(0);say('')}}>Revisar mis respuestas</button></div>
 </>}
 {active===-2&&<>
 <button onClick={()=>select(-1)}>← Volver a la explicación</button>
 <p>Empieza con una situación que reconozcas. Mostramos primero las que coinciden con lo que afecta su día. El orden no indica gravedad.</p>
 <div className="l6-grid">{topics.map(({id,why})=><article key={id}><img width="142" height="128" src={import.meta.env.BASE_URL+'images/categories/'+images[art[id]]+'.png'} alt="" onError={e=>{e.currentTarget.hidden=true}}/><h2>{book[id][0]}</h2><p>{why.join(' · ')}</p><button className="lp-go" onClick={()=>{visit(id)}}>{history.some(e=>e.id===id)?'Retomar cartilla':'Abrir cartilla'}</button></article>)}</div></>}
 {card&&<>
 <button onClick={()=>visit(fromPlan?-3:-2)}>{fromPlan?'Volver a mi semana':'← Mis cartillas'}</button>
 <div className="l6-lead"><img width="130" height="130" alt="" src={import.meta.env.BASE_URL+'images/categories/'+images[art[active]]+'.png'} onError={e=>{e.currentTarget.hidden=true}}/><div><small>{names[art[active]]}</small><h2>{coaching[active]?.[0]??'En casa, paso a paso'}</h2><p>{coaching[active]?.[1]??meanings[active]}</p></div></div>
 <div className="practice7">{adjust[active]&&<p>{adjust[active][detailsById[active]]}</p>}
 {last&&<aside>Última vez · {feedback[last.outcome]}. {follow[last.outcome]}</aside>}
 <h2>Antes de empezar</h2><p>{ages[rows[0][0]]} {has(2,0)?'Acepta tanto los gestos como las palabras.':has(2,4)?'Deja su comunicador al alcance.':'Dale tiempo para responder a su manera.'}</p>
 <h2>Paso a paso</h2><ol><li>{card[1]}</li><li>{card[2]}</li>{coaching[active]&&<li>{coaching[active][2]}</li>}</ol>
 <blockquote><small>Puedes decirle</small>«{examples[active]}»</blockquote>
 <div className="tip7"><h2>Si le cuesta</h2><p>{card[3]}</p>{coaching[active]&&<p>{coaching[active][3]}</p>}
 <p>Si muestra malestar, detente. No provoques la situación para ponerlo a prueba.</p>
 </div><h2>La próxima vez</h2><p>{card[4]} {coaching[active]?.[4]??'Compara una ocasión cómoda con otra difícil. Anota qué cambió y qué ayuda aceptó.'}</p>
 <p>Si persiste, empeora o afecta su día, pide apoyo en el centro de salud.</p>
 <p><a href={referenceFor(active,rows[0][0])[1]} target="_blank" rel="noreferrer">{referenceFor(active,rows[0][0])[0]}</a></p>
 {art[active]===4&&rows[0][0]>=2&&<p>Como referencia, <a target="_blank" rel="noreferrer" href="https://pubmed.ncbi.nlm.nih.gov/36414853/">Sleeping Sound</a> estudió a niños autistas de 5 a 13 años con problemas de sueño. Esta cartilla no reproduce ese tratamiento.</p>}
 <p>Material educativo en revisión. No sustituye una consulta.</p>
 </div><div className="l6-screen"><h2>¿Cómo les fue?</h2><div className="lp-list">{feedback.map((label,i)=><button key={i} onClick={()=>finish(i)}>{label}</button>)}</div>
 <button onClick={()=>visit(fromPlan?-3:-2)}>{fromPlan?'Volver a mi semana':'Volver a mis cartillas'}</button></div></>}
 <div className="l6-foot">{history.length>0&&<details><summary>Mis registros ({history.length})</summary>{history.map((e,i)=><p key={i}>{e.date} · {book[e.id][0]} · {feedback[e.outcome]}</p>)}</details>}
 <p>Guía educativa en revisión. Fuentes generales: <a href={source} target="_blank" rel="noreferrer">OMS (2 a 9 años)</a> · <a href={nice} target="_blank" rel="noreferrer">NICE</a> · <a href="https://www.healthychildren.org/Spanish/ages-stages/toddler/Paginas/Language-Delay.aspx" target="_blank" rel="noreferrer">Pediatría y lenguaje</a>.</p>
 <button onClick={()=>window.print()}>Imprimir o guardar en PDF</button>
 <p>Guardar es opcional. Una copia sin cifrar en este navegador incluye respuestas, temas confirmados, plan semanal y registros. No guardes en equipos compartidos. El texto libre se descarta.</p>
 <button className="lp-go" onClick={saveLocal}>Guardar para continuar</button>{saved&&<button onClick={remove}>Borrar copia de esta versión</button>}
 </div></>}
 </>}
 </section></main>
}
