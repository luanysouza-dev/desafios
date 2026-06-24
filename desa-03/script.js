let lista = [
    { nome: 'Bootstra' },
    { nome: 'React' },
    { nome: 'Angular' },
    { nome: 'Vue.js' }
]

let ul = document.querySelector('ul')
let text = document.querySelector('.text')

lista.forEach(({ nome }) => {
    let li = document.createElement('li')
    let text = document.createElement('p')


    text.textContent = `${nome}`


    li.append(text)

    document.querySelector('ul').append(li)


})

text.addEventListener('input', () => {
    ul.innerHTML = ''
    let filtro = lista.filter(e => e.nome.toLowerCase().includes(text.value.toLowerCase()))
    filtro.forEach(list => {
        let li = document.createElement('li')
        let text = document.createElement('p')


        li.textContent = `${list.nome}`

        ul.append(li)
        
    })
})