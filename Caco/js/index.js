const interfaceManager = new InterfaceManager(document);
const soundManager = new SoundManager(new SomFactory());

const monkey = Monkey.criar({                       
    estrategia: Dificuldades.normal,                
    observadores: [interfaceManager, soundManager]  
});

const jogo = new CacoFacade({                       
    monkey,
    fabricaComandos: new ComandoFactory(),
    dificuldades: Dificuldades
});

document.querySelectorAll("[data-acao]").forEach(botao => {
    botao.addEventListener("click", () => jogo[botao.dataset.acao]());
});
document.getElementById("restartButton").addEventListener("click", () => jogo.reiniciar());
document.getElementById("dificuldade").addEventListener("change", e => jogo.mudarDificuldade(e.target.value));

jogo.iniciar();
