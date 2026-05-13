function virarCarta (spancarta) {
   console.log('Virou a carta', spancarta)
   

   const spancarta1Element = document.getElementById(`${spancarta}`)
   const spancarta2Element = document.getElementById
    console.log(spancarta1Element.classList)
    console.log(spancarta1Element.innerHTML)
   if(spancarta1Element.classList.value === 'amostra'){
    spancarta1Element.classList.remove('amostra')
    spancarta1Element.classList.add('escondido')
   }
   else{
    spancarta1Element.classList.remove('escondido')
    spancarta1Element.classList.add('amostra')
   }

//    if(spancarta1Element.innerHTML === 'Animal: Urso'){
//     alert('Você encontrou os pares')
// }

}