const video = document.getElementById("video")

const estadoTexto = document.getElementById("estadoTexto")
const modoTexto = document.getElementById("modoTexto")
const modoFuncionTexto = document.getElementById("modoFuncionTexto")
const rpmTexto = document.getElementById("rpmTexto")

const ledMarcha = document.getElementById("ledMarcha")
const ledParo = document.getElementById("ledParo")

const velocidadControl = document.getElementById("velocidadControl")

const explosionSlider = document.getElementById("explosionSlider")
const explosionControl = document.getElementById("explosionControl")
const explosionInfo = document.getElementById("explosionInfo")

const btnMarcha = document.getElementById("btnMarcha")
const btnParo = document.getElementById("btnParo")

let modoActual = 1
let enMarcha = false


function obtenerNombreModo(){

if(modoActual==1) return "CORONA FIJA"
if(modoActual==2) return "SOL FIJO"
if(modoActual==3) return "PORTASATÉLITES FIJO"

}


function actualizarLEDs(){

ledMarcha.classList.toggle("active",enMarcha)
ledParo.classList.toggle("active",!enMarcha)

}


function cargarVideo(){

video.src=`assets/videos/modo${modoActual}_h.mp4`

video.load()

video.onloadedmetadata = () => {

if(modoActual==4){
video.currentTime=0.1
}else{
video.currentTime=0
}

video.pause()

}

}


function seleccionarModo(modo){

detener()

modoActual=modo

modoTexto.innerText=modo

cargarVideo()

if(modo==4){

explosionControl.style.display="flex"
explosionInfo.style.display="block"

modoFuncionTexto.style.display="none"
rpmTexto.style.display="none"
velocidadControl.style.display="none"

btnMarcha.style.display="none"
btnParo.style.display="none"

}else{

explosionControl.style.display="none"
explosionInfo.style.display="none"

modoFuncionTexto.style.display="block"
rpmTexto.style.display="block"
velocidadControl.style.display="block"

btnMarcha.style.display="inline-block"
btnParo.style.display="inline-block"

modoFuncionTexto.innerText=obtenerNombreModo()

}

}


function arrancar(){

if(modoActual==4) return
if(velocidadControl.value==0) return

enMarcha=true

estadoTexto.innerText="MARCHA"
estadoTexto.className="status marcha"

actualizarLEDs()

aplicarVelocidad()

video.play()

}


function detener(){

enMarcha=false

estadoTexto.innerText="PARADA"
estadoTexto.className="status paro"

actualizarLEDs()

video.pause()

}


function aplicarVelocidad(){

const rpm=parseInt(velocidadControl.value)

rpmTexto.innerText=`RPM: ${rpm}`

video.playbackRate = rpm/500 || 0.01

}


velocidadControl.addEventListener("input",()=>{

if(modoActual==4) return

aplicarVelocidad()

if(enMarcha){
video.play()
}

})


btnMarcha.onclick=arrancar
btnParo.onclick=detener


explosionSlider.addEventListener("input",()=>{

const porcentaje = explosionSlider.value

explosionInfo.innerText=`EXPLOSIÓN: ${porcentaje}%`

if(video.duration){
video.currentTime = video.duration*(porcentaje/100)
}

})


window.onload=()=>{

seleccionarModo(1)
actualizarLEDs()

}