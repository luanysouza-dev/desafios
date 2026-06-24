let produtos = [
    {nome:'Notebook', preco:150},
    {nome:'Smartphone', preco: 80},
    {nome:'Fone de ouvido', preco: 350}
]

let ul = document.querySelector('ul')
let total = document.querySelector('h2')

produtos.forEach(({nome,preco})=>{
    let li = document.createElement('li')
    let text = document.createElement('p')
    let inp = document.createElement('input')

    text.textContent = `${nome} (R$${preco})`
    inp.type = 'number'
    inp.dataset.preco = preco

    li.append(text,inp)

    document.querySelector('ul').append(li)

    inp.addEventListener('change',()=>{
        if(inp.value < 0){
            inp.value = 0
        }
         let valtotal = 0
        document.querySelectorAll('input').forEach(input => {
            let quant = input.value
            let quantidade = input.dataset.preco

            valtotal += Number(quantidade) * quant
        });
        total.textContent = `Total: R$ ${valtotal}`
    })
})