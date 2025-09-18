document.addEventListener('DOMContentLoaded', () => {

    // LÓGICA DO MENU HAMBÚRGUER
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = navMenu.querySelectorAll('a');

    const toggleMenu = () => {
        navMenu.classList.toggle('active');
        hamburgerBtn.classList.toggle('active');
        document.body.classList.toggle('nav-open');
        
        const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
        hamburgerBtn.setAttribute('aria-expanded', !isExpanded);
    };

    hamburgerBtn.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // LÓGICA DA CONTAGEM REGRESSIVA 
    const agendaEventos = [
        { nome: "Abertura: Colonizando Marte", data: "2025-08-22T10:00:00" },
        { nome: "Telescópios da Próxima Geração", data: "2025-08-22T12:00:00" },
        { nome: "Vida Fora da Terra: Onde Procurar?", data: "2025-08-23T15:00:00" },
        { nome: "Encerramento: O Futuro da Exploração Espacial", data: "2025-08-23T17:00:00" }
    ];

    const agendaList = document.querySelector('.agenda-list');
    const h3Contagem = document.querySelector('.contagem h3');
    const timerDiv = document.querySelector('.timer');

    function gerarAgenda() {
        if (!agendaList) return;
        agendaList.innerHTML = '';
        agendaEventos.forEach((evento, index) => {
            const dataEvento = new Date(evento.data);
            const dataFormatada = dataEvento.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
            const horaFormatada = dataEvento.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
            const li = document.createElement('li');
            li.innerHTML = `
                <div>
                    <strong>${evento.nome}</strong>
                    <p>${horaFormatada} - ${dataFormatada}</p>
                </div>
                <div class="evento-contagem" id="contagem-${index}"></div>
            `;
            agendaList.appendChild(li);
        });
    }

    function atualizarContagens() {
        const agora = new Date().getTime();
        let proximoEventoData = null;
        let proximoEventoNome = "";
        let todosEventosPassaram = true;

        for (const evento of agendaEventos) {
            const dataEventoTS = new Date(evento.data).getTime();
            if (dataEventoTS > agora) {
                if (proximoEventoData === null) {
                    proximoEventoData = dataEventoTS;
                    proximoEventoNome = evento.nome;
                }
                todosEventosPassaram = false;
            }
        }

        if (!todosEventosPassaram && proximoEventoData) {
            if (h3Contagem) h3Contagem.innerText = `Faltam para o próximo evento`;
            const distancia = proximoEventoData - agora;
            const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
            const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

            if(document.getElementById("dias")) {
                document.getElementById("dias").innerText = dias.toString().padStart(2, '0');
                document.getElementById("horas").innerText = horas.toString().padStart(2, '0');
                document.getElementById("minutos").innerText = minutos.toString().padStart(2, '0');
                document.getElementById("segundos").innerText = segundos.toString().padStart(2, '0');
            }
        } else {
            if (h3Contagem) h3Contagem.innerText = "Evento Encerrado";
            if (timerDiv) timerDiv.innerHTML = "<p style='font-size: 1.2rem; color: var(--vinho);'>Obrigado por participar da Jornada Cósmica 2025!</p>";
        }

        agendaEventos.forEach((evento, index) => {
            const elementoContagem = document.getElementById(`contagem-${index}`);
            if (!elementoContagem) return;
            const dataEventoTS = new Date(evento.data).getTime();
            const distanciaIndividual = dataEventoTS - agora;

            if (distanciaIndividual > 0) {
                const dias = Math.floor(distanciaIndividual / (1000 * 60 * 60 * 24));
                const horas = Math.floor((distanciaIndividual % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutos = Math.floor((distanciaIndividual % (1000 * 60 * 60)) / (1000 * 60));
                const segundos = Math.floor((distanciaIndividual % (1000 * 60)) / 1000);
                elementoContagem.innerText = `Faltam: ${dias}d ${horas}h ${minutos}m ${segundos}s`;
            } else {
                elementoContagem.innerText = "Evento Encerrado";
            }
        });
    }

    gerarAgenda();
    atualizarContagens();
    setInterval(atualizarContagens, 1000);

    // LÓGICA DO MODAL E VALIDAÇÃO DO FORMULÁRIO
    const modal = document.getElementById('inscricao-modal');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const closeModalBtn = document.querySelector('.close-modal-btn');
    
    const form = document.getElementById('form-inscricao');
    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const termosCheckbox = document.getElementById('termos');
    const submitBtn = document.getElementById('submit-btn');

    const nomeError = document.getElementById('nome-error');
    const emailError = document.getElementById('email-error');
    const termosError = document.getElementById('termos-error');

    const openModal = () => { if (modal) { modal.classList.add('open'); document.body.classList.add('modal-open'); } };
    const closeModal = () => { if (modal) { modal.classList.remove('open'); document.body.classList.remove('modal-open'); } };
    
    openModalBtns.forEach(btn => btn.addEventListener('click', (e) => { e.preventDefault(); openModal(); }));
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    const validators = {
        nome: () => {
            const nomeValido = nomeInput.value.trim().length >= 3;
            nomeError.textContent = nomeValido ? '' : 'O nome deve ter no mínimo 3 caracteres.';
            nomeInput.classList.toggle('invalid', !nomeValido); nomeInput.classList.toggle('valid', nomeValido);
            return nomeValido;
        },
        email: () => {
            const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
            const emailValido = emailRegex.test(emailInput.value);
            emailError.textContent = emailValido ? '' : 'Por favor, insira um e-mail válido.';
            emailInput.classList.toggle('invalid', !emailValido); emailInput.classList.toggle('valid', emailValido);
            return emailValido;
        },
        termos: () => {
            const termosValido = termosCheckbox.checked;
            termosError.textContent = termosValido ? '' : 'Você deve aceitar os termos.';
            return termosValido;
        }
    };

    const validateForm = () => {
        const isNomeValid = validators.nome();
        const isEmailValid = validators.email();
        const isTermosValid = validators.termos();
        submitBtn.disabled = !(isNomeValid && isEmailValid && isTermosValid);
    };

    if (form) {
        form.addEventListener('input', validateForm);
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            validateForm();
            if (!submitBtn.disabled) {
                alert(`Inscrição realizada com sucesso!\n\nNome: ${nomeInput.value}\nE-mail: ${emailInput.value}\n\nObrigado por se juntar à Jornada Cósmica!`);
                form.reset();
                nomeInput.classList.remove('valid', 'invalid'); emailInput.classList.remove('valid', 'invalid');
                submitBtn.disabled = true;
                closeModal();
            }
        });
    }

    //LÓGICA DA PREVISÃO DO TEMPO 
    const fetchWeather = async () => {
        const weatherLoading = document.getElementById('weather-loading');
        const weatherInfo = document.getElementById('weather-info');
        const weatherIcon = document.getElementById('weather-icon');
        const weatherTemp = document.getElementById('weather-temp');

        const lat = -23.55;
        const lon = -46.63;
        const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error('Falha ao obter dados da previsão do tempo.');
            }
            const data = await response.json();

            const temperature = data.current_weather.temperature;
            const weatherCode = data.current_weather.weathercode;

            weatherIcon.textContent = getWeatherIcon(weatherCode);
            weatherTemp.textContent = `${Math.round(temperature)}°C`;
            
            weatherLoading.style.display = 'none';
            weatherInfo.style.display = 'flex';

        } catch (error) {
            console.error("Erro na API de previsão do tempo:", error);
            weatherLoading.textContent = 'Não foi possível carregar a previsão.';
        }
    };

    const getWeatherIcon = (code) => {
        if (code === 0) return '☀️';
        if (code >= 1 && code <= 3) return '☁️';
        if (code >= 45 && code <= 48) return '🌫️';
        if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return '🌧️';
        if (code >= 71 && code <= 77) return '❄️';
        if (code >= 95 && code <= 99) return '⛈️';
        return '❓';
    };

    fetchWeather();
});