# Tela de Login Responsiva

Tela de login feita apenas com **HTML e CSS**, sem JavaScript e sem frameworks. O layout se adapta a três tamanhos de tela: celular, tablet e desktop.

## Sobre o projeto

O projeto é um cartão de login centralizado na página, com campos de e-mail e senha, botão de entrada e um link para recuperação de senha. Ele foi feito para praticar:

- Layout com **Flexbox**
- **Media queries** para design responsivo
- **Variáveis CSS** (custom properties) para cores e fontes
- Formulários HTML com validação nativa do navegador
- Acessibilidade básica em formulários
- Ícones com **Material Symbols** (Google Fonts)

## Como o layout se comporta

| Largura da tela | Comportamento |
|---|---|
| Até 699px | Cartão estreito (250px), com a imagem no topo e o formulário embaixo |
| 700px a 900px | Cartão com 90% da largura da tela, imagem à esquerda (30%) e formulário ao lado |
| 901px ou mais | Cartão de 950px, imagem à direita (50%) e formulário ao lado |

O fundo da página também muda de gradiente em cada faixa de largura a partir de 700px.

## Estrutura de pastas

```
.
├── index.html
├── esqueci.html
├── estilos/
│   ├── style.css
│   └── midia-query.css
└── Imagem/
    └── Imagem_Pequena.jpg
```

- `index.html`: página de login.
- `esqueci.html`: página de recuperação de senha, para onde o link "Esqueci a senha" aponta. **Ainda precisa ser criada.**
- `estilos/style.css`: estilos base, que valem para todas as telas (variáveis, cores, formulário, botões).
- `estilos/midia-query.css`: ajustes de layout para tablet e desktop.
- `Imagem/Imagem_Pequena.jpg`: imagem do cartão de login.

## Como executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/LuisGustavor1/HTML_e_CSS/Cadastro.git
   ```
2. Abra a pasta do projeto.
3. Abra o arquivo `index.html` no navegador.

Não é preciso instalar nada. Os ícones são carregados do Google Fonts, então é necessária uma conexão com a internet para que eles apareçam.

## Detalhes técnicos

### Paleta de cores e fontes

As cores e as fontes ficam em variáveis no `:root` do `style.css`, o que facilita mudar o tema do projeto em um só lugar:

| Variável | Uso |
|---|---|
| `--Fundo_Escuro` | Fundo da página e dos campos |
| `--Fundo_Claro` | Parte clara do gradiente do cartão |
| `--Cor_Texto` | Cor do texto |
| `--Destaque` | Cor de destaque (ainda não usada) |
| `--Interacoes` | Botões e elementos interativos |
| `--fonte-padrao` | Fonte do texto (sem serifa) |
| `--fonte-titulos` | Fonte dos títulos (serifada) |

### Formulário

- O campo de e-mail usa `type="email"` e é obrigatório.
- O campo de senha usa `type="password"` e é obrigatório.
- As `label` ficam escondidas visualmente, mas continuam disponíveis para leitores de tela.
- O atributo `autocomplete` permite que o navegador sugira e preencha as credenciais salvas.
- O `action` do formulário está vazio, então **a tela ainda não envia os dados para nenhum servidor**.

## Próximos passos

- [ ] Criar a página `esqueci.html`
- [ ] Conectar o formulário a um back-end para autenticação
- [ ] Usar a variável `--Destaque` (por exemplo, no foco dos campos)
- [ ] Criar a versão de cadastro da tela

## Autor

Feito por **Luiz Gustavo**.