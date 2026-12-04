# Changelog

Todas as alterações relevantes do módulo **Assistente Cyberpunk RED — Criador de Personagens & Loja (v14 / pt-BR)** serão documentadas neste arquivo.

O formato segue a convenção [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o versionamento segue [SemVer](https://semver.org/lang/pt-BR/).

---

## [1.0.2] - 2026-12-04

### Corrigido
- **ID exclusivo do módulo alterado para `cpr-wizards-v14`:** elimina o conflito com o pacote oficial `cyberpunk-red-wizards` (`v1.3.1`, em inglês/v12) no catálogo do Foundry VTT, garantindo que o botão **Atualizar** no Foundry baixe sempre as Releases oficiais de `thiagosiebert/fvtt-cpr-wizards-v14` em pt-BR para v14.

---

## [1.0.1] - 2026-12-04

### Melhorado
- **Redesign Visual Completo — Tema Tático HUD / Cyberdeck (`styles/cyberpunk-theme.css`):** todas as janelas do módulo (*Criador de Personagens*, *Evolução de PM*, *Loja de Night City*, *Gerador/Editor de NPCs*, *Importador de Statblocks* e configurações) agora seguem a mesma identidade visual imersiva do **Combat HUD** e do **Netrunner HUD**, com fundo escuro em grade tática, cabeçalhos luminosos crimson/ciano, cartões e botões com cantos chanfrados, alto contraste em todas as descrições e leituras numéricas em ciano neon.
- **Botão da barra lateral corrigido:** texto encurtado para **Criar Ficha** (alinhado com *Criar Ator* e *Criar Pasta*) e estilização com `white-space: nowrap` e ellipsis para nunca quebrar nem estourar a borda do botão.
- **Barra de etapas em linha única:** janela padrão do Criador ampliada para `780×660` e rótulo da etapa encurtado para **Trajetória** (mantendo *Trajetória de Vida* como título interno).
- **Abreviações de atributos alinhadas à Ficha e ao Combat HUD:** `INT`, `REF`, `DES`, `TEC`, `MOR`, `VON`, `MOV`, `CORPO`, `SORTE`, `EMP`.

---

## [1.0.0] - 2026-12-04

### Adicionado
- **Port completo para Foundry VTT v14** baseado no projeto MIT `sudo-sein/cyberpunk-red-wizards` (`v1.3.1`), mantido por **Thiago Siebert**.
- **Tradução completa para Português do Brasil (`languages/pt-BR.json`)** com terminologia oficial da edição Devir de Cyberpunk RED (558 chaves traduzidas cobrindo Criador de Personagens, Trajetória de Vida, Relacionamentos, Evolução de PM, Gerador/Editor de NPCs, Importador de Statblocks e Loja de Night City).
- **Mapeamento bilíngue de compêndios (`data/pt-br-compendium-map.json`)** com 622 correspondências exatas EN ↔ pt-BR extraídas do sistema `cyberpunk-red-core` v1.0.4 (`pt-BR`), garantindo que 100% das armas, blindagens, equipamentos, munições, cibernéticos e Papéis dos templates sejam encontrados automaticamente nos compêndios traduzidos.
- **Localização de Perícias e Equipamentos na interface do assistente** (`scripts/utils/skill-i18n.js` e `localizeCompendiumName()`), com busca bilíngue por nome em português ou inglês na tela de perícias.
- **Mapa de importação de Statblocks em Português (`data/import-maps/pt-BR.json`)**, permitindo colar statblocks diretamente do livro básico em português (Devir) ou em inglês.

### Alterado
- **Migração completa para Foundry VTT v14 (`ApplicationV2`):**
  - `StorePackConfig` (`scripts/app/store-pack-config.js` + `templates/store-pack-config.hbs`) migrado de `FormApplication` para `HandlebarsApplicationMixin(ApplicationV2)` com `tag: "form"`.
  - `NpcCategoryConfig` (`scripts/app/npc-category-config.js` + `templates/npc-category-config.hbs`) migrado de `FormApplication` para `HandlebarsApplicationMixin(ApplicationV2)` com `tag: "form"` e ações declarativas.
  - Substituídos os globais depreciados `loadTemplates` e `renderTemplate` por `foundry.applications.handlebars.loadTemplates` e `foundry.applications.handlebars.renderTemplate` (com fallback seguro).
  - Adicionada proteção contra duplicação de botões nas barras laterais (`renderActorDirectory` e `renderItemDirectory`).
  - Adicionada proteção contra ausência do módulo `socketlib` para evitar erros em mesas solo do Mestre.
  - Título da janela do Criador de Personagens localizado via `crw.creator.title`.
