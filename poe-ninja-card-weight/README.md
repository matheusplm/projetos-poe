[⬅️ Voltar para Projetos POE](../README.md)

# 🃏 Poe Ninja Card Weight

[🚀 Instalação](#-instalação) · [🗂️ Arquivos](#️-arquivos) · [🔄 Liga nova](#-atualizando-para-uma-liga-nova) · [📚 Fonte](#-fonte-dos-pesos) · [📝 Versões](#-versões) · [⬇️ Baixar](https://github.com/matheusplm/projetos-poe/releases?q=poe-ninja-card-weight)

Extensão para Chrome que adiciona a coluna **Weight (3.30)** na tabela de divination cards do [poe.ninja](https://poe.ninja/economy).

Quanto **maior** o peso, **mais comum** é a carta. Com o preço e o peso na mesma linha, fica fácil ver quais cartas valem a pena farmar.

| Name | Chaos Value | ... | **Weight (3.30)** |
| --- | --- | --- | --- |
| Rain of Chaos | ... | ... | **121,400** |
| The Apothecary | ... | ... | **8** |
| More is Never Enough | ... | ... | **0** |

- **Número dourado**: peso estimado da carta na liga atual.
- **0**: a carta não cai normalmente nesta liga (foi desativada ou só vem de fonte específica).
- **—**: ainda não há estimativa para a carta.

## 🚀 Instalação

1. Baixe o `poe-ninja-card-weight-vX.Y.Z.zip` da [última release](https://github.com/matheusplm/projetos-poe/releases?q=poe-ninja-card-weight) e extraia.
2. Abra `chrome://extensions`.
3. Ligue o **Modo do desenvolvedor** (canto superior direito).
4. Clique em **Carregar sem compactação** e escolha a pasta `poe-ninja-card-weight` extraída.
5. Abra a página de divination cards do poe.ninja. A coluna aparece no fim da tabela.

Funciona também em navegadores baseados em Chromium (Edge, Brave, Opera).

## 🗂️ Arquivos

| Arquivo | Função |
| --- | --- |
| `manifest.json` | Configuração da extensão (Manifest V3), roda só em `https://poe.ninja/*` |
| `content.js` | Encontra a tabela, cria a coluna e preenche o peso pelo nome da carta |
| `weights.json` | Mapa `nome da carta → peso`, ordenado do mais comum para o mais raro |

## 🔄 Atualizando para uma liga nova

1. Pegue os pesos novos (fonte abaixo) e gere um `weights.json` no mesmo formato:
   ```json
   {
     "Rain of Chaos": 121400,
     "The Lover": 64010
   }
   ```
2. Troque o rótulo `Weight (3.30)` em `content.js` e a descrição em `manifest.json`.
3. Suba a `version` do `manifest.json`.
4. Em `chrome://extensions`, clique em recarregar na extensão.

## 📚 Fonte dos pesos

Os pesos são **estimativas da comunidade**, não dados oficiais:

- [@navali/poe1-divination-cards](https://www.npmjs.com/package/@navali/poe1-divination-cards), arquivo `data/cards-Covens.json`
- que usa as estimativas do [Wraeclast Cards](https://wraeclast.cards), com contribuições históricas do **Prohibited Library** e de @Nerdyjoe

No começo da liga os números ainda mudam bastante conforme a comunidade coleta mais dados.

## 📝 Versões

| Versão | Liga | Mudanças |
| --- | --- | --- |
| 1.2.0 | 3.30 Covens of Umbra | Pesos atualizados, cartas desativadas com peso 0 |
| 1.1.0 | 3.28 | Primeira versão publicada |
