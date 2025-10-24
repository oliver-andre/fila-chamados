document.addEventListener('DOMContentLoaded', () => {
  const listaDashboard = document.getElementById('listaDashboard');

  // ---------------- Função principal ----------------
  function carregarChamadosDashboard() {
    const chamados = JSON.parse(localStorage.getItem('chamados')) || [];
    listaDashboard.innerHTML = '';

    if (chamados.length === 0) {
      listaDashboard.innerHTML = '<p>Nenhum chamado recebido ainda.</p>';
      return;
    }

    chamados.forEach((chamado, index) => {
      const numeroFormatado = String(index + 1).padStart(3, '0');
      const dataFormatada = chamado.data || 'Data não registrada';

      const card = document.createElement('div');
      card.classList.add('card-dashboard');
      card.style.width = '100%';
      card.style.padding = '15px';
      card.style.borderRadius = '10px';
      card.style.marginBottom = '15px';
      card.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';

      // Define cor conforme status
      if (chamado.status === 'Aberto') {
        card.style.backgroundColor = '#f8d7da';
      } else if (chamado.status === 'Em andamento') {
        card.style.backgroundColor = '#fff3cd';
      } else if (chamado.status === 'Finalizado') {
        card.style.backgroundColor = '#d4edda';
      }

      card.innerHTML = `
        <h3>Chamado #${numeroFormatado}</h3>
        <p><strong>Solicitante:</strong> ${chamado.nome} (${chamado.setor})</p>
        <p><strong>Descrição:</strong> ${chamado.descricao}</p>
        <p class="status-linha"><strong>Status atual:</strong> ${chamado.status}</p>
        <p><small>Registrado em: ${dataFormatada}</small></p>
        <div class="card-buttons" style="margin-top:10px;">
          <button class="btn-aberto">Aberto</button>
          <button class="btn-andamento">Em andamento</button>
          <button class="btn-finalizado">Finalizado</button>
        </div>
      `;

      // --------- Botões de status ---------
      const botoes = card.querySelectorAll('.card-buttons button');
      botoes.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.classList.contains('btn-aberto')) {
            chamado.status = 'Aberto';
            card.style.backgroundColor = '#f8d7da';
          } else if (btn.classList.contains('btn-andamento')) {
            chamado.status = 'Em andamento';
            card.style.backgroundColor = '#fff3cd';
          } else if (btn.classList.contains('btn-finalizado')) {
            chamado.status = 'Finalizado';
            card.style.backgroundColor = '#d4edda';
          }

          // Atualiza texto do status
          const statusLinha = card.querySelector('.status-linha');
          statusLinha.innerHTML = `<strong>Status atual:</strong> ${chamado.status}`;

          // Atualiza no localStorage
          const chamadosAtualizados = JSON.parse(localStorage.getItem('chamados')) || [];
          chamadosAtualizados[index] = chamado;
          localStorage.setItem('chamados', JSON.stringify(chamadosAtualizados));
        });
      });

      listaDashboard.appendChild(card);
    });
  }

  // Carregar ao iniciar
  carregarChamadosDashboard();

  // Atualiza automaticamente se localStorage mudar em outra aba
  window.addEventListener('storage', (event) => {
    if (event.key === 'chamados') {
      carregarChamadosDashboard();
    }
  });
});
