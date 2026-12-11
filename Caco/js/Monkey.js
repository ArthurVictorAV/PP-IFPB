class Monkey {
    static instancia = null;

    static criar(dependencias) {
        if (!Monkey.instancia) Monkey.instancia = new Monkey(dependencias);
        return Monkey.instancia;
    }

    constructor({ estrategia, observadores = [] }) {
        if (Monkey.instancia) throw new Error("Já existe um Caco! Use Monkey.criar().");
        this.estrategia = estrategia;
        this.observadores = [...observadores];
        this.zerar();
    }

    zerar() {
        this.monkeyLife = 100;
        this.energia = 100;
        this.felicidade = 100;
        this.segundos = 0;
        this.estado = new EstadoFeliz();
    }

    adicionarObservador(observador) {
        this.observadores.push(observador);
    }

    notificar(evento) {
        this.observadores.forEach(o => o.atualizar(evento, this));
    }

    get isDead() { return this.monkeyLife === 0; }
    get estaVivo() { return this.estado.vivo; }

    alterarStatus(atributo, quantidade) {
        this[atributo] = Math.max(0, Math.min(100, this[atributo] + quantidade));
    }

    receiveDamage(dano) {
        this.alterarStatus("monkeyLife", -dano);
    }

    verificarEstado() {
        const novo = this.estado.proximo(this);
        if (novo === this.estado) return;
        this.estado = novo;
        this.estado.aoEntrar(this);
    }

    calcularPerdaVida() {
        const base = new PerdaVida(this.estrategia.perdaVida());
        return this.estado.criarPerdaVida(base).calcular();
    }

    alimentar() {
        if (!this.estaVivo) return;
        this.alterarStatus("monkeyLife", 25);
        this.concluirAcao("alimentar");
    }

    descansar() {
        if (!this.estaVivo) return;
        this.alterarStatus("energia", 30);
        this.concluirAcao("descansar");
    }

    brincar() {
        if (!this.estaVivo) return;
        this.estado.brincar(this); 
        this.concluirAcao("brincar");
    }

    bater() {
        if (!this.estaVivo) return;
        this.receiveDamage(25);
        this.concluirAcao("bater");
    }

    concluirAcao(acao) {
        this.verificarEstado();
        this.notificar({ tipo: "status" });
        this.notificar({ tipo: "acao", acao });
    }

    passarTempo() {
        if (!this.estaVivo) return;
        this.segundos += 1;
        if (this.segundos % 5 === 0) { 
            this.receiveDamage(this.calcularPerdaVida());
            this.alterarStatus("energia", -this.estrategia.perdaEnergia());
            this.alterarStatus("felicidade", -this.estrategia.perdaFelicidade());
            this.verificarEstado();
        }
        this.notificar({ tipo: "status" });
    }

    definirEstrategia(estrategia) {
        this.estrategia = estrategia;
        this.notificar({ tipo: "dificuldade" });
    }

    reiniciar() {
        this.zerar();
        this.notificar({ tipo: "reinicio" });
        this.notificar({ tipo: "status" });
    }
}
