// script.js - CHATBOT L&V A MARCA DOS ANIMAIS
class VetChatbot {
    constructor() {
        this.conversation = [];
        this.userData = {
            petType: '',
            petSize: '',
            colorPreference: '',
            measure: ''
        };
        
        // Dados atualizados da loja
        this.storeInfo = {
            name: "L&V A Marca dos Animais",
            address: "Rua 16c, casa 49a, Conjunto Industrial, Maracanaú - CE",
            phone: "+55 (85) 99299-5569",
            instagram: "@lv.amarcadosanimais",
            email: "lu.santos.mlss@gmail.com",
            pix: "(85) 99299-5569", // AGORA É O TELEFONE
            pixOwner: "Chave PIX por telefone",
            noDelivery: true
        };
        
        // Preços (mantidos)
        this.prices = {
            "PP": "R$ 22,00",
            "P": "R$ 25,00", 
            "M": "R$ 27,00",
            "G": "R$ 32,00",
            "GG": "R$ 38,00"
        };
        
        // Benefícios atualizados
        this.benefits = [
            "Substitui o cone plástico tradicional",
            "Confortável para o animal dormir",
            "Não estressa o pet",
            "Material respirável e macio",
            "Lavável e reutilizável",
            "Várias estampas e cores disponíveis",
            "Feito sob medida para seu pet",
            "Produção artesanal com qualidade",
            "Pedidos sob encomenda com pagamento facilitado"
        ];
        
        // Informações de encomenda
        this.orderInfo = {
            title: "✨ Pedidos sob encomenda",
            description: "Tudo feito com carinho e exclusividade. 💙",
            steps: [
                "50% no momento da encomenda",
                "50% no momento da entrega"
            ],
            footer: "🐾 Aguardamos seu pedido!"
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addBotMessage("Olá! Eu sou a Luna da <strong>L&V A Marca dos Animais</strong>! 🩺<br><br>Somos um ateliê especializado em <strong>colares cirúrgicos</strong> que substituem o cone tradicional, proporcionando conforto para seu pet pós-cirurgia ou tratamento.<br><br>Como posso ajudar? Escolha uma opção:");
        this.showQuickOptions();
    }

    setupEventListeners() {
        // Enviar mensagem
        document.getElementById('send-btn').addEventListener('click', () => this.sendMessage());
        document.getElementById('message-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // Opções rápidas
        document.querySelectorAll('.quick-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const option = e.target.closest('.quick-option').dataset.option;
                this.handleQuickOption(option);
            });
        });

        // Sugestões
        document.querySelectorAll('.suggestion-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const text = e.target.dataset.text;
                document.getElementById('message-input').value = text;
                this.sendMessage();
            });
        });

        // Comandos
        document.querySelectorAll('.command-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const command = e.target.closest('.command-btn').dataset.command;
                document.getElementById('message-input').value = command;
                this.sendMessage();
            });
        });

        // Botões de ação
        document.getElementById('measure-btn').addEventListener('click', () => this.showMeasureGuide());
        document.getElementById('patterns-btn').addEventListener('click', () => this.showColors());
        document.getElementById('location-help').addEventListener('click', () => this.showLocationInfo());
        
        // WhatsApp
        document.getElementById('header-whatsapp').addEventListener('click', () => this.openWhatsApp());
        document.getElementById('panel-whatsapp').addEventListener('click', () => this.openWhatsApp());
        document.getElementById('whatsapp-chat').addEventListener('click', () => this.openWhatsApp());
        
        // Copiar informações
        document.getElementById('copy-address').addEventListener('click', () => this.copyToClipboard(this.storeInfo.address, "Endereço copiado!"));
        document.getElementById('copy-pix').addEventListener('click', () => this.copyToClipboard(this.storeInfo.pix, "Telefone PIX copiado!"));
        
        // Instagram
        document.getElementById('sidebar-instagram').addEventListener('click', () => {
            window.open(`https://instagram.com/${this.storeInfo.instagram.replace('@', '')}`, '_blank');
        });

        // Produtos
        document.querySelectorAll('.product-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const product = e.target.closest('.product-item').dataset.product;
                this.showProductInfo(product);
            });
        });
    }

    sendMessage() {
        const input = document.getElementById('message-input');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Adicionar mensagem do usuário
        this.addUserMessage(message);
        
        // Processar mensagem
        this.processMessage(message.toLowerCase());
        
        // Limpar input
        input.value = '';
        
        // Scroll para baixo
        this.scrollToBottom();
    }

    addUserMessage(text) {
        const container = document.getElementById('messages-container');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message';
        messageDiv.innerHTML = `
            <div class="message-content">
                <div class="message-text">${text}</div>
                <div class="message-time">${this.getCurrentTime()}</div>
            </div>
            <div class="message-avatar"><i class="fas fa-user"></i></div>
        `;
        container.appendChild(messageDiv);
        this.scrollToBottom();
    }

    addBotMessage(text, showOptions = true) {
        const container = document.getElementById('messages-container');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot-message';
        messageDiv.innerHTML = `
            <div class="message-avatar">🐾</div>
            <div class="message-content">
                <div class="message-text">${text}</div>
                <div class="message-time">${this.getCurrentTime()}</div>
            </div>
        `;
        container.appendChild(messageDiv);
        
        if (showOptions) {
            setTimeout(() => {
                this.showQuickOptions();
            }, 300);
        }
        
        this.scrollToBottom();
    }

    processMessage(message) {
        // Comandos específicos
        if (message.startsWith('/')) {
            this.handleCommand(message);
            return;
        }

        // Respostas baseadas em palavras-chave
        if (message.includes('preço') || message.includes('quanto custa') || message.includes('valor')) {
            this.showPrices();
        } 
        else if (message.includes('tamanho') || message.includes('medida') || message.includes('medir')) {
            this.showMeasureGuide();
        }
        else if (message.includes('endereço') || message.includes('local') || message.includes('chegar') || message.includes('mapa')) {
            this.showLocationInfo();
        }
        else if (message.includes('pix') || message.includes('pagamento') || message.includes('pagamento') || message.includes('encomenda')) {
            this.showPaymentInfo();
        }
        else if (message.includes('benefício') || message.includes('vantagem') || message.includes('por que') || message.includes('porque')) {
            this.showBenefits();
        }
        else if (message.includes('cor') || message.includes('estampa') || message.includes('cor disponível')) {
            this.showColors();
        }
        else if (message.includes('cachorro') || message.includes('cão') || message.includes('dog')) {
            this.userData.petType = 'cachorro';
            this.addBotMessage(`Ótimo! Para cachorros temos colares dos tamanhos <strong>P ao GG</strong>.<br>Você sabe o tamanho do pescoço do seu cachorro? Se não souber, posso te ajudar a medir!`);
        }
        else if (message.includes('gato') || message.includes('felino') || message.includes('cat')) {
            this.userData.petType = 'gato';
            this.addBotMessage(`Para gatinhos temos colares dos tamanhos <strong>PP ao M</strong>.<br>Os colares são mais leves e confortáveis especialmente para felinos.`);
        }
        else if (message.includes('instagram') || message.includes('rede social') || message.includes('@')) {
            this.showSocialMedia();
        }
        else if (message.includes('contato') || message.includes('telefone') || message.includes('whatsapp') || message.includes('zap')) {
            this.showContactInfo();
        }
        else if (message.includes('entrega') || message.includes('envio') || message.includes('frete')) {
            this.addBotMessage(`🚫 <strong>Não realizamos entregas.</strong><br><br>Os colares são retirados no nosso ateliê:<br><strong>${this.storeInfo.address}</strong><br><br>Assim garantimos que você possa ver e escolher pessoalmente a cor e estampa que mais gosta!`);
        }
        else if (message.includes('comprar') || message.includes('quero comprar') || message.includes('adquirir') || message.includes('encomendar')) {
            this.showOrderInfo();
        }
        else {
            // Resposta padrão
            this.addBotMessage(`Entendi! 😊<br><br>Para melhor te ajudar, você pode:<br>
            • Perguntar sobre <strong>preços e tamanhos</strong><br>
            • Saber como <strong>medir seu pet</strong><br>
            • Conhecer nossos <strong>benefícios</strong><br>
            • Ver <strong>cores disponíveis</strong><br>
            • Obter nosso <strong>endereço</strong> para retirada<br>
            • Informações sobre <strong>encomendas</strong><br><br>
            Ou use os comandos rápidos abaixo!`);
        }
    }

    handleCommand(command) {
        switch(command) {
            case '/precos':
                this.showPrices();
                break;
            case '/tamanho':
                this.showMeasureGuide();
                break;
            case '/endereco':
                this.showLocationInfo();
                break;
            case '/pix':
                this.showPaymentInfo();
                break;
            case '/instagram':
                this.showSocialMedia();
                break;
            case '/beneficios':
                this.showBenefits();
                break;
            case '/medir':
                this.showMeasureGuide();
                break;
            case '/contato':
                this.showContactInfo();
                break;
            default:
                this.addBotMessage(`Comando não reconhecido. Tente: /precos, /tamanho, /endereco, /pix, /instagram, /beneficios, /medir ou /contato`);
        }
    }

    handleQuickOption(option) {
        switch(option) {
            case '1': // Tamanhos e Preços
                this.showPrices();
                break;
            case '2': // Como chegar
                this.showLocationInfo();
                break;
            case '3': // Benefícios
                this.showBenefits();
                break;
            case '4': // Para cães ou gatos?
                this.addBotMessage(`Temos colares para <strong>cães e gatos</strong>! 🐕🐈<br><br>
                • <strong>Cães:</strong> Tamanhos P ao GG<br>
                • <strong>Gatos:</strong> Tamanhos PP ao M<br><br>
                Qual é o seu pet?`);
                break;
            case '5': // Cores e Estampas
                this.showColors();
                break;
            case '6': // Formas de Pagamento
                this.showPaymentInfo();
                break;
        }
    }

    showQuickOptions() {
        const container = document.getElementById('messages-container');
        let quickOptions = document.querySelector('.quick-options');
        
        if (quickOptions) {
            quickOptions.remove();
        }
        
        quickOptions = document.createElement('div');
        quickOptions.className = 'quick-options';
        quickOptions.innerHTML = `
            <button class="quick-option" data-option="1">
                <i class="fas fa-ruler"></i> Tamanhos e Preços
            </button>
            <button class="quick-option" data-option="2">
                <i class="fas fa-map-marker-alt"></i> Como chegar
            </button>
            <button class="quick-option" data-option="3">
                <i class="fas fa-syringe"></i> Benefícios
            </button>
            <button class="quick-option" data-option="4">
                <i class="fas fa-paw"></i> Para cães ou gatos?
            </button>
            <button class="quick-option" data-option="5">
                <i class="fas fa-palette"></i> Cores e Estampas
            </button>
            <button class="quick-option" data-option="6">
                <i class="fas fa-credit-card"></i> Formas de Pagamento
            </button>
        `;
        
        container.appendChild(quickOptions);
        
        // Re-adicionar event listeners
        quickOptions.querySelectorAll('.quick-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const option = e.target.closest('.quick-option').dataset.option;
                this.handleQuickOption(option);
            });
        });
        
        this.scrollToBottom();
    }

    showPrices() {
        let pricesText = `<strong>💰 TABELA DE PREÇOS:</strong><br><br>`;
        for (const [size, price] of Object.entries(this.prices)) {
            pricesText += `<strong>${size}:</strong> ${price}<br>`;
        }
        
        pricesText += `<br><strong>💡 Dica:</strong><br>`;
        pricesText += `• <strong>PP/P:</strong> Gatos e cães pequenos (ex: Poodle, Shih Tzu)<br>`;
        pricesText += `• <strong>M:</strong> Cães médios (ex: Beagle, Bulldog)<br>`;
        pricesText += `• <strong>G/GG:</strong> Cães grandes (ex: Labrador, Pastor)<br><br>`;
        pricesText += `Não sabe o tamanho? Use <strong>/medir</strong> para aprender a medir seu pet!`;
        
        this.addBotMessage(pricesText);
    }

    showMeasureGuide() {
        const guide = `
        <strong>📏 COMO MEDIR SEU PET:</strong><br><br>
        1️⃣ <strong>Use uma fita métrica</strong> ou um barbante<br>
        2️⃣ <strong>Passe em volta do pescoço</strong> do animal<br>
        3️⃣ <strong>Deixe um dedo de folga</strong> para conforto<br>
        4️⃣ <strong>Meça o comprimento</strong> em centímetros<br><br>
        
        <strong>📊 TABELA DE TAMANHOS:</strong><br>
        • <strong>PP:</strong> Até 25cm (gatos filhotes)<br>
        • <strong>P:</strong> 26-32cm (gatos adultos, cães pequenos)<br>
        • <strong>M:</strong> 33-40cm (cães médios)<br>
        • <strong>G:</strong> 41-50cm (cães grandes)<br>
        • <strong>GG:</strong> 51cm+ (cães muito grandes)<br><br>
        
        <strong>💡 Não tem fita métrica?</strong><br>
        Use um fio ou cadarço, marque o tamanho e meça depois com uma régua!<br><br>
        
        <strong>🐕 Para cães:</strong> Meça na base do pescoço<br>
        <strong>🐈 Para gatos:</strong> Meça um pouco mais acima`;
        
        this.addBotMessage(guide);
    }

    showLocationInfo() {
        const locationInfo = `
        <strong>📍 NOSSO ATELIÊ:</strong><br><br>
        <strong>Endereço:</strong><br>
        ${this.storeInfo.address}<br><br>
        
        <strong>🗺️ Como chegar:</strong><br>
        • Localizado no Conjunto Industrial<br>
        • Próximo à Av. Central<br>
        • Casa 49A na Rua 16C<br><br>
        
        <strong>🚫 IMPORTANTE:</strong><br>
        <strong>Não realizamos entregas!</strong><br>
        Retirada apenas no ateliê.<br><br>
        
        <strong>📱 Antes de vir:</strong><br>
        Recomendo entrar em contato pelo WhatsApp para confirmar horário e disponibilidade dos produtos!`;
        
        this.addBotMessage(locationInfo);
    }

    showPaymentInfo() {
        const paymentInfo = `
        <strong>💳 FORMAS DE PAGAMENTO:</strong><br><br>
        
        <strong>📱 PIX (Preferencial):</strong><br>
        <code>${this.storeInfo.pix}</code><br>
        <small>${this.storeInfo.pixOwner}</small><br><br>
        
        <strong>✨ ENCOMENDAS:</strong><br>
        • 50% no momento da encomenda<br>
        • 50% no momento da entrega<br>
        • Tudo feito com carinho e exclusividade 💙<br><br>
        
        <strong>💵 Dinheiro:</strong><br>
        Aceitamos na retirada do produto<br><br>
        
        <strong>ℹ️ Informações:</strong><br>
        • Pagamento antecipado via PIX garante reserva<br>
        • Na retirada pode pagar em dinheiro também<br>
        • Não trabalhamos com cartão de crédito`;
        
        this.addBotMessage(paymentInfo);
    }

    showOrderInfo() {
        let orderText = `<strong>${this.orderInfo.title}</strong><br><br>`;
        orderText += `${this.orderInfo.description}<br><br>`;
        
        this.orderInfo.steps.forEach(step => {
            orderText += `✔️ ${step}<br>`;
        });
        
        orderText += `<br>${this.orderInfo.footer}<br><br>`;
        orderText += `<strong>📞 Entre em contato:</strong><br>`;
        orderText += `WhatsApp: ${this.storeInfo.phone}<br>`;
        orderText += `Para combinarmos medidas, cores e pagamento!`;
        
        this.addBotMessage(orderText);
    }

    showBenefits() {
        let benefitsText = `<strong>⭐ BENEFÍCIOS DOS NOSSOS COLARES:</strong><br><br>`;
        
        this.benefits.forEach(benefit => {
            benefitsText += `✅ ${benefit}<br>`;
        });
        
        benefitsText += `<br><strong>🩺 Comparação com cone tradicional:</strong><br>`;
        benefitsText += `• <strong>Cone plástico:</strong> Inconfortável, estressante, atrapalha dormir<br>`;
        benefitsText += `• <strong>Nosso colar:</strong> Confortável, seguro, permite descanso normal<br><br>`;
        benefitsText += `Seu pet merece conforto durante a recuperação! 🐾`;
        
        this.addBotMessage(benefitsText);
    }

    showColors() {
        let colorsText = `<strong>🎨 CORES E ESTAMPAS DISPONÍVEIS:</strong><br><br>`;
        
        colorsText += `<div style="display: flex; flex-wrap: wrap; gap: 10px; margin: 10px 0;">`;
        colorsText += `<div style="width: 30px; height: 30px; background: #4A90E2; border-radius: 6px; border: 2px solid white;"></div> Azul`;
        colorsText += `<div style="width: 30px; height: 30px; background: #2E8B57; border-radius: 6px; border: 2px solid white;"></div> Verde`;
        colorsText += `<div style="width: 30px; height: 30px; background: #FF6B6B; border-radius: 6px; border: 2px solid white;"></div> Vermelho`;
        colorsText += `<div style="width: 30px; height: 30px; background: #FFD700; border-radius: 6px; border: 2px solid white;"></div> Amarelo`;
        colorsText += `<div style="width: 30px; height: 30px; background: #9B59B6; border-radius: 6px; border: 2px solid white;"></div> Roxo`;
        colorsText += `<div style="width: 30px; height: 30px; background: #2C3E50; border-radius: 6px; border: 2px solid white;"></div> Preto`;
        colorsText += `</div><br>`;
        
        colorsText += `<strong>🪡 Sobre as estampas:</strong><br>`;
        colorsText += `• Tecidos de algodão e malha<br>`;
        colorsText += `• Estampas variadas (floral, listrado, bolinhas)<br>`;
        colorsText += `• Consulte disponibilidade via WhatsApp<br><br>`;
        colorsText += `💡 <strong>Dica:</strong> Cores escuras disfarçam melhor sujeira!`;
        
        this.addBotMessage(colorsText);
    }

    showSocialMedia() {
        const socialText = `
        <strong>📱 NOSSAS REDES SOCIAIS:</strong><br><br>
        
        <strong>Instagram:</strong><br>
        <a href="https://instagram.com/${this.storeInfo.instagram.replace('@', '')}" target="_blank" style="color: #E4405F; text-decoration: none;">
            <i class="fab fa-instagram"></i> ${this.storeInfo.instagram}
        </a><br><br>
        
        <strong>O que você encontra:</strong><br>
        • Fotos dos nossos produtos<br>
        • Pets usando nossos colares<br>
        • Novas estampas e cores<br>
        • Dicas de cuidado animal<br><br>
        
        <strong>📸 Marque a gente!</strong><br>
        Adoramos ver fotos dos pets com nossos colares!`;
        
        this.addBotMessage(socialText);
    }

    showContactInfo() {
        const contactText = `
        <strong>📞 CONTATO L&V:</strong><br><br>
        
        <strong>WhatsApp:</strong><br>
        <a href="https://wa.me/${this.storeInfo.phone.replace(/\D/g, '')}" target="_blank" style="color: #25D366; text-decoration: none;">
            <i class="fab fa-whatsapp"></i> ${this.storeInfo.phone}
        </a><br><br>
        
        <strong>Instagram:</strong><br>
        <i class="fab fa-instagram"></i> ${this.storeInfo.instagram}<br><br>
        
        <strong>E-mail:</strong><br>
        <i class="fas fa-envelope"></i> ${this.storeInfo.email}<br><br>
        
        <strong>⏰ Horário de atendimento:</strong><br>
        Segunda a Sexta: 9h às 18h<br>
        Sábado: 9h às 13h<br><br>
        
        <strong>💬 Melhor forma de contato:</strong><br>
        <strong>WhatsApp</strong> para resposta mais rápida!`;
        
        this.addBotMessage(contactText);
    }

    showProductInfo(product) {
        let productInfo = '';
        
        switch(product) {
            case 'coleira-conforto':
                productInfo = `
                <strong>🐕 Coleira Conforto</strong><br><br>
                <strong>Características:</strong><br>
                • Material: Algodão macio<br>
                • Forro: Malha respirável<br>
                • Fecho: Velcro ajustável<br>
                • Lavável: Sim (mão ou máquina)<br><br>
                <strong>Indicação:</strong><br>
                Pós-cirurgia, dermatites, feridas<br><br>
                <strong>Preço:</strong> Consultar tabela de tamanhos`;
                break;
            case 'coleira-premium':
                productInfo = `
                <strong>⭐ Coleira Premium</strong><br><br>
                <strong>Características:</strong><br>
                • Material: Tecido premium<br>
                • Forro: Microfibra<br>
                • Fecho: Buckle duplo<br>
                • Lavável: Sim (mão recomendada)<br><br>
                <strong>Indicação:</strong><br>
                Uso prolongado, pets ativos<br><br>
                <strong>Preço:</strong> Consultar tabela de tamanhos`;
                break;
            case 'coleira-gato':
                productInfo = `
                <strong>🐈 Coleira Feline</strong><br><br>
                <strong>Características:</strong><br>
                • Material: Tecido leve<br>
                • Peso: Aprox. 50g<br>
                • Fecho: Velcro silencioso<br>
                • Lavável: Sim (mão)<br><br>
                <strong>Indicação:</strong><br>
                Gatos pós-castramento, tratamentos<br><br>
                <strong>Preço:</strong> Consultar tabela de tamanhos`;
                break;
        }
        
        this.addBotMessage(productInfo);
    }

    openWhatsApp() {
        const message = encodeURIComponent(`Olá L&V! Vi o site e gostaria de informações sobre os colares cirúrgicos.`);
        window.open(`https://wa.me/${this.storeInfo.phone.replace(/\D/g, '')}?text=${message}`, '_blank');
    }

    copyToClipboard(text, message) {
        navigator.clipboard.writeText(text).then(() => {
            this.showNotification(message);
        }).catch(err => {
            console.error('Erro ao copiar:', err);
        });
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--success-color);
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-family: 'Poppins', sans-serif;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }

    scrollToBottom() {
        const container = document.getElementById('messages-container');
        container.scrollTop = container.scrollHeight;
    }
}

// Inicializar o chatbot
document.addEventListener('DOMContentLoaded', () => {
    window.vetChatbot = new VetChatbot();
    
    // Adicionar estilos para animações
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
});