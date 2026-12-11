class InterfaceManager {
    constructor(doc) {
        this.doc = doc;
        ["monkeyFace", "humorTexto", "dica", "tempo", "efeito", "gameOver", "regras", "historico"].forEach(id => {
            this[id] = doc.getElementById(id);
        });
        this.botoes = doc.querySelectorAll("[data-acao]");
        this.reacao = null;
        this.tempoReacao = null;
        this.reacoes = {
            alimentar: { imagem: "images/monkeyComendo.png", descricao: "Caco comendo banana" },
            brincar: { imagem: "images/monkeyBrincando.png", descricao: "Caco brincando" },
            descansar: { imagem: "images/monkeyCansado.png", descricao: "Caco descansando" },
            bater: { imagem: "images/monkeyHit.png", descricao: "Caco machucado" }
        };
        this.textosHistorico = {
            alimentar: "Alimentou o Caco",
            brincar: "Brincou com o Caco",
            descansar: "Deixou o Caco descansar",
            bater: "Bateu no Caco"
        };
    }

    atualizar(evento, monkey) {
        if (evento.tipo === "reinicio") {
            this.cancelarReacao();
            this.historico.replaceChildren();
        }
        if (evento.tipo === "morreu") this.cancelarReacao();
        if (evento.tipo === "acao") {
            this.registrarHistorico(this.textosHistorico[evento.acao]);
            if (monkey.estaVivo) this.mostrarReacao(evento.acao, monkey);
        }
        this.renderizar(monkey);
    }

    registrarHistorico(texto) {
        const item = this.doc.createElement("li");
        item.textContent = texto;
        this.historico.prepend(item);
        while (this.historico.children.length > 5) this.historico.lastChild.remove();
    }

    mostrarReacao(acao, monkey) {
        this.cancelarReacao();
        this.reacao = this.reacoes[acao];
        this.tempoReacao = setTimeout(() => {
            this.reacao = null;
            this.tempoReacao = null;
            this.renderizar(monkey);
        }, 2500);
    }

    cancelarReacao() {
        clearTimeout(this.tempoReacao);
        this.tempoReacao = null;
        this.reacao = null;
    }

    atualizarBarra(id, valor) {
        this.doc.getElementById(id + "Bar").value = valor;
        this.doc.getElementById(id + "Percent").textContent = valor + "%";
    }

    renderizar(monkey) {
        const estado = monkey.estado;
        const estrategia = monkey.estrategia;
        this.atualizarBarra("monkeyLife", monkey.monkeyLife);
        this.atualizarBarra("energia", monkey.energia);
        this.atualizarBarra("felicidade", monkey.felicidade);
        this.tempo.textContent = monkey.segundos + " s";

        const reagindo = estado.vivo && this.reacao;
        this.monkeyFace.src = reagindo ? this.reacao.imagem : estado.imagem;
        this.monkeyFace.alt = reagindo ? this.reacao.descricao : "Caco " + estado.nome.toLowerCase();
        this.humorTexto.textContent = estado.nome;
        this.dica.textContent = estado.dica;
        this.efeito.textContent = estado.efeito(monkey.calcularPerdaVida());
        this.regras.textContent = `Dificuldade ${estrategia.nome}: a cada 5 segundos, ` +
            `-${estrategia.perdaEnergia()} energia, -${estrategia.perdaFelicidade()} felicidade ` +
            `e -${estrategia.perdaVida()} vida. Com energia em 30% ou menos, a perda de vida ganha +4.`;
        this.gameOver.hidden = estado.vivo;
        this.botoes.forEach(botao => { botao.disabled = !estado.vivo; });
    }
}
