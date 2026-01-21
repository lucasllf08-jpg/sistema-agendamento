document.addEventListener('DOMContentLoaded', atualizarTabela);

function atualizarTabela() {
    const tbody = document.querySelector('#tabelaAgendamentos tbody');
    if (!tbody) return;

    const listaAgendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];
    tbody.innerHTML = '';

    listaAgendamentos.forEach((agendamento, index) => {
        const tr = document.createElement('tr');
        tr.className = `status-${agendamento.status || 'pendente'}`;

        tr.innerHTML = `
            <td data-label="Nome">${agendamento.nome}</td>
            <td data-label="CPF">${agendamento.cpf}</td>
            <td data-label="Telefone">${agendamento.tel}</td>
            <td data-label="Email">${agendamento.email}</td>
            <td data-label="Serviço">${agendamento.servico}</td>
            <td data-label="Data">${agendamento.data}</td>
            <td data-label="Pagamento">${agendamento.pagamento}</td>
            <td data-label="Observações">${agendamento.obs}</td>
            <td class="actions-cell">
                <button class="btn-action btn-edit" data-index="${index}">Editar</button>
                <button class="btn-action btn-delete" data-index="${index}">Excluir</button>
                <button class="btn-action btn-cancel" data-index="${index}">Cancelar</button>
                <button class="btn-action btn-confirm" data-index="${index}">Confirmar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    adicionarEventos();
}

function adicionarEventos() {
    const listaAgendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];

    // Confirmar
    document.querySelectorAll('.btn-confirm').forEach(btn => {
        btn.onclick = () => {
            listaAgendamentos[btn.dataset.index].status = 'confirmado';
            salvar(listaAgendamentos);
        };
    });

    // Cancelar
    document.querySelectorAll('.btn-cancel').forEach(btn => {
        btn.onclick = () => {
            listaAgendamentos[btn.dataset.index].status = 'cancelado';
            salvar(listaAgendamentos);
        };
    });

    // Excluir
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.onclick = () => {
            if (confirm('Deseja excluir este agendamento?')) {
                listaAgendamentos.splice(btn.dataset.index, 1);
                salvar(listaAgendamentos);
            }
        };
    });

    // Editar
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.onclick = () => {
            localStorage.setItem('editarIndice', btn.dataset.index); // salva índice
            window.location.href = 'index.html'; // redireciona para o formulário
        };
    });
}

function salvar(lista) {
    localStorage.setItem('agendamentos', JSON.stringify(lista));
    atualizarTabela();
}
 