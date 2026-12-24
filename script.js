let selectedTripType = "Tag iyo Soo Noqosho";
let activeDiscount = 0; // Qiimo-dhimista haddii qofku gujiyo Offers

// 1. In aan la dooran karin taariikh tagtay (Maanta wixii ka dambeeya keliya)
const dateInput = document.getElementById('departDate');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// 2. Furidda iyo xiridda Menu-ga Mobile-ka
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('show');
}

// 3. Beddelidda Nooca Safarka (Tag iyo Soo Noqosho / Hal Dhinac)
function selectTrip(button, type) {
    document.querySelectorAll('.trip-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    selectedTripType = type;
}

// 4. Marka la gujiyo badhamada kaararka Qiimo-dhimista (Offers)
document.querySelectorAll('.btn-offer').forEach((btn, index) => {
    btn.addEventListener('click', function() {
        const toSelect = document.getElementById('toCity');
        if (index === 0) { // U Duul Dubai (25% off)
            toSelect.value = "Dubai (DXB)";
            activeDiscount = 0.25;
        } else if (index === 1) { // Muqdisho ilaa Nairobi
            toSelect.value = "Nairobi (NBO)";
            activeDiscount = 0.10;
        } else if (index === 2) { // Dalxiiska Istanbul (20% off)
            toSelect.value = "Istanbul (IST)";
            activeDiscount = 0.20;
        }
    });
});

// 5. Marka la gudbiyo foomka tigidhka (Submit)
document.getElementById('flightForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const fromCity = document.getElementById('fromCity').value;
    const toSelect = document.getElementById('toCity');
    const toCity = toSelect.value;
    const basePrice = parseFloat(toSelect.options[toSelect.selectedIndex].getAttribute('data-price'));
    const departDate = document.getElementById('departDate').value;
    const passengerMultiplier = parseFloat(document.getElementById('passengers').value);
    const passengerText = document.getElementById('passengers').options[document.getElementById('passengers').selectedIndex].text;
    
    // Xogta Rakaabka (haddii ay ku jiraan foomkaaga)
    const nameInput = document.getElementById('passengerName');
    const passportInput = document.getElementById('passportNum');
    const paymentInput = document.getElementById('paymentMethod');

    const passengerName = nameInput ? nameInput.value : "Macmiilka Somali Airlines";
    const passportNum = passportInput ? passportInput.value.toUpperCase() : "N/A";
    const paymentMethod = paymentInput ? paymentInput.value : "EVC Plus";

    // Xisaabinta Qiimaha
    let totalPrice = basePrice * passengerMultiplier;
    if (selectedTripType === "Hal Dhinac Keliya") {
        totalPrice = totalPrice * 0.65;
    }
    if (activeDiscount > 0) {
        totalPrice = totalPrice - (totalPrice * activeDiscount);
    }

    // Sameynta Lambarka Tigidhka iyo Kursiga
    const bookingRef = "SA-" + Math.floor(100000 + Math.random() * 900000);
    const seatNumber = Math.floor(1 + Math.random() * 32) + ["A", "B", "C", "D"][Math.floor(Math.random() * 4)];

    // Soo bandhigidda Tigidhka
    const detailsHTML = `
        <p><strong>Magaca Rakaabka:</strong> ${passengerName}</p>
        <p><strong>Baasaboorka:</strong> ${passportNum}</p>
        <p><strong>Lambarka Tigidhka:</strong> <span style="color:#4189DD; font-weight:700;">${bookingRef}</span></p>
        <p><strong>Kursiga (Seat):</strong> ${seatNumber}</p>
        <p><strong>Duulimaadka:</strong> ${fromCity} ✈️ ${toCity}</p>
        <p><strong>Taariikhda:</strong> ${departDate} (${selectedTripType})</p>
        <p><strong>Rakaabka:</strong> ${passengerText}</p>
        <p><strong>Lacag Bixinta:</strong> ${paymentMethod} — <strong style="color:#10B981;">$${totalPrice.toFixed(2)}</strong></p>
        ${activeDiscount > 0 ? `<p style="color:#F5A623; font-size:0.85rem;">* Waxaa lagu daray ${(activeDiscount * 100)}% qiimo-dhimis ah!</p>` : ''}
    `;

    document.getElementById('ticketDetails').innerHTML = detailsHTML;
    document.getElementById('ticketModal').style.display = 'flex';
    
    // Dib u dejinta qiimo-dhimista dalabka xiga
    activeDiscount = 0;
});

// Xiridda sanduuqa tigidhka
function closeModal() {
    document.getElementById('ticketModal').style.display = 'none';
}