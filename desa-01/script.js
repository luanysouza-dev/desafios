let botao = document.querySelector('.botao')
let buttontype = true

botao.addEventListener('click',()=>{
    if(buttontype){
        document.body.classList.add('tema')
        botao.textContent = 'azul'
    }
    else{
        document.body.classList.remove('tema')
        botao.textContent = 'vermelho'
    }
    buttontype = !buttontype
})