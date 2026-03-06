// TEXTO QUE SE ESCRIBE SOLO

const texto = "A veces el corazón siente algo que no se puede explicar...";

let i=0

function escribir(){

if(i < texto.length){

document.getElementById("mensaje").innerHTML += texto.charAt(i)

i++

setTimeout(escribir,40)

}

}

escribir()



// COFRE

function abrirCofre(){

document.getElementById("anillo").classList.add("mostrar")

document.getElementById("carta").classList.add("mostrar")

document.getElementById("foto").style.display="block"

document.getElementById("musica").play()

explosionCorazones()

}



// CORAZONES

const canvas=document.getElementById("corazones")
const ctx=canvas.getContext("2d")

canvas.width=window.innerWidth
canvas.height=window.innerHeight

let corazones=[]

for(let i=0;i<80;i++){

corazones.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:Math.random()*10+5,
speed:Math.random()*2+1

})

}

function animar(){

ctx.clearRect(0,0,canvas.width,canvas.height)

ctx.fillStyle="pink"

corazones.forEach(c=>{

ctx.beginPath()

ctx.arc(c.x,c.y,c.size,0,Math.PI*2)

ctx.fill()

c.y+=c.speed

if(c.y>canvas.height){

c.y=0
c.x=Math.random()*canvas.width

}

})

requestAnimationFrame(animar)

}

animar()



// EXPLOSION DE CORAZONES

function explosionCorazones(){

for(let i=0;i<30;i++){

let corazon=document.createElement("div")

corazon.innerHTML="❤️"

corazon.style.position="fixed"
corazon.style.left=Math.random()*window.innerWidth+"px"
corazon.style.top=Math.random()*window.innerHeight+"px"
corazon.style.fontSize="30px"

document.body.appendChild(corazon)

setTimeout(()=>{

corazon.remove()

},2000)

}

}