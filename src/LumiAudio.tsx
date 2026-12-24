import {useRef,useState} from 'react'
import './LumiAudio.css'

const labels = {
  Bienvenida: 'Bienvenida a Lumi',
  Cuestionario: 'Cómo responder las preguntas',
  Resultados: 'Cómo leer tu guía'
}

const clips=import.meta.glob<string>('./assets/audio/preguntas/*.mp3',{eager:true,query:'?url',import:'default'})
export function QuestionAudio({code}:{code:string}){
  const url=clips['./assets/audio/preguntas/'+code+'.mp3']
  return url?<Player key={code} url={url} label="Pregunta y opciones"/>:null
}
export default function LumiAudio({track}:{track:keyof typeof labels}){
  return <Player key={track} url={import.meta.env.BASE_URL+'audio/'+track+'.mp3'} label={labels[track]}/>
}
function Player({url,label}:{url:string;label:string}){
  const ref=useRef<HTMLAudioElement>(null)
  const [error,setError]=useState(false)
  const [speed,setSpeed]=useState(1)
  const [playing,setPlaying]=useState(false)
  const [duration,total]=useState(0)
  const [time,position]=useState(0)
  const clock=(s:number)=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
  async function play(restart=false){
    const a=ref.current
    if(!a)return
    if(!restart&&!a.paused){a.pause();return}
    setError(false)
    try{
      document.querySelectorAll<HTMLAudioElement>('.lumi-sound audio').forEach(other=>{if(other!==a)other.pause()})
      if(a.error)a.load()
      if(restart||a.ended)a.currentTime=0
      a.playbackRate=speed
      await a.play()
    }catch(e){if(!(e instanceof DOMException && e.name==='AbortError'))setError(true)}
  }
  return <section className="lumi-sound" aria-label={label}>
    <audio ref={ref} onPlay={e=>{const el=e.currentTarget;document.querySelectorAll<HTMLAudioElement>('.lumi-sound audio').forEach(other=>{if(other!==el)other.pause()})}} preload="none" src={url}
      onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)}
      onEnded={()=>setPlaying(false)} onError={()=>{setError(true);setPlaying(false)}}
      onLoadedMetadata={e=>{const a=e.currentTarget; a.playbackRate=speed;total(Number.isFinite(a.duration)?a.duration:0)}}
      onTimeUpdate={e=>position(e.currentTarget.currentTime)}/>
    <strong>{label}</strong>
    <div>
      <button type="button" onClick={()=>void play()}>{playing?'Ⅱ Pausar':error?'Reintentar':'▶ Escuchar'}</button>
      <button type="button" onClick={()=>void play(true)}>↺ Repetir</button>
      <select aria-label="Velocidad del audio" value={speed} onChange={e=>{
        const v=Number(e.target.value); setSpeed(v);if(ref.current)ref.current.playbackRate=v
      }}>
        <option value={0.75}>0,75×</option><option value={1}>1×</option><option value={1.25}>1,25×</option><option value={1.5}>1,5×</option>
      </select>
    </div>
    {duration>0&&<div><input type="range" min={0} max={duration} step={0.1} value={time}
      aria-label="Posición del audio" aria-valuetext={clock(time)+' de '+clock(duration)}
      onChange={e=>{if(ref.current)ref.current.currentTime=Number(e.target.value)}}/>
      <span>{clock(time)} / {clock(duration)}</span></div>}
    {error&&<p role="status">No se pudo reproducir el audio. Puedes volver a intentarlo o continuar leyendo.</p>}
  </section>
}
