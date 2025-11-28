// Armazena todos os produtos carregados do arquivo JSON
let todosProdutos = [];

// Atalhos jQuery para elementos usados com frequência (melhor performance)
const $lista = $('#lista-produtos');           // Container dos cards
const $contador = $('#contador-produtos');     // Contador de produtos exibidos
const $busca = $('#input-busca');              // Campo de busca
const $categorias = $('#filtro-categoria');    // Botões de categoria
const $ordenacao = $('#select-ordenacao');     // Select de ordenação
const $modal = $('#modal-detalhes');           // Modal inteiro
const $modalConteudo = $('#modal-conteudo');   // Conteúdo interno do modal

// ================================================================== //
// EXECUTA APENAS QUANDO O DOM (HTML) ESTIVER TOTALMENTE CARREGADO   //
// ================================================================== //
$(document).ready(function () {

    // 1. BOTÃO PRINCIPAL: CARREGA OS PRODUTOS DO JSON
    $('#btn-carregar').on('click', function () {
        $(this).text('Carregando...').prop('disabled', true); // Feedback visual
        carregarProdutos(); // Função assíncrona com AJAX
    });

    // 2. BUSCA EM TEMPO REAL (a cada tecla digitada)
    $busca.on('keyup', filtrar);

    // 3. FILTRO POR CATEGORIA
    $categorias.on('click', 'button', function () {
        $categorias.find('button').removeClass('ativo'); // Remove classe de todos
        $(this).addClass('ativo');                       // Ativa o clicado
        filtrar();                                       // Reaplica todos os filtros
    });

    // 4. ORDENAÇÃO (quando muda o select)
    $ordenacao.on('change', filtrar);

    // 5. LIMPAR TODOS OS FILTROS
    $('#limpar-filtros').on('click', function () {
        $busca.val('');                                      // Limpa busca
        $categorias.find('button').removeClass('ativo');    // Desativa todos
        $categorias.find('button[data-cat="Todas"]').addClass('ativo'); // Ativa "Todas"
        $ordenacao.val('');                                  // Reseta ordenação
        filtrar();                                           // Mostra tudo novamente
    });

    // 6. ABRIR MODAL AO CLICAR EM "VER DETALHES"
    $(document).on('click', '.btn-detalhes', function () {
        const id = parseInt($(this).data('id'));             // Pega o ID do produto
        const produto = todosProdutos.find(p => p.id === id); // Busca no array
        if (produto) abrirModal(produto);                    // Abre modal com os dados
    });

    // 7. FECHAR MODAL (clicando no X ou no fundo escuro)
    $(document).on('click', '#fechar-modal, .modal', function (e) {
        if (e.target === this || $(e.target).hasClass('close')) {
            $modal.fadeOut(300); // Animação suave de fechamento
        }
    });
});

// ================================================================== //
// FUNÇÃO: CARREGA PRODUTOS DO ARQUIVO produtos.json VIA AJAX       //
// ================================================================== //
function carregarProdutos() {
    $contador.html('<div class="loading-spinner"></div> Carregando catálogo...');

    $.ajax({
        url: 'data/produtos.json',
        method: 'GET',
        dataType: 'json',
        success: function (data) {
            todosProdutos = data.produtos;           // Armazena todos os produtos
            gerarBotoesCategoria();                  // Cria botões dinâmicos de categoria
            filtrar();                               // Exibe todos os produtos inicialmente

            // Remove botão de carregar e mostra área de filtros
            $('#btn-carregar').hide();
            $('.filtros-container').fadeIn(600);
            $contador.text(`Catálogo carregado: ${todosProdutos.length} produtos`);
        },
        error: function () {
            $contador.html('<p style="color:red;">Erro ao carregar produtos.json</p>');
            $('#btn-carregar').text('Tentar novamente').prop('disabled', false);
        }
    });
}

// ================================================================== //
// GERA BOTÕES DE CATEGORIA DINAMICAMENTE (incluindo "Todas")        //
// ================================================================== //
function gerarBotoesCategoria() {
    const categorias = ['Todas', ...new Set(todosProdutos.map(p => p.categoria))];
    $categorias.empty(); // Limpa antes de recriar

    categorias.forEach(cat => {
        const classeAtivo = cat === 'Todas' ? 'ativo' : '';
        $categorias.append(
            `<button class="btn-categoria ${classeAtivo}" data-cat="${cat}">${cat}</button>`
        );
    });
}

// ================================================================== //
// FUNÇÃO PRINCIPAL DE FILTRO + ORDENAÇÃO                            //
// ================================================================== //
function filtrar() {
    let listaFiltrada = [...todosProdutos]; // Cópia do array original

    // 1. FILTRO POR NOME (busca)
    const termoBusca = $busca.val().toLowerCase().trim();
    if (termoBusca) {
        listaFiltrada = listaFiltrada.filter(p =>
            p.nome.toLowerCase().includes(termoBusca)
        );
    }

    // 2. FILTRO POR CATEGORIA
    const categoriaAtiva = $categorias.find('button.ativo').data('cat');
    if (categoriaAtiva && categoriaAtiva !== 'Todas') {
        listaFiltrada = listaFiltrada.filter(p => p.categoria === categoriaAtiva);
    }

    // 3. ORDENAÇÃO
    const ordem = $ordenacao.val();
    if (ordem === 'preco_asc')  listaFiltrada.sort((a, b) => a.preco - b.preco);
    if (ordem === 'preco_desc') listaFiltrada.sort((a, b) => b.preco - a.preco);
    if (ordem === 'nome_asc')   listaFiltrada.sort((a, b) => a.nome.localeCompare(b.nome));
    if (ordem === 'nome_desc')  listaFiltrada.sort((a, b) => b.nome.localeCompare(a.nome));

    // Exibe o resultado final
    exibirProdutos(listaFiltrada);
}

// ================================================================== //
// EXIBE OS PRODUTOS NA TELA (cria os cards dinamicamente)           //
// ================================================================== //
function exibirProdutos(produtos) {
    $lista.empty(); // Limpa a lista atual

    if (produtos.length === 0) {
        $lista.html('<p class="vazio">Nenhum produto encontrado.</p>');
        $contador.text('0 produtos encontrados');
        return;
    }

    // Cria um card para cada produto
    $.each(produtos, function (i, p) {
        const card = `
            <article class="produto">
                <img src="${p.imagem}" alt="${p.nome}">
                <h3>${p.nome}</h3>
                <p class="cat">${p.categoria}</p>
                <p class="preco">R$ ${p.preco.toFixed(2).replace('.', ',')}</p>
                <button class="btn-detalhes" data-id="${p.id}">Ver Detalhes</button>
            </article>
        `;
        $lista.append(card);
    });

    // Animação suave de entrada dos cards
    $lista.find('.produto').hide().fadeIn(300);

    // Atualiza contador
    $contador.text(`Exibindo ${produtos.length} de ${todosProdutos.length} produtos`);
}

// ================================================================== //
// ABRE O MODAL COM DETALHES COMPLETOS DO PRODUTO                    //
// ================================================================== //
function abrirModal(produto) {
    $modalConteudo.html(`
        <span class="close" id="fechar-modal">&times;</span>
        <img src="${produto.imagem}" alt="${produto.nome}">
        <h2>${produto.nome}</h2>
        <p><strong>Categoria:</strong> ${produto.categoria}</p>
        <p class="preco-modal">R$ ${produto.preco.toFixed(2).replace('.', ',')}</p>
        <p><strong>Descrição:</strong> ${produto.descricao}</p>
        <p><strong>Estoque:</strong> ${produto.estoque} unidades</p>
    `);
    $modal.fadeIn(300); // Animação de abertura
}