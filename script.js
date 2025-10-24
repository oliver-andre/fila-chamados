document.addEventListener('DOMContentLoaded', () => {
  const formChamado = document.getElementById('formChamado');
  const listaChamados = document.getElementById('listaChamados');
  const secaoChamados = document.getElementById('secaoChamados');
  const btnVerChamados = document.getElementById('btnVerChamados');
  const fecharChamados = document.getElementById('fecharChamados');
  const mensagemSucesso = document.getElementById('mensagemSucesso');

  // ---------- Função para carregar os chamados ----------
  function carregarChamados() {
    const chamados = JSON.parse(localStorage.getItem('chamados')) || [];
    listaChamados.innerHTML = '';

    if (chamados.length === 0) {
      listaChamados.innerHTML = '<p>Nenhum chamado registrado.</p>';
      return;
    }

    chamados.forEach((chamado, index) => {
      const numeroFormatado = String(chamado.numero ?? index + 1).padStart(3, '0');
      const dataFormatada = chamado.data ?? 'Data não registrada';

      const card = document.createElement('div');
      card.classList.add('card-chamado');

      // Cor do card conforme status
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
        <p><strong>Status atual:</strong> ${chamado.status}</p>
        <p><small>Registrado em: ${dataFormatada}</small></p>
      `;

      listaChamados.appendChild(card);
    });
  }

  // ---------- Envio do formulário ----------
  formChamado.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const setor = document.getElementById('setor').value.trim();
    const descricao = document.getElementById('descricao').value.trim();

    if (!nome || !setor || !descricao) return;

    const chamados = JSON.parse(localStorage.getItem('chamados')) || [];

    const novoChamado = {
      nome,
      setor,
      descricao,
      status: 'Aberto',
      data: new Date().toLocaleString('pt-BR'),
    };

    chamados.push(novoChamado);
    localStorage.setItem('chamados', JSON.stringify(chamados));

    formChamado.reset();
    mensagemSucesso.style.display = 'block';
    setTimeout(() => (mensagemSucesso.style.display = 'none'), 2500);
  });

  // ---------- Mostrar/Ocultar seção "Meus Chamados" ----------
  btnVerChamados.addEventListener('click', () => {
    const visivel = secaoChamados.style.display === 'block';

    if (visivel) {
      // Fechar
      secaoChamados.style.display = 'none';
      btnVerChamados.textContent = 'Ver Meus Chamados';
    } else {
      // Abrir
      secaoChamados.style.display = 'block';
      btnVerChamados.textContent = 'Fechar';
      carregarChamados();
    }
  });

  // ---------- Botão interno de fechar ----------
  fecharChamados.addEventListener('click', () => {
    secaoChamados.style.display = 'none';
    btnVerChamados.textContent = 'Ver Meus Chamados';
  });

  // ---------- Permitir envio com tecla Enter ----------
  formChamado.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && !ev.shiftKey) {
      if (ev.target.tagName.toLowerCase() === 'textarea') {
        ev.preventDefault();
        formChamado.requestSubmit();
      }
    }
  });
});
