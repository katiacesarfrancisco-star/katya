document.addEventListener('DOMContentLoaded', () => {
    const tabela = document.getElementById('tabelaDenuncias');
    const mensagemVazia = document.getElementById('mensagemVazia');

    function carregarDenuncias() {
        // 1. Puxar os dados do LocalStorage
        const denuncias = JSON.parse(localStorage.getItem('listaDenuncias')) || [];

        // Limpar a tabela antes de carregar
        tabela.innerHTML = '';

        if (denuncias.length === 0) {
            mensagemVazia.style.display = 'block';
            return;
        }

        mensagemVazia.style.display = 'none';

        // 2. Criar as linhas da tabela
        denuncias.forEach((denuncia, index) => {
            const linha = document.createElement('tr');

            linha.innerHTML = `
                <td>${denuncia.dataRegistro}</td>
                <td>${denuncia.nomeVitima}</td>
                <td>${denuncia.local}</td>
                <td>${denuncia.tipo}</td>
                <td>${denuncia.dataOcorrencia}</td>
                <td>${denuncia.descricao}</td>
                <td>
                    <button class="btn-excluir" onclick="excluirDenuncia(${index})">Excluir</button>
                </td>
            `;
            tabela.appendChild(linha);
        });
    }

    // Função para excluir uma denúncia específica
    window.excluirDenuncia = (index) => {
        if (confirm("Tem certeza que deseja apagar este registro?")) {
            let denuncias = JSON.parse(localStorage.getItem('listaDenuncias')) || [];
            denuncias.splice(index, 1); // Remove o item do array
            localStorage.setItem('listaDenuncias', JSON.stringify(denuncias)); // Salva a lista atualizada
            carregarDenuncias(); // Recarrega a tabela
        }
    };

    carregarDenuncias();
});