# Projeto de Calculadora Simples para Estudo

Uma calculadora desenvolvida em JavaScript, com interface em HTML/CSS e executada como aplicação desktop através do Electron.

O projeto foi desenvolvido com o objetivo de praticar conceitos fundamentais de programação, como manipulação do DOM, eventos, arrays, strings e construção de algoritmos, implementando a lógica das operações matemáticas manualmente.

## Funcionalidades
- Operações de adição
- Operações de subtração
- Operações de multiplicação
- Operações de divisão
- Números decimais
- Botão para limpar o visor
- Botão para apagar caracteres
- Botão de resultado
- Interface gráfica com botões personalizados
- Resolução de expressões respeitando a precedência matemática
- Multiplicação e divisão são resolvidas antes de adição e subtração

## Tecnologias
- HTML5 — estrutura da interface
- CSS3 — estilização
- JavaScript — lógica da calculadora e manipulação do DOM
- Electron — execução como aplicação desktop
- Node.js / npm — gerenciamento do projeto
## Instalador

O projeto possui um arquivo instalador para Windows, permitindo utilizar a calculadora como uma aplicação desktop sem precisar instalar Node.js ou executar o projeto pelo terminal.

Após baixar o instalador, basta executá-lo e seguir as etapas apresentadas pelo instalador para concluir a instalação.

Depois de instalada, a calculadora pode ser aberta normalmente como qualquer outro aplicativo do Windows.

O arquivo instalador pode ser encontrado na seção Releases do repositório.

## Executando pelo código-fonte

Caso queira executar ou modificar o projeto diretamente pelo código-fonte, é necessário ter o Node.js instalado.

Clone o repositório:

```
git clone https://github.com/Guizin959/Calculadora-Simples.git
```
Entre na pasta:

```bash
cd Calculadora-Simples/
```

Instale as dependências:

```bash
npm install
```

Execute a aplicação:

```
npm start
```

O comando de execução depende do script definido no package.json.

## Estrutura do projeto

```text
Calculadora-Simples/
├── index.html
├── main.js
├── preload.js
├── script.js
├── styles.css
├── package.json
├── package-lock.json
├── assets/
└── .gitignore
```

A pasta node_modules/ não faz parte do versionamento do projeto, pois suas dependências podem ser instaladas novamente através do package.json.

## Próximos passos

Algumas funcionalidades que podem ser exploradas futuramente:

- Melhorar o tratamento de expressões inválidas
- Aprimorar o suporte a parênteses
- Adicionar histórico de operações
- Melhorar a interface
- Criar testes automatizados para a lógica matemática
- Melhorar o processo de distribuição da aplicação
## Objetivo do projeto

Mais do que criar uma calculadora funcional, este projeto serve como uma forma de entender como uma calculadora pode interpretar e processar uma expressão, construindo a lógica manualmente em JavaScript.

A principal proposta foi aprender fazendo: transformar conceitos como arrays, strings, eventos e algoritmos em uma aplicação funcional.

## 

### Projeto desenvolvido para estudo e prática de JavaScript e Electron.
