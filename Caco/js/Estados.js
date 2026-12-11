class EstadoBase {
    vivo = true;
    aoEntrar(monkey) {}
    brincar(monkey) {}
    criarPerdaVida(perdaBase) { return perdaBase; }
    efeito(perda) { return `Próximo ciclo: -${perda} de vida (perda normal).`; }
}

class EstadoFeliz extends EstadoBase {
    nome = "Feliz";
    imagem = "images/monkey (2).png";
    dica = "Brincar: +20 felicidade e -12 energia.";

    brincar(m) { m.alterarStatus("felicidade", 20); m.alterarStatus("energia", -12); }

    proximo(m) {
        if (m.isDead) return new EstadoMorto();
        if (m.energia <= 30) return new EstadoCansado();
        if (m.felicidade <= 30) return new EstadoTriste();
        return this;
    }
}

class EstadoTriste extends EstadoBase {
    nome = "Triste";
    imagem = "images/monkeyHit.png";
    dica = "Brincar: +10 felicidade e -8 energia.";

    brincar(m) { m.alterarStatus("felicidade", 10); m.alterarStatus("energia", -8); }

    proximo(m) {
        if (m.isDead) return new EstadoMorto();
        if (m.energia <= 30) return new EstadoCansado();
        if (m.felicidade > 30) return new EstadoFeliz();
        return this;
    }
}

class EstadoCansado extends EstadoBase {
    nome = "Cansado";
    imagem = "images/monkeyCansado.png";
    dica = "Brincar: +5 felicidade e -6 energia. Preciso descansar!";

    brincar(m) { m.alterarStatus("felicidade", 5); m.alterarStatus("energia", -6); }
    
    criarPerdaVida(perdaBase) { return new CansacoDecorator(perdaBase); }
    efeito(perda) { return `Próximo ciclo: -${perda} de vida (${perda - 4} + 4 por cansaço).`; }

    aoEntrar(monkey) { monkey.notificar({ tipo: "cansado" }); }

    proximo(m) {
        if (m.isDead) return new EstadoMorto();
        if (m.energia > 30) return m.felicidade <= 30 ? new EstadoTriste() : new EstadoFeliz();
        return this;
    }
}

class EstadoMorto extends EstadoBase {
    vivo = false;
    nome = "Fim de jogo";
    imagem = "images/monkeyDead.png";
    dica = "Reinicie para cuidar do Caco novamente.";

    efeito() { return "O tempo parou."; }

    aoEntrar(monkey) { monkey.notificar({ tipo: "morreu" }); }

    proximo() { return this; } 
}
