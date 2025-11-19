// Referências aos elementos do HTML
const questionInput = document.getElementById('question-input');
const submitButton = document.getElementById('submit-button');
const resultArea = document.getElementById('result-area');
const retryButton = document.getElementById('retry-button');
const chaosModeToggle = document.getElementById('chaos-mode-toggle');
const inicioButton = document.getElementById('inicio-button'); // Botão Início

// Variáveis de estado
let options = []; // Lista para guardar as opções da pergunta
let isChaosMode = false;

// A lista de 100 variações para o Modo Caos
const CHAOS_RESPONSES_LIST = [
    "VÁ DORMIR!", "LIGUE PARA SUA MÃE!", "COMA AVEIA!", "ASSISTA AO FILME MAIS ANTIGO QUE VOCÊ CONSEGUIR ENCONTRAR!",
    "IGNORE O PROBLEMA!", "FAÇA UM CHÁ DE CAMOMILA!", "COMPRE MEIAS NOVAS!", "ORGANIZE SUA GELADEIRA!",
    "ADOTE UM PEIXE BETTA!", "APRENDA UMA PALAVRA EM MANDARIM!", "FAÇA UM PIX DE R$1 PARA O PRIMEIRO NOME DA SUA AGENDA!",
    "COMECE A JOGAR XADREZ!", "ESCREVA UMA CARTA PARA SI MESMO NO FUTURO!", "PINTE UM QUADRO ABSTRATO!",
    "CONTE QUANTOS BOTÕES VOCÊ TEM NA ROUPA!", "TROQUE DE MEIA!", "BEBA TRÊS COPOS D'ÁGUA SEGUIDOS!",
    "MANDAR UMA MENSAGEM PARA O SEU EU DE 10 ANOS!", "DANCE POR UM MINUTO SEM MÚSICA!", "FAÇA UMA LISTA DE 10 COISAS AZUIS!",
    "RENOVETESTE SEU GUARDA-ROUPA!", "PEGUE UM LIVRO E LEIA A PÁGINA 42!", "CRIE UM SLOGAN PARA BATATAS FRITAS!",
    "COMPRE ALGO QUE TERMINE COM 'O'!", "TENTE TOCAR SEU NARIZ COM A LÍNGUA!", "CANTE UMA MÚSICA DA DISNEY!",
    "ENCONTRE UMA MOEDA DE 5 CENTAVOS!", "DESCUBRA SEU NOME EM CÓDIGO MORSE!", "REINICIE SEU ROTEADOR!",
    "MUDE A SENHA DO WIFI!", "LAVE A LOUÇA IMEDIATAMENTE!", "FAÇA FLEXÕES ATÉ CANSAR!", "COLOQUE UM CASACO!",
    "TENTE CHORAR POR 3 SEGUNDOS!", "LEIA AS REGRAS DE UM JOGO DE TABULEIRO!", "PROCURE SEU NOME NO GOOGLE!",
    "MANDE UM EMOJI DE MACACO PARA UM AMIGO!", "REVEJA UM MEME ANTIGO!", "COMA UMA COLHER DE AZEITE!",
    "APAGUE AS NOTIFICAÇÕES DO SEU CELULAR!", "OLHE PELA JANELA E GRITE BOM DIA (BAIXINHO)!", "ENROLE O CABO DO SEU FONE PERFEITAMENTE!",
    "COLOQUE UMA CAMISETA AO CONTRÁRIO!", "TENTE FAZER EQUILÍBRIO NUM PÉ SÓ!", "IMITE UM GATO POR 5 SEGUNDOS!",
    "ASSINE UMA NEWSLETTER ALEATÓRIA!", "ENVIE UMA MENSAGEM DE VOZ SEM VOZ!", "REFLITA SOBRE ONDE ESTÃO SUAS CHAVES PERDIDAS!",
    "COMA UM PÃO PURO!", "FINJA QUE É UM CRÍTICO DE ARTE!", "ASSISTA A UM DOCUMENTÁRIO SOBRE ABELHAS!",
    "CONTE ATÉ 100 EM UMA LÍNGUA QUE VOCÊ NÃO CONHECE!", "VISTA UMA TOUCA!", "PERGUNTE AO VIZINHO SE ELE PRECISA DE AJUDA!",
    "PEGUE UM LÁPIS E COMECE A RABISCAR!", "DESBLOQUEIE A TELA DO SEU CELULAR COM O NARIZ!", "COLOQUE ÁGUA PARA CONGELAR!",
    "CRIE UMA COREOGRAFIA DE 3 SEGUNDOS!", "PROCURE POR UM GATO PRETO NA RUA!", "FAÇA UM BRINDE COM ÁGUA!",
    "CONGELE O MEDO!", "COLOQUE O CHINELO NO LUGAR DO SAPATO!", "DIGITE COM APENAS UM DEDO!",
    "DESENHE O QUE ESTÁ À SUA DIREITA SEM OLHAR!", "LIGUE PARA ALGUÉM DE QUEM VOCÊ NÃO FALA HÁ TEMPO!", "COMA ALGO VERDE!",
    "CHEIRE UMA FLOR!", "FAÇA UMA LISTA DE COMPRAS INÚTEIS!", "TENTE ADIVINHAR A HORA SEM OLHAR O RELÓGIO!",
    "FECHE OS OLHOS E DÊ TRÊS VOLTAS!", "PROCURE POR UM OBJETO AMARELO!", "MISTURE DOIS TEMAS DE MÚSICA!",
    "TENTE FALAR TUDO EM ORDEM ALFABÉTICA!", "VÁ PARA O CANTO E FIQUE PENSANDO!", "USE SEU DEDO COMO BIGODE!",
    "MUDE A DATA DO SEU CELULAR PARA 2050!", "REPARE NO FORMATO DAS NUVENS!", "TENTE QUEBRAR UM OVO COM UMA SÓ MÃO!",
    "FAÇA UM SOM DE GALINHA!", "ESCREVA SEU NOME AO CONTRÁRIO!", "TENTE FICAR SEM PISCAR POR 30 SEGUNDOS!",
    "PINTE UMA UNHA COM CANETA!", "TENTE DOBRAR UMA TOALHA DE ROSTO EM FORMATO DE CISNE!", "COLOQUE A MÚSICA MAIS ALEATÓRIA DO SPOTIFY!",
    "OLHE PARA O CÉU E AGRADEÇA!", "PASSE ÁLCOOL GEL NAS MÃOS 5 VEZES!", "FAÇA UM DRINK (DE ÁGUA)!",
    "DESCUBRA QUANTAS PÁGINAS TEM UM LIVRO ALEATÓRIO!", "FALE COM SOTAQUE ESTRANGEIRO POR 1 MINUTO!", "ESCONDA UM OBJETO DE SI MESMO!",
    "CONTE ATÉ 100 DE 7 EM 7!", "DESCUBRA O NOME CIENTÍFICO DA JACA!", "FAÇA BARULHO DE CHUVA COM AS MÃOS!",
    "TENTE PENSAR EM NADA!", "OLHE NO ESPELHO E FAÇA UMA CARA ESTRANHA!", "COLOQUE UMA MEIA NA MÃO!",
    "ACENDA UM INCENSO VIRTUAL!", "TENTE ESCREVER UM HAIKAI!", "FAÇA UM COCHILO RELÂMPAGO!", "JOGUE PAPEL NO LIXO DO OUTRO LADO DO CÔMODO!",
    "FAÇA UMA ONDA COM AS MÃOS!", "PROCURE POR UM PINGUIM NO GOOGLE MAPS!", "DESCUBRA UM FATO INÚTIL SOBRE CACHORROS!",
    "CRIE UM NOVO NOME PARA SI MESMO!", "SORRIA PARA UM ESTRANHO (SE HOUVER!)", "CONGELE UMA FRUTA!", "TENTE ESCREVER DE CABEÇA PARA BAIXO!"
];

// --- Funções de Lógica ---

/**
 * 1. Pega o texto de input.
 * 2. Tenta separar as opções usando "ou" (case insensitive).
 * 3. Faz a escolha aleatória.
 * 4. Exibe o resultado.
 */
function makeDecision() {
    // Limpa a área de resultado e esconde o botão de tentar de novo
    resultArea.textContent = 'Decidindo...';
    retryButton.classList.add('hidden');
    
    let question = questionInput.value.trim();

    // 1. Separa as opções
    options = question.split(/\s+ou\s+|\s+ou|\s+ou/i)
                      .map(option => option.trim())
                      .filter(option => option.length > 0);

    // 2. Validação da Pergunta
    if (options.length < 2) {
        if (question.toLowerCase().includes('sim ou não')) {
             options = ['Sim', 'Não'];
        } else {
             resultArea.textContent = 'Parece que você tem menos de duas opções. Use "ou" para separar (Ex: Pizza ou Hambúrguer?)';
             return;
        }
    }

    // 3. Adiciona a opção "Caos" se o modo estiver ativo
    let finalOptions = [...options]; // Copia as opções
    if (isChaosMode) {
        // Escolhe uma resposta aleatória da lista de caos (100 variações)
        const randomIndex = Math.floor(Math.random() * CHAOS_RESPONSES_LIST.length);
        const randomChaos = CHAOS_RESPONSES_LIST[randomIndex];
        finalOptions.push(randomChaos);
    }
    
    // 4. Escolha Aleatória Final
    const randomIndex = Math.floor(Math.random() * finalOptions.length);
    const result = finalOptions[randomIndex];
    
    // 5. Exibe o resultado
    setTimeout(() => {
        resultArea.textContent = `Vá de: ${result}!`;
        // TODO: Implementar a voz/som divertida aqui! 
        
        // Mostra o botão "Tentar de Novo"
        retryButton.classList.remove('hidden');
        
        // Salva a lista de opções para o botão Tentar de Novo
        retryButton.dataset.options = JSON.stringify(finalOptions);

    }, 500); 
}

function handleRetry() {
    const savedOptions = retryButton.dataset.options;
    
    if (savedOptions) {
        options = JSON.parse(savedOptions);
        
        // Simplesmente reexecuta a escolha aleatória com as opções salvas
        const randomIndex = Math.floor(Math.random() * options.length);
        const result = options[randomIndex];

        resultArea.textContent = 'Tentando de novo...';

        setTimeout(() => {
            resultArea.textContent = `Nova Decisão: ${result}!`;
        }, 500);
    }
}


function toggleChaosMode() {
    isChaosMode = !isChaosMode;
    
    if (isChaosMode) {
        chaosModeToggle.textContent = 'Modo Caos: ON 😈';
        chaosModeToggle.style.borderColor = '#ff0000';
        chaosModeToggle.style.color = '#ff0000';
        chaosModeToggle.style.backgroundColor = '#2b1a40';
        resultArea.textContent = 'Modo Caos ATIVADO! Prepare-se para o inesperado.';
    } else {
        chaosModeToggle.textContent = 'Modo Caos: OFF';
        chaosModeToggle.style.borderColor = '#ffcc00';
        chaosModeToggle.style.color = '#ffcc00';
        chaosModeToggle.style.backgroundColor = 'transparent';
        resultArea.textContent = 'Modo Caos DESATIVADO.';
    }
    // Esconde o botão de Retry e limpa o input/resultado ao mudar de modo
    retryButton.classList.add('hidden');
    questionInput.value = '';
    
    // Se voltar ao normal, limpa o resultado de caos
    if (!isChaosMode) {
        resultArea.textContent = '';
    }
}

/**
 * Reseta o estado da aplicação: limpa input, resultado, e desativa o Modo Caos.
 */
function resetApp() {
    questionInput.value = ''; // Limpa o campo de input
    resultArea.textContent = ''; // Limpa a área de resultado
    retryButton.classList.add('hidden'); // Esconde o botão Tentar de Novo

    if (isChaosMode) {
        isChaosMode = false; // Define o estado para OFF
        // Atualiza o visual do botão Caos para OFF
        chaosModeToggle.textContent = 'Modo Caos: OFF';
        chaosModeToggle.style.borderColor = '#ffcc00';
        chaosModeToggle.style.color = '#ffcc00';
        chaosModeToggle.style.backgroundColor = 'transparent';
    }
}

// --- Event Listeners (Conexão com os botões) ---
submitButton.addEventListener('click', makeDecision);
retryButton.addEventListener('click', handleRetry);
chaosModeToggle.addEventListener('click', toggleChaosMode);
inicioButton.addEventListener('click', resetApp); // Evento do botão Início

// Permite usar a tecla Enter no campo de input
questionInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        makeDecision();
    }
});