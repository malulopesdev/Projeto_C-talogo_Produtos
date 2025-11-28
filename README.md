# Catálogo Fashion

## Descrição do Projeto

Catálogo virtual de moda feminina com carregamento dinâmico de produtos a partir de um arquivo JSON local. O sistema permite buscar, filtrar por categoria, ordenar por diferentes critérios e visualizar detalhes completos dos produtos em um modal responsivo.

## Tecnologias Utilizadas

- HTML5
- CSS3
- Design responsivo (mobile-first)
- JavaScript vanilla + jQuery
- AJAX para carregamento assíncrono do arquivo `produtos.json`
- Live Server (extensão VS Code) para testes locais

## Funcionalidades Implementadas

| Funcionalidade                        | Status    | Detalhes |
|---------------------------------------|-----------|---------|
| Carregamento de produtos via AJAX/JSON| Concluído | Dados carregados de `data/produtos.json` |
| Exibição em cards responsivos         | Concluído | Layout em grid com 1 a 4 colunas conforme tela |
| Busca por nome do produto             | Concluído | Barra de pesquisa com filtro em tempo real |
| Filtro por categoria (Todas/Roupas/Calçados/Acessórios) | Concluído | Botões com destaque visual do ativo |
| Ordenação por preço, nome ou categoria| Concluído | Dropdown funcional |
| Modal com detalhes completos          | Concluído | Imagem grande, preço, descrição, estoque |
| Feedback de quantidade de produtos    | Concluído | "Catálogo carregado: X produtos" |
| Botão "Limpar filtros"                | Concluído | Reseta todos os filtros e ordenação |
| Design moderno e totalmente responsivo| Concluído | Testado em desktop, tablet e mobile |

## Como Executar o Projeto

1. Clone ou faça download deste repositório
2. Abra a pasta no Visual Studio Code
3. Instale a extensão **Live Server** (se ainda não tiver)
4. Clique com o botão direito no arquivo `index.html`
5. Selecione **"Open with Live Server"**
6. O projeto abrirá automaticamente em `http://127.0.0.1:5500`

## Autora

Este projeto foi desenvolvido por **Dafny Karolyne, Gabriela Guedes, Raissa Licar, Maria Luiza Lopes, Maria Maezia**, estudantes de Análise e Desenvolvimento de Sistemas na UNINASSAU.

## Licença

Este projeto é de uso educacional e livre para fins de aprendizado.