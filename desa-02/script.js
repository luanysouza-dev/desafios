let text = document.querySelector('.text')
let contador = document.querySelector('h2')
let caracteres = 267

text.addEventListener('input',()=>{
    contador.textContent = `${(caracteres- text.value.length)} caracteres restantes`
})