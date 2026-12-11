class PerdaVida {
    constructor(valor = 2) {
        this.valor = valor;
    }

    calcular() {
        return this.valor;
    }
}

class CansacoDecorator {
    constructor(perdaOriginal) {
        this.perdaOriginal = perdaOriginal;
    }

    calcular() {
        return this.perdaOriginal.calcular() + 4;
    }
}
