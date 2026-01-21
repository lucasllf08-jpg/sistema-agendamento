const form = document.getElementById('form');

form.addEventListener('submit', e => {
    e.preventDefault();

    const editIndex = form.dataset.editIndex;
    const listaAgendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];

    const agendamento = {
        nome: document.getElementById('nomeInput').value,
        cpf: document.getElementById('cpfInput').value,
        tel: document.getElementById('telInput').value,
        email: document.getElementById('emailInput').value,
        servico: document.getElementById('servicoSelect').value,
        data: document.getElementById('data').value,
        pagamento: document.getElementById('pagamentoSelect').value,
        obs: document.getElementById('obsInput').value,
    };

    if (editIndex !== undefined) {
        listaAgendamentos[editIndex] = agendamento;
        delete form.dataset.editIndex;
        localStorage.removeItem('editarIndice');
        alert('Agendamento atualizado com sucesso!');
    } else {
        listaAgendamentos.push(agendamento);
        alert('Agendamento salvo com sucesso!');
    }

    localStorage.setItem('agendamentos', JSON.stringify(listaAgendamentos));
    form.reset();

    document.querySelector('#form button[type="submit"]').textContent = 'Agendar';
    const agenamento = {
    nome: document.getElementById('nomeInput').value,
    cpf: document.getElementById('cpfInput').value,
    tel: document.getElementById('telInput').value,
    email: document.getElementById('emailInput').value,
    servico: document.getElementById('servicoSelect').value,
    data: document.getElementById('data').value,
    pagamento: document.getElementById('pagamentoSelect').value,
    obs: document.getElementById('obsInput').value,
    status: 'pendente'
};

});
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form');
    const editarIndice = localStorage.getItem('editarIndice');

    if (editarIndice !== null) {
        const listaAgendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];
        const agendamento = listaAgendamentos[editarIndice];

        // Preenche o formulário
        document.getElementById('nomeInput').value = agendamento.nome;
        document.getElementById('cpfInput').value = agendamento.cpf;
        document.getElementById('telInput').value = agendamento.tel;
        document.getElementById('emailInput').value = agendamento.email;
        document.getElementById('servicoSelect').value = agendamento.servico;
        document.getElementById('data').value = agendamento.data;
        document.getElementById('pagamentoSelect').value = agendamento.pagamento;
        document.getElementById('obsInput').value = agendamento.obs;

        // Salva índice no dataset do form
        form.dataset.editIndex = editarIndice;

        // Muda o texto do botão
        const btn = document.querySelector('#form button[type="submit"]');
        btn.textContent = 'Atualizar';

        // Remove item do localStorage
        localStorage.removeItem('editarIndice');
    }

    // Submit do formulário
    form.addEventListener('submit', e => {
        e.preventDefault();

        const listaAgendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];

        const agendamento = {
            nome: document.getElementById('nomeInput').value,
            cpf: document.getElementById('cpfInput').value,
            tel: document.getElementById('telInput').value,
            email: document.getElementById('emailInput').value,
            servico: document.getElementById('servicoSelect').value,
            data: document.getElementById('data').value,
            pagamento: document.getElementById('pagamentoSelect').value,
            obs: document.getElementById('obsInput').value
        };

        if (form.dataset.editIndex !== undefined) {
            // Atualiza existente
            listaAgendamentos[form.dataset.editIndex] = agendamento;
            alert('Agendamento atualizado com sucesso!');
            delete form.dataset.editIndex;
        } else {
            // Cria novo
            listaAgendamentos.push(agendamento);
            alert('Agendamento salvo com sucesso!');
        }

        localStorage.setItem('agendamentos', JSON.stringify(listaAgendamentos));
        form.reset();
    });
});


