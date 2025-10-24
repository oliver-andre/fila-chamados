const colAberto = document.getElementById('colunaAberto');
const colAndamento = document.getElementById('colunaAndamento');
const colFinalizado = document.getElementById('colunaFinalizado');

function carregarChamados() {
  // Limpa as colunas
  colAberto.innerHTML = '<h2>Aberto</h2>';
  colAndamento.innerHTML = '<h2>Em andamento</h2>';
  colFinalizado.innerHTML = '<h2>Finalizado</h2>';

  const chamados = JSON.parse(localStorage.getItem('chamados')) || [];

  chamados.forEach((chamado, index) => {
    const card = document.createElement('div');
    card.classList.add('chamado');

    if (chamado.status === 'Aberto') card.classList.add('status-aberto');
    else if (chamado.status === 'Em andamento') card.classList.add('status-andamento');
    else if (chamado.status === 'Resolvido') card.classList.add('status-resolvido');

    card.innerHTML = `
      <p><strong>${chamado.nome}</strong> - ${chamado.setor}</p>
      <p>${chamado.descricao}</p>
      <p>Status: <strong>${chamado.status}</strong></p>
      <div class="botoes">
        <button onclick="moverStatus(${index}, 'anterior')">◀</button>
        <button onclick="moverStatus(${index}, 'proximo')">▶</button>
        <button onclick="excluirChamado(${index})" class="btn-excluir">🗑</button>
      </div>
    `;

    // Adiciona o cartão na coluna correspondente
    if (chamado.status === 'Aberto') colAberto.appendChild(card);
    else if (chamado.status === 'Em andamento') colAndamento.appendChild(card);
    else if (chamado.status === 'Finalizado') colFinalizado.appendChild(card);
  });
}

function moverStatus(index, direcao) {
  const chamados = JSON.parse(localStorage.getItem('chamados')) || [];
  let status = chamados[index].status;

  const ordem = ['Aberto', 'Em andamento', 'Finalizado'];

  let i = ordem.indexOf(status);
  if (direcao === 'proximo' && i < ordem.length - 1) i++;
  else if (direcao === 'anterior' && i > 0) i--;

  chamados[index].status = ordem[i];
  localStorage.setItem('chamados', JSON.stringify(chamados));
  carregarChamados();
}

function excluirChamado(index) {
  const chamados = JSON.parse(localStorage.getItem('chamados')) || [];
  chamados.splice(index, 1);
  localStorage.setItem('chamados', JSON.stringify(chamados));
  carregarChamados();
}

carregarChamados();

// Atualiza automaticamente a cada 3 segundos
setInterval(carregarChamados, 3000);
