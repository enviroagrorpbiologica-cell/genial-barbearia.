document.addEventListener('DOMContentLoaded', () => {
    initializeDates();
    initializeTimeSlots();

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});

function initializeDates() {
    const dateSelect = document.getElementById('date');
    const today = new Date();

    // Generate next 14 days, skipping Sunday(0) and Monday(1)
    let count = 0;
    let current = new Date(today);

    while (count < 14) {
        // 0 = Dom, 1 = Seg, 2 = Ter, ... 6 = Sab
        const dayOfWeek = current.getDay();

        // Barber is open Tue(2) to Sat(6)
        if (dayOfWeek >= 2 && dayOfWeek <= 6) {
            const option = document.createElement('option');

            // Format: "Terça, 15/12"
            const dayName = current.toLocaleDateString('pt-BR', { weekday: 'long' });
            const dateStr = current.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

            // Allow Today if it's within business hours? Just simplify to "Next available days"
            option.value = dateStr;
            option.textContent = `${capitalize(dayName)} - ${dateStr}`;

            dateSelect.appendChild(option);
            count++;
        }
        current.setDate(current.getDate() + 1);
    }
}

function initializeTimeSlots() {
    const timeSelect = document.getElementById('time');
    const startHour = 8;
    const endHour = 19;

    // 30 min slots
    for (let h = startHour; h < endHour; h++) {
        const hourStr = h.toString().padStart(2, '0');

        // :00
        let option1 = document.createElement('option');
        option1.value = `${hourStr}:00`;
        option1.textContent = `${hourStr}:00`;
        timeSelect.appendChild(option1);

        // :30
        let option2 = document.createElement('option');
        option2.value = `${hourStr}:30`;
        option2.textContent = `${hourStr}:30`;
        timeSelect.appendChild(option2);
    }
}

function handleBooking(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').options[document.getElementById('date').selectedIndex].text;
    const time = document.getElementById('time').value;

    if (!name || !service || !time) {
        alert('Por favor, preencha todos os campos.');
        return;
    }

    // Format message for WhatsApp
    // (11) 967605355
    const phoneNumber = '5511967605355';
    const message = `Olá, gostaria de agendar um horário na Genial Barbearia!%0A%0A*Nome:* ${name}%0A*Serviço:* ${service}%0A*Data:* ${date}%0A*Horário:* ${time}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

    // Open in new tab
    window.open(whatsappUrl, '_blank');
}

function selectService(serviceName) {
    // Select the service in the dropdown
    const select = document.getElementById('service');
    select.value = serviceName;

    // Scroll to booking section
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });

    // Optional: Flash the form or input to indicate selection
    select.style.borderColor = '#D4AF37';
    setTimeout(() => {
        select.style.borderColor = 'rgba(255,255,255,0.1)';
    }, 1000);
}

function orderProduct(productName) {
    const phoneNumber = '5511967605355';
    const message = `Olá, tenho interesse no produto: *${productName}*. Ainda tem disponível?`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

function capitalize(str) {
    return str.replace(/^\w/, c => c.toUpperCase());
}
