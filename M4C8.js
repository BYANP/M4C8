
const miLista = ["velma", "exploradora", "jane", "john", "harry"];

console.log();
for (let i = 0; i < miLista.length; i++) {
    console.log(miLista[i]);
}

console.log();
let contador = 0; 
while (contador < miLista.length) {
    console.log(miLista[contador]);
    contador++; 
}

console.log();
const saludo = () => {
    return "Hola mundo";
};

console.log(saludo());