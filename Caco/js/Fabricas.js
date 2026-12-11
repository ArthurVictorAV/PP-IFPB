class SomFactory {
    caminhos = {
        alimentar: "audios/banana-come.mp3",
        brincar: "audios/olha-o-macaco_1SSAZCI.mp3",
        descansar: "audios/ronco-do-tiktok.mp3",
        bater: "audios/MonkeyDeath.mp3",
        reiniciar: "audios/Monkey.mp3",
        morrer: "audios/e-morreu-didi.mp3"
    };

    nomes() {
        return Object.keys(this.caminhos);
    }

    criar(nome) {
        return new Audio(this.caminhos[nome]);
    }
}

class ComandoFactory {
    criar(nome, monkey, extra) {
        const classes = {
            alimentar: AlimentarComando,
            brincar: BrincarComando,
            descansar: DescansarComando,
            bater: BaterComando,
            reiniciar: ReiniciarComando,
            dificuldade: MudarDificuldadeComando
        };
        const Classe = classes[nome];
        if (!Classe) throw new Error("Comando desconhecido: " + nome);
        return new Classe(monkey, extra);
    }
}
