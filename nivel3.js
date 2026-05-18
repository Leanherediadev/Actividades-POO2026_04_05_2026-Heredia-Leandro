//Prototipos
function Persona(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
}

// Agregar método al prototipo
Persona.prototype.caminar = function() {
    return "Estoy caminando";
};

const persona1 = new Persona("Leandro", 26);

console.log(persona1.caminar());

/*
El método se comparte entre todos los objetos
y no se crea una copia nueva por cada instancia.
*/