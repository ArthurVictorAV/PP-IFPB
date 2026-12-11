class DificuldadeFacil {
    nome = "Fácil";
    perdaVida() { return 1; }
    perdaEnergia() { return 3; }
    perdaFelicidade() { return 2; }
}

class DificuldadeNormal {
    nome = "Normal";
    perdaVida() { return 2; }
    perdaEnergia() { return 5; }
    perdaFelicidade() { return 4; }
}

class DificuldadeDificil {
    nome = "Difícil";
    perdaVida() { return 3; }
    perdaEnergia() { return 7; }
    perdaFelicidade() { return 6; }
}

const Dificuldades = {
    facil: new DificuldadeFacil(),
    normal: new DificuldadeNormal(),
    dificil: new DificuldadeDificil()
};
