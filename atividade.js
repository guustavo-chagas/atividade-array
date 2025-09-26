let nomes = ["Ana", "Carlos", "Mariana", "João", "Pedro"];
console.log("Terceiro nome:", nomes[2]);

nomes.push("Fernanda");
nomes.unshift("Lucas");
console.log("Array após adicionar nomes:", nomes.join(", "));

nomes.pop();
console.log("Array atualizado:", nomes.join(", "));

let numeros = [2, 4, 6, 8];
let dobrados = numeros.map(function(num) {
  return num * 2;
});
console.log("Valores dobrados:", dobrados.join(", "));

let lista = [1, 3, 5, 7, 9];
let maioresQueCinco = lista.filter(function(num) {
  return num > 5;
});
console.log("Números maiores que 5:", maioresQueCinco.join(", "));
