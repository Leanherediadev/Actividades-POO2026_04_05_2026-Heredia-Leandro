//Desafio cuenta bancaria

class CuentaBancaria {
    constructor(saldo) {
        this.saldo =saldo;
    }


depositar(monto) {
    this.saldo += monto;
    return `Depositaste $${monto}`;
}

retirar(monto) {
    if (monto > this.saldo) {
        return "Fondos insuficientes";
    }

    this.saldo -= monto;
    return `Retirasrte $${monto}`;
}

verSaldo() {
    return `Saldo actual: $${this.saldo}`;
}
}

const cuenta1 = new CuentaBancaria(1000);

console.log(cuenta1.verSaldo());

console.log(cuenta1.depositar(500));

console.log(cuenta1.retirar(300));

console.log(cuenta1.verSaldo());

console.log(cuenta1.retirar(1500));