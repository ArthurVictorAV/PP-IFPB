class SoundManager {
    constructor(fabricaDeSons) {
        this.tempoSom = null;
        this.sons = {};
        fabricaDeSons.nomes().forEach(nome => {
            this.sons[nome] = fabricaDeSons.criar(nome);
        });
    }

    atualizar(evento, monkey) {
        if (evento.tipo === "acao" && monkey.estaVivo) this.tocar(evento.acao);
        if (evento.tipo === "cansado") this.tocar("descansar");
        if (evento.tipo === "morreu") this.tocar("morrer");
        if (evento.tipo === "reinicio") this.tocar("reiniciar");
    }

    tocar(nome) {
        this.parar();
        const audio = this.sons[nome];
        audio.play().catch(() => {});
        if (nome !== "morrer") {
            this.tempoSom = setTimeout(() => {
                audio.pause();
                this.tempoSom = null;
            }, 2500);
        }
    }

    parar() {
        clearTimeout(this.tempoSom);
        this.tempoSom = null;
        Object.values(this.sons).forEach(audio => {
            audio.pause();
            audio.currentTime = 0;
        });
    }
}
