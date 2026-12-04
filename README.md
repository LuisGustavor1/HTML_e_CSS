# Curiosidades de Tecnologia: a história do mascote do Android

Página de artigo sobre a história do mascote do Android, o **Bugdroid**. O projeto usa apenas **HTML, CSS e um pouco de JavaScript**, e é totalmente responsivo.

> Este projeto foi feito durante uma aula de HTML e CSS do curso em vídeo de **Gustavo Guanabara**, do canal [Curso em Vídeo](https://www.youtube.com/@cursoemvideo).

## Sobre o projeto

O artigo conta como surgiu o mascote do Android: da primeira versão criada por Dan Morrill (os "Dandroids") até o Bugdroid, desenhado pela ilustradora Irina Blok. A página também traz um vídeo e uma lista com os nomes de sobremesa das versões do Android.

O projeto serviu para praticar:

- Estrutura semântica do HTML (`header`, `menu`, `main`, `article`, `aside`, `footer`)
- Imagens responsivas com `<picture>` e `<source>`
- Variáveis CSS (custom properties) para a paleta de cores e as fontes
- Menu responsivo, que vira um botão "hambúrguer" em telas pequenas
- Media queries
- Fontes personalizadas com `@font-face` e Google Fonts
- Vídeo do YouTube que se adapta à largura da tela
- Uma lista em duas colunas e a tag `<abbr>` para explicar termos
- JavaScript simples para abrir e fechar o menu

## Funcionalidades

- **Menu de navegação:** em telas com mais de 600px, os links ficam em uma barra horizontal. Em telas menores, eles ficam escondidos e aparecem ao clicar no ícone de menu.
- **Imagens adaptáveis:** no celular, a página carrega versões menores das imagens.
- **Vídeo incorporado:** vídeo do YouTube dentro de um quadro que mantém a proporção.
- **Caixa "Quer aprender mais?":** lista das versões do Android com os nomes de sobremesa. Ao passar o mouse sobre cada nome, aparece a tradução.
- **Links externos:** os links que levam para outros sites recebem um ícone e abrem em uma nova aba.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- [Google Fonts](https://fonts.google.com/): fonte *Bebas Neue* e ícones *Material Symbols*

## Estrutura de pastas

```
.
├── index.html
├── estilo/
│   └── style.css
├── fontes/
│   └── idroid.otf
└── imagens/
    ├── favicon.ico
    ├── bugdroid.png
    ├── dan-droids.png
    ├── dan-droids-pq.png
    ├── irina-blok.jpg
    └── irina-blok-pq.jpg
```

## Como executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/LuisGustavor1/NOME-DO-REPOSITORIO.git
   ```
2. Abra a pasta do projeto.
3. Abra o arquivo `index.html` no navegador.

Não é preciso instalar nada. Como as fontes, os ícones e o vídeo vêm da internet, é necessária uma conexão para que tudo seja exibido.

## Créditos

- **Curso e conteúdo da aula:** [Gustavo Guanabara](https://gustavoguanabara.github.io/) e o canal [Curso em Vídeo](https://www.youtube.com/@cursoemvideo).
- **Código reproduzido e praticado por:** [LuisGustavor1](https://github.com/LuisGustavor1).

## Autor

Feito por **[LuisGustavor1](https://github.com/LuisGustavor1)**, durante o aprendizado de HTML e CSS.