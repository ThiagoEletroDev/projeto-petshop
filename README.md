# 🐾 PetShop Amigo Fiel - Sistema Web (Fase 2)

Sistema web desenvolvido para a disciplina de **Fundamentos de Sistemas Web** (Graduação PUCRS Online). Nesta segunda fase, o projeto evoluiu de uma estrutura estática em HTML puro para uma aplicação web estilizada, responsiva, dinâmica e acessível.

## 🌐 Links do Projeto
* **Site Publicado (GitHub Pages):** [Acesse o site aqui](https://thiagoeletrodev.github.io/projeto-petshop/)
* **Repositório (Código-Fonte):** [Acesse o código aqui](https://github.com/ThiagoEletroDev/projeto-petshop)

## 🔧 Ajustes Realizados em Relação à Fase 1
* **Organização de Arquivos:** Separação do código em pastas dedicadas (`css/style.css`, `js/script.js` e `img/`) e inclusão de comentários explicativos em todos os ficheiros.
* **Adequação de Categorias e Serviços:** Ajuste do catálogo para contemplar exatamente as 3 categorias exigidas (*Rações Não Perecíveis*, *Acessórios* e *Produtos de Higiene e Limpeza*) e atualização da seção de serviços para *Banho* e *Tosa* com opção de tele-busca.
* **Correção de Marcação:** Remoção de sintaxe Markdown residual no código HTML e aprimoramento da semântica das tags.

## ✨ Funcionalidades Implementadas (Fase 2)
* **Layout Responsivo e Carrossel (Bootstrap 5):** Barra de navegação adaptável, grelha de cartões para os produtos e carrossel interativo de destaques na página inicial.
* **Dinamismo com JavaScript:**
  * **Funções Temporais (`setInterval` e `setTimeout`):** Relógio em tempo real no cabeçalho indicando se a loja está aberta ou fechada, e temporizador para ocultar automaticamente o alerta de confirmação após o agendamento.
  * **Interatividade e Validação:** Bloqueio de datas passadas no calendário e exibição dinâmica do resumo do agendamento na tela sem recarregar a página.
* **Formulário de Cadastro e Agendamento:** Campos estruturados com `<fieldset>` e `<legend>` para identificação do cliente, dados do pet, escolha do serviço (Banho ou Tosa), modalidade (Tele-busca ou Entrega no Local) e seleção de data/hora via calendário.
* **Acessibilidade:** Inclusão de audiodescrição detalhada (`alt`) em todas as imagens e carrossel, atributo `lang="pt-BR"`, etiquetas `<label>` associadas aos campos e indicadores ARIA para leitores de tela.

## 🛠️ Tecnologias Utilizadas
* **HTML5** (Estruturação semântica e formulários)
* **CSS3 & Bootstrap 5** (Estilização, responsividade e carrossel)
* **JavaScript (ES6)** (Manipulação do DOM e funções temporais)
* **Git, GitHub & GitHub Pages** (Versionamento e hospedagem)

## 👤 Autor
* **Thiago Rasquin Maia**