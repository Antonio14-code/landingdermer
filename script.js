
const AGENT_API_URL = 'https://gemini-dermatologo-app-745581940757.us-central1.run.app/chat';

async function simularRespuesta() {
    const inputElement = document.getElementById('inputPrompt');
    const chatMessages = document.getElementById('chat-messages');
    const userMessageText = inputElement.value;

    if (!userMessageText.trim()) {
        return;
    }

    chatMessages.innerHTML += `<div class="chat-message user-message"><p>${userMessageText}</p></div>`;
    inputElement.value = '';

    const botThinkingMessage = document.createElement('div');
    botThinkingMessage.classList.add('chat-message', 'bot-message', 'thinking');
    botThinkingMessage.innerHTML = `<div class="typing-indicator"><span>.</span><span>.</span><span>.</span></div>`;
    chatMessages.appendChild(botThinkingMessage);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
        const response = await fetch(AGENT_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                user_id: "demo-user-1",
                message: userMessageText
            })
        });

        if (!response.ok) {
            throw new Error('Error en la llamada a la API');
        }

        const data = await response.json();
        chatMessages.removeChild(botThinkingMessage);
        chatMessages.innerHTML += `<div class="chat-message bot-message"><p>${data.response}</p></div>`;

    } catch (error) {
        console.error("Error al obtener la respuesta del agente:", error);
        chatMessages.removeChild(botThinkingMessage);
        chatMessages.innerHTML += `<div class="chat-message bot-message error-message"><p>Lo siento, ha ocurrido un error al comunicarme con MedConauti. Inténtalo de nuevo más tarde.</p></div>`;
    }

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 🔹 Animación entre secciones
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.seccion').forEach(section => {
    observer.observe(section);
});

// 🔹 Mostrar planes
function mostrarSeccionPlanes() {
    const seccion = document.getElementById("seccion-planes");
    if (seccion) {
        seccion.style.display = "block";
        seccion.scrollIntoView({ behavior: "smooth" });
    }
}

// 🔹 Preguntas frecuentes
document.querySelectorAll('.faq-item summary').forEach((summary) => {
    summary.addEventListener('click', function () {
        const item = this.parentNode;
        document.querySelectorAll('.faq-item').forEach((el) => {
            if (el !== item) el.removeAttribute('open');
        });
    });
});

// 🔹 Preguntas DERMER
document.querySelectorAll('.faq-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        item.classList.toggle('active');
    });
});
