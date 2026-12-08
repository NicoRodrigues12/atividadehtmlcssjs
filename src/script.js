// ARRAY PRINCIPAL: guarda todas as oficinas cadastradas.
// Cada oficina é um objeto com suas próprias informações.
let oficinas = [
  {
    id: 1,
    nome: "Introdução à impressão 3D",
    categoria: "Tecnologia",
    vagas: 12,
    data: "2026-12-08",
    turno: "Manhã",
    cargaHoraria: 4,
    descricao: "Prepare um modelo simples para impressão.",
  },
  {
    id: 2,
    nome: "Prototipagem de interfaces",
    categoria: "Design",
    vagas: 18,
    data: "2026-12-10",
    turno: "Noite",
    cargaHoraria: 3,
    descricao: "Esboce as telas de um aplicativo.",
  },
];

// Variável responsável por gerar os próximos IDs.
// Começa em 3 porque já existem duas oficinas com IDs 1 e 2.
let id = 3;

// Guarda o ID da oficina que está sendo editada.
// Quando está como null, significa que não estamos editando nenhuma.
let idedit = null;


// FUNÇÃO DE CADASTRO:
// Também é responsável por salvar as alterações de uma oficina editada.
function cadastrarOficina() {

  // Pega os valores digitados nos campos do HTML.
  // O .value captura aquilo que o usuário escreveu ou selecionou.
  var nome = document.getElementById("nome").value;
  var categoria = document.getElementById("categoria").value;
  var data = document.getElementById("data").value;
  var descricao = document.getElementById("descricao").value;
  var turno = document.getElementById("turno").value;

  // Number transforma os valores recebidos em números.
  // Isso é necessário porque o .value normalmente retorna texto.
  var vagas = Number(document.getElementById("vagas").value);
  var cargaHoraria = Number(document.getElementById("carga-horaria").value);


  // VALIDAÇÃO 1:
  // Verifica se os campos obrigatórios foram preenchidos.
  // O ! significa "não" ou "valor vazio" nesse contexto.
  // Se algum campo estiver vazio, mostra um alerta e interrompe a função.
  if (!nome || !turno || !categoria || !data || !vagas || !cargaHoraria) {
    alert("OOO CABEÇÃO PREENCHE ALGUMA COISA AÍ!!!");
    return;
  }

  // VALIDAÇÃO 2:
  // Verifica se vagas e carga horária são maiores que zero.
  // Não permite valores negativos nem zero.
  if (vagas <= 0 || cargaHoraria <= 0) {
    alert("Preenche com numeros maiores q zero ai seu chinelão!");
    return;
  }

  // VALIDAÇÃO 3:
  // O operador % calcula o resto de uma divisão.
  // Se o resto da divisão por 1 for diferente de zero,
  // significa que o número possui casas decimais.
  // Assim, garantimos que sejam digitados apenas números inteiros.
  if (vagas % 1 !== 0 || cargaHoraria % 1 !== 0) {
    alert("Digita apenas numero inteiro teu cuiudo");
    return;
  }


  // VERIFICA SE ESTAMOS CADASTRANDO OU EDITANDO:
  // Se idedit for null, significa que é um novo cadastro.
  if (idedit === null) {

    // Cria um novo objeto com os dados preenchidos no formulário.
    // id++ utiliza o ID atual e depois aumenta seu valor em 1.
    var novaOficina = {
      id: id++,
      nome: nome,
      cargaHoraria: cargaHoraria,
      categoria: categoria,
      data: data,
      descricao: descricao,
      turno: turno,
      vagas: vagas,
    };

    // push adiciona o novo objeto ao final do array oficinas.
    oficinas.push(novaOficina);

  } else {

    // Se não for um novo cadastro, estamos editando uma oficina.
    // findIndex procura a posição da oficina que possui o ID selecionado.
    var i = oficinas.findIndex(item => item.id === idedit);

    // Atualiza as informações da oficina encontrada.
    // O ID não é alterado, apenas os outros dados.
    oficinas[i].nome = nome;
    oficinas[i].categoria = categoria;
    oficinas[i].data = data;
    oficinas[i].descricao = descricao;
    oficinas[i].turno = turno;
    oficinas[i].vagas = vagas;
    oficinas[i].cargaHoraria = cargaHoraria;
  }

  // Depois de cadastrar ou editar, volta o botão ao texto original.
  document.getElementById("botao-cadastrar").innerText = "Cadastrar oficina";

  // Esconde o botão de cancelar, pois não estamos mais editando.
  document.getElementById("botao-cancelar").hidden = true;

  // Limpa o ID de edição.
  // Assim, o próximo envio será tratado como um novo cadastro.
  idedit = null;

  // Atualiza a lista de oficinas para mostrar as mudanças.
  mostrarOficina();

  // LIMPA OS CAMPOS DO FORMULÁRIO:
  // Depois de cadastrar ou salvar uma edição, deixa os campos vazios.
  document.getElementById("nome").value = "";
  document.getElementById("categoria").value = "";
  document.getElementById("data").value = "";
  document.getElementById("descricao").value = "";
  document.getElementById("turno").value = "";
  document.getElementById("vagas").value = "";
  document.getElementById("carga-horaria").value = "";
}


// FUNÇÃO DE CANCELAR EDIÇÃO:
// Cancela o processo sem modificar os dados que já estão no array.
function cancelarEdicao() {

  // Limpa o ID de edição.
  // Isso faz o sistema voltar ao modo de cadastro.
  idedit = null;

  // Limpa todos os campos do formulário.
  document.getElementById("nome").value = "";
  document.getElementById("categoria").value = "";
  document.getElementById("data").value = "";
  document.getElementById("descricao").value = "";
  document.getElementById("turno").value = "";
  document.getElementById("vagas").value = "";
  document.getElementById("carga-horaria").value = "";

  // Volta o texto do botão para o modo de cadastro.
  document.getElementById("botao-cadastrar").innerText = "Cadastrar oficina";

  // Esconde o botão de cancelar.
  document.getElementById("botao-cancelar").hidden = true;
}


// FUNÇÃO DE ATUALIZAR:
// É chamada quando o usuário clica no botão Editar de uma oficina.
function atualizar(id) {

  // Procura a posição da oficina no array usando seu ID.
  var i = oficinas.findIndex(item => item.id === id);

  // Guarda o ID da oficina selecionada.
  // Isso informa ao sistema qual oficina será alterada ao salvar.
  idedit = id;

  // Preenche os campos do formulário com os dados da oficina escolhida.
  document.getElementById("nome").value = oficinas[i].nome;
  document.getElementById("descricao").value = oficinas[i].descricao;
  document.getElementById("categoria").value = oficinas[i].categoria;
  document.getElementById("data").value = oficinas[i].data;
  document.getElementById("turno").value = oficinas[i].turno;
  document.getElementById("vagas").value = oficinas[i].vagas;
  document.getElementById("carga-horaria").value = oficinas[i].cargaHoraria;

  // Altera o texto do botão para indicar que estamos editando.
  document.getElementById("botao-cadastrar").innerText = "Salvar";

  // Mostra o botão de cancelar edição.
  document.getElementById("botao-cancelar").hidden = false;
}


// FUNÇÃO DE MOSTRAR OFICINAS:
// Responsável por exibir os objetos do array como cards no HTML.
function mostrarOficina() {

  // Pega a lista HTML onde os cards serão colocados.
  const listaOficinasHtml = document.getElementById("lista-oficinas");

  // Limpa o conteúdo atual da lista.
  // Isso evita que os cards antigos sejam repetidos a cada atualização.
  listaOficinasHtml.innerHTML = "";

  // Percorre todas as oficinas do array.
  // [...oficinas] cria uma cópia do array.
  // reverse() inverte a ordem, mostrando as mais recentes primeiro.
  for (var oficina of [...oficinas].reverse()) {

    // Formata a data.
    // split("-") separa ano, mês e dia.
    // reverse() inverte a ordem dos pedaços.
    // join("/") junta tudo usando barras.
    // Exemplo: 2026-12-08 vira 08/12/2026.
    const dataFormatada = oficina.data.split("-").reverse().join("/");

    // innerHTML adiciona o HTML de cada oficina dentro da lista.
    // ${} permite inserir os valores do objeto diretamente no HTML.
    listaOficinasHtml.innerHTML += `
      <li class="card">
        <span class="categoria">${oficina.categoria}</span>
        <h3 class="nome">${oficina.nome}</h3>
        <p class="detalhes">${dataFormatada}</p>
        <p class="vagas">${oficina.vagas}</p>
        <p class="descricao">${oficina.descricao}</p>
        <h3 class="carga">${oficina.cargaHoraria}</h3>

        <!-- Botão que chama a função de exclusão, enviando o nome da oficina. -->
        <button type="button" onclick="deletar('${oficina.nome}')">Excluir</button>

        <!-- Botão que chama a função de edição, enviando o ID da oficina. -->
        <button onclick="atualizar(${oficina.id})">Editar</button>
      </li>
    `;
  }
}


// FUNÇÃO DELETAR:
// Remove uma oficina do array depois da confirmação do usuário.
function deletar(nome) {

  // Exibe uma caixa de confirmação com o nome da oficina.
  var querDeletar = confirm("DESEJA MESMO APAGAR A OFICINA " + nome);

  // Se o usuário clicar em Cancelar, interrompe a função.
  if (querDeletar === false) {
    return;
  }

  // filter cria um novo array contendo apenas as oficinas
  // cujo nome é diferente daquele que queremos excluir.
  oficinas = oficinas.filter((item) => item.nome !== nome);

  // Atualiza a lista para remover o card excluído da tela.
  mostrarOficina();
}


// CONEXÃO DOS BOTÕES COM AS FUNÇÕES:

// Quando clicar no botão de cancelar, executa cancelarEdicao.
document.getElementById("botao-cancelar").onclick = cancelarEdicao;

// Quando clicar no botão de cadastro, executa cadastrarOficina.
document.getElementById("botao-cadastrar").onclick = cadastrarOficina;


// EXECUÇÃO INICIAL:
// Chama a função assim que o JavaScript é carregado,
// fazendo as oficinas iniciais aparecerem na tela.
mostrarOficina();
