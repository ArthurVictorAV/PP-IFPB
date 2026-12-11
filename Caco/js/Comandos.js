class Comando {
    constructor(monkey) {
        this.monkey = monkey;
    }

    executar() {
        throw new Error("Cada comando precisa implementar executar()");
    }
}

class AlimentarComando extends Comando {
    executar() { this.monkey.alimentar(); }
}

class BrincarComando extends Comando {
    executar() { this.monkey.brincar(); }
}

class DescansarComando extends Comando {
    executar() { this.monkey.descansar(); }
}

class BaterComando extends Comando {
    executar() { this.monkey.bater(); }
}

class ReiniciarComando extends Comando {
    executar() { this.monkey.reiniciar(); }
}

class MudarDificuldadeComando extends Comando {
    constructor(monkey, estrategia) {
        super(monkey);
        this.estrategia = estrategia;
    }

    executar() { this.monkey.definirEstrategia(this.estrategia); }
}
