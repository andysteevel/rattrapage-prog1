function findOddRed (array) {

  const count = 0 

  array.forEach(nombre =>{
    count[nombre] = (count[nombre] || 0) + 1}
)

  for (let nombre in count){
    if (count[nombre] % 2 !== 0){
      return parseInt(nombre)
   }   
}
}