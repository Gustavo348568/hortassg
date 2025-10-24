// Obtendo os elementos HTML que vamos usar
// Objeto com as plantas e suas características
const plants = {
  rosa: {
    nome: "Rosa",
    caracteristicas: `
      <p><strong>Nome Científico:</strong> Rosa spp.</p>
      <p><strong>Descrição:</strong> Planta arbustiva com flores muito apreciadas por sua beleza e aroma. Possui espinhos no caule.</p>
      <p><strong>Habitat:</strong> Cultivada em jardins e estufas ao redor do mundo.</p>
      <p><strong>Cuidados:</strong> Precisa de boa luminosidade, rega moderada e solo bem drenado.</p>
    `
  },
  cacto: {
    nome: "Cacto",
    caracteristicas: `
      <p><strong>Nome Científico:</strong> Cactaceae</p>
      <p><strong>Descrição:</strong> Plantas suculentas que armazenam água em seus tecidos. Geralmente possuem espinhos e pouca necessidade de água.</p>const formConfig = document.getElementById('form-config');
const formCadastro = document.getElementById('form-cadastro');
const cardConfig = document.querySelector('.card-config');
const cardCadastro = document.querySelector('.card-cadastro');

// Variável para guardar a conexão com o Supabase
let supabase;

// 1. O que acontece quando o botão "Conectar" for clicado?
formConfig.addEventListener('submit', (event) => {
    event.preventDefault(); // Impede que a página seja recarregada

    // Pegamos a URL e a Chave que a gente digitou
    const urlSupabase = document.getElementById('urlSupabase').value;
    const apiKey = document.getElementById('apiKey').value;

    // Criamos a nossa conexão com o Supabase usando o que digitamos
    supabase = window.supabase.createClient(urlSupabase, apiKey);

    // Verificamos se a conexão foi criada com sucesso
    if (supabase) {
        alert('Conectado com sucesso ao Supabase!');
        // Escondemos o cartão de configuração
        cardConfig.classList.add('hidden');
        // E mostramos o cartão de cadastro!
        cardCadastro.classList.remove('hidden');
    } else {
        alert('Ops! Algo deu errado na conexão. Verifique os dados.');
    }
});

// 2. O que acontece quando o botão "Cadastrar Produto" for clicado?
formCadastro.addEventListener('submit', async (event) => {
    event.preventDefault(); // Impede que a página seja recarregada

    // Pegamos os dados que a gente digitou do produto
    const nome = document.getElementById('nomeProduto').value;
    const descricao = document.getElementById('descricaoProduto').value;
    const valor = parseFloat(document.getElementById('valorProduto').value);

    // Verificamos se a conexão existe antes de tentar cadastrar
    if (!supabase) {
        alert('Primeiro, conecte ao Supabase!');
      <p><strong>Habitat:</strong> Regiões áridas e semiáridas.</p>
      <p><strong>Cuidados:</strong> Requer pouca rega e muita luz solar direta.</p>
    `
  },
  girassol: {
    nome: "Girassol",
    caracteristicas: `
      <p><strong>Nome Científico:</strong> Helianthus annuus</p>
      <p><strong>Descrição:</strong> Planta anual com grande flor amarela que acompanha o movimento do sol.</p>
      <p><strong>Habitat:</strong> Cultivado em áreas agrícolas e jardins.</p>
      <p><strong>Cuidados:</strong> Prefere solo fértil e bem drenado, além de muita luz solar.</p>
    `
  },
  samambaia: {
    nome: "Samambaia",
    caracteristicas: `
      <p><strong>Nome Científico:</strong> Diversas espécies, ex: Nephrolepis exaltata</p>
      <p><strong>Descrição:</strong> Planta herbácea com folhas grandes e divididas, apreciada como planta ornamental.</p>
      <p><strong>Habitat:</strong> Florestas tropicais e ambientes úmidos.</p>
      <p><strong>Cuidados:</strong> Prefere sombra parcial, umidade alta e rega frequente.</p>
    `
  }
};

// Seleciona as áreas do menu e conteúdo na página
const nav = document.querySelector('nav');
const main = document.querySelector('main');

// Cria os botões do menu dinamicamente, com base no objeto plants
function criarMenu() {
  const heading = document.createElement('h2');
  heading.textContent = 'Plantas';
  nav.appendChild(heading);

  Object.keys(plants).forEach((key, index) => {
    const btn = document.createElement('button');
    btn.textContent = plants[key].nome;
    btn.setAttribute('data-plant', key);
    if (index === 0) btn.classList.add('active'); // primeiro botão ativo por padrão
    nav.appendChild(btn);
  });
}

// Exibe as informações da planta selecionada no conteúdo principal
function mostrarPlanta(chave) {
  const planta = plants[chave];
  main.innerHTML = `
    <h1>${planta.nome}</h1>
    <div class="characteristic">${planta.caracteristicas}</div>
  `;
}

// Inicializa o menu e mostra a primeira planta
criarMenu();
mostrarPlanta(Object.keys(plants)[0]);

// Adiciona evento para troca de planta ao clicar nos botões
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    // Remove a classe active de todos os botões
    nav.querySelectorAll('button').forEach(btn => btn.classList.remove('active'));

    // Adiciona a classe active no botão clicado
    e.target.classList.add('active');

    // Atualiza o conteúdo com a planta selecionada
    const plantaSelecionada = e.target.getAttribute('data-plant');
    mostrarPlanta(plantaSelecionada);
  }
});
