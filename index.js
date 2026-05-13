function virarCarta(spancarta) {
    console.log('Virou a carta', spancarta)


    const spancartaElement = document.getElementById(`${spancarta}`)
    
    console.log(spancartaElement.classList)
    console.log(spancartaElement.innerHTML)
    if (spancartaElement.classList.value === 'amostra') {
        spancartaElement.classList.remove('amostra')
        spancartaElement.classList.add('escondido')
    }
    else {
        spancartaElement.classList.remove('escondido')
        spancartaElement.classList.add('amostra')
        
    }
    const objeto = {
        cartaSelecionada: spancarta, 
        animal: `${spancartaElement.innerHTML.trim()}`
    }
    
    
    const cartaSelecionada = JSON.parse(localStorage.getItem('cartaSelecionada'))
    const spancartaAntiga = document.getElementById(cartaSelecionada.cartaSelecionada.trim())
    console.log(cartaSelecionada.animal)
    console.log(cartaSelecionada.cartaSelecionada, 'Carta do localstorage')
    
    if(spancartaElement.innerHTML.trim() === cartaSelecionada.animal.trim() && spancarta != cartaSelecionada.cartaSelecionada.trim()){
        spancartaElement.classList.remove('escondido')
        spancartaElement.classList.add('amostra')
        alert('Você achou os pares!')
    }else{
        spancartaAntiga.classList.remove('amostra')
        spancartaAntiga.classList.add('escondido')
    }
    localStorage.setItem('cartaSelecionada', JSON.stringify(objeto))

}