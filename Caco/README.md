# Caco: macaco virtual com padrões de projeto

App web de página única (HTML + CSS + JavaScript puro). Cuide do Caco: alimente, deixe descansar, brinque
(ou bata, se tiver coragem). Se a vida chegar a zero, o jogo acaba.

Para rodar: abra o `index.html` no navegador.

## Onde está cada padrão

| Padrão | Arquivo | Como foi usado |
|---|---|---|
| **Singleton** | `js/Monkey.js` | Só existe um Caco no sistema: `Monkey.criar()` devolve sempre a mesma instância. |
| **Facade** | `js/CacoFacade.js` | Todos os botões chamam a fachada (`jogo.alimentar()`, `jogo.brincar()`...). |
| **Observer** | `js/Monkey.js`, `js/SoundManager.js`, `js/InterfaceManager.js`, `js/CacoFacade.js` | O Caco é o Subject. Tela, som e fachada se inscrevem e reagem aos eventos (`acao`, `cansado`, `morreu`, `reinicio`). |
| **Command** | `js/Comandos.js` | Cada botão vira uma classe com `executar()` (Alimentar, Brincar, Descansar, Bater, Reiniciar, MudarDificuldade). |
| **Factory** | `js/Fabricas.js` | `SomFactory` (fábrica de sons) e `ComandoFactory` (fábrica de comandos). |
| **Strategy** | `js/Estrategias.js` | Dificuldade Fácil, Normal ou Difícil: o jogador troca o algoritmo de desgaste em tempo de execução. |
| **Decorator** | `js/PerdaVida.js` | `CansacoDecorator` embrulha a perda de vida e soma +4. |
| **State** | `js/Estados.js` | Feliz, Triste, Cansado e Morto: cada estado tem seu comportamento e decide o próximo estado. |
| **Dependency Injection** | `js/index.js` | Raiz de composição: cria tudo e injeta pelo construtor (observadores e estratégia no Caco, fábrica de sons no som, DOM na interface, Caco e fábrica de comandos na fachada). |

## Fluxo de uma ação

```
Botão → CacoFacade → ComandoFactory cria o Comando → Comando.executar() → Monkey (muda status e estado)
      → Monkey notifica os Observers → Tela redesenha / Som toca / Fachada para o relógio (se morreu)
```

## Estados do Caco

```
Feliz ⇄ Triste ⇄ Cansado   →   Morto   →(reiniciar)→   Feliz
```
