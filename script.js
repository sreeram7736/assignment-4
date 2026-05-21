document.addEventListener('DOMContentLoaded', () => {
    const addBtns = document.querySelectorAll('.add-item-btn');
    const cartList = document.getElementById('cart-items-list');
    const emptyMsg = document.getElementById('empty-cart-msg');
    const totalPriceEl = document.getElementById('total-price');
    const bookingForm = document.getElementById('booking-form');
    const submitBtn = document.querySelector('.submit-btn');

    let cart = [];

    function updateCartUI() {
        if (cart.length === 0) {
            cartList.innerHTML = '';
            cartList.appendChild(emptyMsg);
            emptyMsg.style.display = 'flex';
            totalPriceEl.textContent = '₹ 0';
            submitBtn.classList.remove('active');
            return;
        }

        emptyMsg.style.display = 'none';
        cartList.innerHTML = '';

        let total = 0;
        cart.forEach((item, index) => {
            total += item.price;

            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.innerHTML = `
                <span class="item-no">${index + 1}.</span>
                <span class="item-name">${item.name}</span>
                <span class="item-price">₹${item.price.toFixed(2)}</span>
                <button class="remove-btn" data-index="${index}"><i class="fa-solid fa-xmark"></i></button>
            `;

            cartList.appendChild(row);
        });

        totalPriceEl.textContent = `₹ ${total.toFixed(2)}`;
        submitBtn.classList.add('active');
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                cart.splice(idx, 1);
                updateCartUI();
            });
        });
    }
    addBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));

            cart.push({ name, price });
            updateCartUI();
        });
    });
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (cart.length === 0) {
            alert("Please add some services to the cart before booking.");
            return;
        }
        alert("Your booking has been received successfully!");
        cart = [];
        updateCartUI();
        bookingForm.reset();
    });

    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Thank you for subscribing to our newsletter!");
            newsletterForm.reset();
        });
    }
});
