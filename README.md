# Assistente Cyberpunk RED — Criador de Personagens & Loja (v14 / pt-BR)

[![Foundry VTT v14](https://img.shields.io/badge/Foundry%20VTT-v14-orange)](https://foundryvtt.com/)
[![Cyberpunk RED](https://img.shields.io/badge/Sistema-Cyberpunk%20RED%20v1.0.4-red)](https://github.com/thiagosiebert/fvtt-cyberpunk-red-v14)
[![Idioma](https://img.shields.io/badge/Idioma-Português%20(BR)-brightgreen)](#)
[![Licença](https://img.shields.io/badge/Licença-MIT-blue)](LICENSE)

Módulo completo de assistentes interativos para **Cyberpunk RED** no **Foundry VTT v14**, totalmente traduzido para **Português do Brasil (pt-BR)** e integrado aos compêndios traduzidos do sistema [`cyberpunk-red-core` v1.0.4](https://github.com/thiagosiebert/fvtt-cyberpunk-red-v14).

Adaptado e mantido para **Foundry VTT v14** por **Thiago Siebert**, baseado no projeto original de código aberto [`sudo-sein/cyberpunk-red-wizards`](https://github.com/sudo-sein/cyberpunk-red-wizards) (Licença MIT).

---

## O que este módulo faz

O módulo adiciona **5 ferramentas integradas** diretamente na barra lateral do Foundry VTT:

1. **Criador de Personagens Passo a Passo (8 etapas)** — guia jogadores e Mestres por toda a criação oficial de ficha do livro básico de Cyberpunk RED:
   - **Etapa 1 — Início:** Codinome (com gerador aleatório), escolha do método (**Rato de Rua**, **Edgerunner** ou **Pacote Completo**), escolha do **Papel** (os 10 Papéis oficiais) e opção de orçamento de atributos para o Mestre.
   - **Etapa 2 — Trajetória de Vida:** Rolagem individual ou completa (`1d10`) de Origem Cultural (+ idioma grátis nível 4), Personalidade, Estilo de Roupas, Cabelo, Afetações, Valores, Família, Infância, Crise Familiar e Objetivos de Vida.
   - **Etapa 3 — Relacionamentos:** Rolagem e edição de **Amigos**, **Casos Amorosos Trágicos** e **Inimigos** (quem é, motivo, recursos e vingança), gravados automaticamente na aba de Trajetória de Vida da ficha.
   - **Etapa 4 — Atributos:** Templates prontos (*Rato de Rua*), rolagem por coluna (*Edgerunner*) ou distribuição de 62 pontos com limite 2–8 (*Pacote Completo*).
   - **Etapa 5 — Estatísticas Derivadas:** Cálculo automático em tempo real de PV, Ferimento Grave, Salvaguarda de Morte, Humanidade, Caminhar e Correr.
   - **Etapa 6 — Perícias:** Perícias pré-atribuídas (*Rato de Rua*) ou compra com 86 pontos (*Edgerunner* / *Pacote Completo*), respeitando automaticamente as 13 perícias básicas obrigatórias (nível mínimo 2), custo dobrado (`×2`) para perícias difíceis, nomes em português e busca bilíngue (PT/EN).
   - **Etapa 7 — Equipamentos e Cibernéticos:** Kit inicial completo do Papel com escolhas de alternativas (já resolvidos automaticamente para os itens em português dos compêndios) ou escolha de orçamento inicial (*2.550 eb* / *3.350 eb*) no modo *Pacote Completo*.
   - **Etapa 8 — Resumo e Criação:** Checklist de validação completa e criação automática da ficha pronta para jogar — inclusive **criação iniciada pelos próprios jogadores** (atribuindo propriedade e vinculando o personagem ao usuário automaticamente via `socketlib` com o Mestre online).

2. **Assistente de Evolução com Pontos de Melhoria (PM)** — carrinho interativo de evolução para gastar PM entre sessões:
   - Calcula automaticamente a escada de custo de PM para perícias comuns, perícias difíceis (`×2`) e níveis de Papel.
   - Permite **comprar novos Papéis** (multiclasse) diretamente do compêndio de Papéis por 60 PM.
   - Registra cada melhoria no livro-razão (Ledger) de PM da ficha e avisa se outro usuário estiver editando o mesmo personagem ao mesmo tempo.

3. **Gerador e Editor de NPCs (Mestre)** — biblioteca de modelos prontos (*Capanga Amador*, *Competente*, *Elite*, *Minichefe* e *Chefe Pesadelo*) com editor visual em 4 abas, categorias personalizáveis e importação/exportação em JSON.

4. **Importador de Statblocks (Mestre)** — cole o texto de um statblock em **Português (Devir)** ou **Inglês**, analise automaticamente atributos, PV, blindagem, armas, perícias e cibernéticos, salve como modelo ou crie o NPC com um clique.

5. **Loja de Night City (Jogadores e Mestre)** — catálogo pesquisável de todos os itens dos compêndios com filtro por categoria, busca em tempo real, controle de preço/desconto pelo Mestre (sincronizado ao vivo com os jogadores), filtro de faixa de preço, ocultação de itens específicos e débito automático dos Eurodólares na ficha.

---

## Requisitos

- **Foundry VTT:** v14 (compatível com v12–v14)
- **Sistema:** `cyberpunk-red-core` (`v1.0.4` recomendada, em pt-BR)
- **Módulo obrigatório:** [`socketlib`](https://foundryvtt.com/packages/socketlib) (necessário para criação de fichas por jogadores, presença na tela de Evolução e sincronização ao vivo da Loja)

---

## Instalação no Foundry VTT v14

1. Instale e ative primeiro o módulo **`socketlib`** pela busca oficial de módulos do Foundry VTT.
2. Na tela inicial do Foundry VTT, vá em **Módulos Complementares** → **Instalar Módulo**.
3. No campo **URL do Manifesto**, cole:
   ```text
   https://github.com/thiagosiebert/fvtt-cpr-wizards-v14/releases/latest/download/module.json
   ```
4. Clique em **Instalar**.
5. Abra o seu Mundo de Cyberpunk RED, vá em **Configurações do Jogo** → **Gerenciar Módulos**, marque **socketlib** e **Assistente Cyberpunk RED — Criador de Personagens & Loja (v14 / pt-BR)** e clique em **Salvar Configurações**.

---

## Guia de Uso Passo a Passo

### 1. Criar um Personagem de Jogador
1. Abra a aba **Atores** (ícone de pessoas na barra lateral direita).
2. Clique no botão **Criador de Personagens** no topo da aba.
   - *Mestres* veem o botão sempre.
   - *Jogadores* veem o botão automaticamente quando ainda não possuem um personagem atribuído (basta o Mestre estar online no mundo).
3. Siga as **8 etapas**:
   - **Início:** informe o codinome (ou clique no dado para sortear), escolha o método (*Rato de Rua* é o mais rápido para começar em minutos; *Edgerunner* permite distribuir perícias; *Pacote Completo* libera personalização total) e selecione o **Papel**.
   - **Trajetória de Vida:** clique em **Rolar Tudo** ou escolha cada item manualmente.
   - **Relacionamentos:** clique em **Rolar Tudo** para gerar amigos, casos amorosos e inimigos, ou ajuste as quantidades manualmente.
   - **Atributos:** role ou distribua os pontos (os valores mínimos e máximos são validados em tempo real).
   - **Derivados:** confira PV, Ferimento Grave, Salvaguarda de Morte, Humanidade e deslocamento.
   - **Perícias:** ajuste os níveis com `+` e `−` e use a barra de busca para filtrar em português ou inglês.
   - **Equipamentos:** revise o equipamento inicial do Papel e escolha as opções nos seletores (ou escolha o orçamento inicial no modo *Pacote Completo*).
   - **Resumo:** confirme o checklist e clique em **Criar Personagem**. A ficha completa é gerada e aberta automaticamente!

### 2. Gastar Pontos de Melhoria (PM)
1. Na aba **Atores**, clique no botão **Evolução (PM)** no rodapé da barra lateral.
2. O Mestre escolhe qual personagem evoluir; jogadores abrem diretamente a própria ficha.
3. Use `+` e `−` para montar um carrinho de melhorias em Perícias e Papéis (ou clique em **Comprar novo Papel**).
4. Confira o saldo de PM restante na barra inferior e clique em **Aplicar**.

### 3. Usar a Loja de Night City
1. Abra a aba **Itens** na barra lateral direita e clique em **Loja**.
2. Selecione o comprador no topo (jogadores veem seu próprio personagem automaticamente).
3. Navegue pelas abas (*Armas*, *Blindagem*, *Munição*, *Cibernéticos*, *Equipamentos*, *Roupas*, *Programas*, *Melhorias*, *Veículos*) e clique em **Comprar** para debitar os Eurodólares e adicionar o item à ficha.
4. O Mestre pode clicar na aba **Configurações** da Loja para ajustar o multiplicador de preço (ex.: 50%, 100%, 150%, Grátis), limitar faixa de preço, ocultar itens específicos ou excluir compêndios inteiros.

### 4. Gerar NPCs ou Importar Statblocks (Mestre)
1. Na aba **Atores**, clique em **Modelos de NPC**.
2. Escolha um modelo pronto (ou crie/duplique/edite o seu próprio) e clique em **Criar NPC** como *Capanga (Mook)* ou *Personagem*.
3. Para importar diretamente de um livro ou PDF, clique em **Importar Statblock**, selecione **Português (Brasil)** ou **English**, cole o bloco de estatísticas, clique em **Analisar** e depois em **Criar NPC** ou **Salvar como Modelo**.

---

## Estrutura do Projeto

```text
fvtt-cpr-wizards-v14/
├── module.json                     # Manifesto Foundry VTT v14 (pt-BR / EN / PL)
├── README.md                       # Documentação e guia passo a passo
├── CHANGELOG.md                    # Histórico de versões
├── LICENSE                         # Licença MIT
├── languages/
│   ├── pt-BR.json                  # Tradução completa em Português do Brasil
│   ├── en.json                     # Inglês
│   └── pl.json                     # Polonês
├── data/
│   ├── pt-br-compendium-map.json   # Mapa bilíngue (622 itens EN ↔ pt-BR)
│   ├── all-skills.json             # Catálogo completo de perícias
│   ├── editor-options.json         # Opções do editor de NPCs
│   ├── handles.txt                 # Gerador de codinomes
│   ├── import-maps/                # Mapas do importador de statblocks (pt-BR, en, pl)
│   ├── lifepath/                   # Tabelas da Trajetória de Vida
│   ├── npc-templates/              # Templates prontos de NPCs
│   ├── relationships/              # Tabelas de Relacionamentos
│   └── roles/                      # Definições dos 10 Papéis oficiais
├── scripts/
│   ├── main.js                     # Inicialização, configurações e botões da sidebar
│   ├── app/                        # Janelas ApplicationV2 (Criador, PM, Loja, NPCs, Importador)
│   ├── creator/                    # Socket de criação de fichas por jogadores
│   ├── data/                       # Carregadores de dados e categorias
│   ├── import/                     # Parser e resolvedor de statblocks
│   ├── improvement/                # Lógica de cálculo de PM e carrinho
│   ├── npc/                        # Fábrica de criação de NPCs/Mooks
│   ├── steps/                      # As 8 etapas do Criador de Personagens
│   ├── store/                      # Compras, loot e sincronização da Loja
│   └── utils/                      # Compêndios bilíngues, i18n de perícias e validações
├── styles/
│   └── main.css                    # Estilização temática Cyberpunk RED
└── templates/                      # Templates Handlebars (.hbs)
```

---

## Créditos e Licença

- **Adaptação Foundry VTT v14, integração bilíngue de compêndios e localização pt-BR:** [Thiago Siebert](https://github.com/thiagosiebert)
- **Autor original (`cyberpunk-red-wizards` v12):** [sudo-sein](https://github.com/sudo-sein/cyberpunk-red-wizards)
- **Licença:** [MIT](LICENSE)
