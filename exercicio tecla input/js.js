const lista = document.querySelectorAll('input[type=button]')
const tel = document.querySelector('input[type=tel]')
const botaolimpar = document.querySelector('.limpo')
for (let contador = 0; contador < lista.length; contador++) {
    const tecla = lista[contador]
    tecla.onclick = function () {
        tel.value = tel.value + tecla.value;
    }
}
botaolimpar.onclick = function () {
    tel.value = ''
}
const apagarUltimo = document.querySelector('.limpar')
apagarUltimo.onclick = function () {
    tel.value = tel.value.slice(0, tel.value.length - 1)
}