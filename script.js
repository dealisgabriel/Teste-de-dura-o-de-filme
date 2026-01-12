
function calcularDuracao(){


const tituloFilme = document.getElementById("titulo").value
const duracaoFilme = document.getElementById("duracao").value

const horas = Math.floor(duracaoFilme / 60)
const minutos = duracaoFilme - (horas * 60)

document.getElementById("tituloSaida").textContent = "O nome do filme é: " + tituloFilme.toUpperCase()
document.getElementById("duracaoSaida").textContent = "Este filme tem duração de " + horas + " horas e " + minutos + " minutos."
}  