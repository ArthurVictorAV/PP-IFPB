class CacoFacade {
    constructor({ monkey, fabricaComandos, dificuldades }) {
        this.monkey = monkey;
        this.fabricaComandos = fabricaComandos;
        this.dificuldades = dificuldades;
        this.intervalo = null;
        this.monkey.adicionarObservador(this);
    }

    
    atualizar(evento) {
        if (evento.tipo === "morreu") this.pararRelogio();
    }

   
    iniciar() {
        if (this.intervalo !== null || !this.monkey.estaVivo) return;
        this.monkey.notificar({ tipo: "status" }); 
        this.intervalo = setInterval(() => this.monkey.passarTempo(), 1000);
    }

    pararRelogio() {
        clearInterval(this.intervalo);
        this.intervalo = null;
    }

    
    alimentar() { this.executar("alimentar"); }
    brincar() { this.executar("brincar"); }
    descansar() { this.executar("descansar"); }
    bater() { this.executar("bater"); }

    reiniciar() {
        this.pararRelogio();
        this.executar("reiniciar");
        this.iniciar();
    }

    mudarDificuldade(chave) {
        const estrategia = this.dificuldades[chave];
        if (estrategia) this.executar("dificuldade", estrategia);
    }

    
    executar(nome, extra) {
        this.fabricaComandos.criar(nome, this.monkey, extra).executar();
    }
}
