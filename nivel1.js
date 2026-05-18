//Creacion de un objeto simple
const auto = {
    marca: "Peugeot",
    modelo:"206",

    arrancar: function() {
        console.log("El auto arrancó");
    }
};

//Acceder a propiedades
console.log(auto.marca); //Peugeot
console.log(auto.modelo); //206

//Usar método
console.log(auto.arrancar()); //El auto arrancó
