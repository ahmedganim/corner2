// قاعدة بيانات المنتجات (مسار الصور مباشر بدون مجلد images)
const products = [
    { 
        id: 1, 
        name:"Hypnotic Red Extreme", 
        price: 250, 
        image: "perfume1.jpg", 
        description: "عطر أنثوي شرقي دافئ، يجمع بين الفانيليا واللوز والكاكاو والبندق مع لمسات زهرية ناعمة ونغمات خشبية، ليمنح إحساساً بالفخامة والجاذبية." 
    },
    { 
        id: 2, 
        name: " Coco Extreme", 
        price: 180, 
        image: "perfume2.jpg",
        description: " افتتاحية حمضية من البرتقال واليوسفي والبرغموت وزهر البرتقال، مع قلب من الورد والزهور البيضاء، وقاعدة دافئة من الفانيلا والتبغ والباتشولي" 
    },
    { 
        id: 3, 
        name: "Le Beau Extreme ", 
        price: 120, 
        image: "perfume3.jpg",
        description: "مزيج من التونكا، خشب الصندل والعنبر، مع لمسات حلوة وفانيلا وجوز الهند ونفحات فاكهية ناعمة" 
    },
    { 
        id: 4, 
        name: " Good Girl Extreme", 
        price: 300, 
        image: "perfume4.jpg",
        description: "عطر أنثوي فاخر يجمع بين الحمضيات المنعشة واللوز والقهوة، مع قلب زهري ناعم من الياسمين والورد وزهر البرتقال، وقاعدة دافئة تمنح العطر لمسة جذابة وأنيقة" 
    },
    { 
        id: 5, 
        name: "  CI Passion", 
        price: 300, 
        image: "perfume5.jpg",
        description: "عطر أنثوي جذاب بلمسة فاكهية وزهرية، يمتاز بمزيج من الحمضيات والورد والفانيلا مع لمسات خشبية دافئة. ثبات جيد وفوحان جذاب، مناسب للاستخدام اليومي والمناسبات" 
    },
     { 
        id: 6, 
        name: "Dylan Purple  ", 
        price: 300, 
        image: "perfume6.jpg",
        description:"عطر أنثوي ناعم ومنعش، يجمع بين الحمضيات والفواكه والزهور مع لمسات من القرفة والعنبر والمسك. يتميز برائحة جذابة وثبات طويل، مناسب للاستخدام اليومي والمناسبات" 
    },
     { 
        id: 7, 
        name: "Aventus", 
        price: 300, 
        image: "perfume7.jpg",
        description: "عطر رجالي فاخر ومنعش، يجمع بين الفواكه والحمضيات مع لمسات خشبية وجلدية ومسك. يتميز بفوحان قوي وثبات طويل، مناسب للعمل والمناسبات" 
    },
      { 
        id: 8, 
        name: "Aventus", 
        price: 300, 
        image: "perfume8.jpg",
        description: "عطر شرقي دافئ وفاخر، يجمع بين الشوكولاتة والبنفسج والفانيلا مع لمسات خشبية وعنبرية ومسك. يتميز بثبات طويل وفوحان جذاب، مناسب للمناسبات والأجواء الباردة" 
    },
];

let cart = JSON.parse(localStorage.getItem('corner_premium_cart')) || [];

// تعريف المتغيرات من HTML
const grid = document.getElementById('products-grid');
const badgeDesktop = document.getElementById('badge-desktop');
const badgeMobile = document.getElementById('badge-mobile');
const cartItemsContainer = document.getElementById('cart-items');
const totalPriceEl = document.getElementById('total-price');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');

// عناصر نافذة الدفع
const checkoutModal = document.getElementById('checkout-modal');
const stepSelection = document.getElementById('step-selection');
const formDelivery = document.getElementById('form-delivery');
const formCard = document.getElementById('form-card');
const successMessage = document.getElementById('success-message');
const modalTitle = document.getElementById('modal-title');

// عناصر نافذة تفاصيل المنتج
const productModal = document.getElementById('product-modal');
const detailImg = document.getElementById('detail-img');
const detailTitle = document.getElementById('detail-title');
const detailPrice = document.getElementById('detail-price');
const detailDesc = document.getElementById('detail-desc');
const detailAddBtn = document.getElementById('detail-add-btn');

// عناصر نافذة الصورة المكبرة (Lightbox)
const lightboxOverlay = document.getElementById('lightbox-overlay');
const lightboxImg = document.getElementById('lightbox-img');

// 1. عرض المنتجات في واجهة المتجر
function renderProducts() {
    grid.innerHTML = '';
    products.forEach((product, index) => {
        // إضافة تأخير حركي متدرج للعناصر
        const delay = index * 0.1;
        grid.innerHTML += `
            <div class="product-card" style="animation-delay: ${delay}s">
                <div class="product-img-wrapper">
                    <!-- الضغط على الصورة يفتحها بحجم كامل -->
                    <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" onclick="openLightbox('${product.image}')">
                    <button class="add-btn" onclick="addToCart(${product.id}, '${product.name}')">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
                <div class="product-info">
                    <!-- الضغط على الاسم يفتح التفاصيل -->
                    <h3 class="product-title" onclick="openProductModal(${product.id})">${product.name}</h3>
                    <p class="product-price">${product.price} $</p>
                </div>
            </div>`;
    });
}

// 2. التحكم بنافذة عرض الصورة (Lightbox)
function openLightbox(imgSrc) {
    lightboxImg.src = imgSrc;
    lightboxOverlay.classList.add('active');
}

function closeLightbox() {
    lightboxOverlay.classList.remove('active');
}

// 3. التحكم بنافذة تفاصيل المنتج
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    
    // جلب البيانات
    detailImg.src = product.image;
    detailTitle.innerText = product.name;
    detailPrice.innerText = product.price + " $";
    detailDesc.innerText = product.description;
    
    // تعيين زر الإضافة في النافذة
    detailAddBtn.onclick = function() {
        addToCart(product.id, product.name);
        closeProductModal();
    };

    productModal.classList.add('active');
}

function closeProductModal() {
    productModal.classList.remove('active');
}

// 4. التحكم بالسلة
function addToCart(id, name) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    updateCart();
    showToast(`تمت إضافة ${name} للسلة`);
}

function updateCart() {
    localStorage.setItem('corner_premium_cart', JSON.stringify(cart));
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    badgeDesktop.innerText = count;
    badgeMobile.innerText = count;
    
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    if(cart.length === 0) {
        cartItemsContainer.innerHTML = '<div style="text-align:center; padding: 40px 0;"><i class="fa-solid fa-cart-shopping" style="font-size: 40px; color:#333; margin-bottom:10px;"></i><p style="color:#888;">السلة فارغة</p></div>';
    } else {
        cart.forEach(item => {
            total += item.price * item.quantity;
            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <img src="${item.image}" class="cart-item-img" onclick="openLightbox('${item.image}')" style="cursor:pointer;">
                    <div class="cart-item-info">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <span class="cart-item-price">${item.price} $ <small style="color:#888; font-weight:normal;">x${item.quantity}</small></span>
                    </div>
                    <button class="delete-btn" onclick="removeFromCart(${item.id})">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>`;
        });
    }
    totalPriceEl.innerText = `${total} $`;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function openCart() { cartDrawer.classList.add('open'); cartOverlay.classList.add('active'); }
function closeCart() { cartDrawer.classList.remove('open'); cartOverlay.classList.remove('active'); }

document.getElementById('cart-btn-desktop').addEventListener('click', openCart);
document.getElementById('cart-btn-mobile').addEventListener('click', openCart);
document.getElementById('close-cart').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// 5. التحكم بنافذة الدفع
function openCheckoutModal() {
    if (cart.length === 0) {
        showToast("السلة فارغة! أضف منتجات أولاً.");
        return;
    }
    closeCart();
    stepSelection.style.display = 'block';
    formDelivery.style.display = 'none';
    formCard.style.display = 'none';
    successMessage.style.display = 'none';
    modalTitle.innerText = "طريقة الدفع";
    checkoutModal.classList.add('active');
}

function closeCheckoutModal() {
    checkoutModal.classList.remove('active');
}

function showForm(type) {
    stepSelection.style.display = 'none';
    if(type === 'delivery') {
        formDelivery.style.display = 'flex';
        modalTitle.innerText = "معلومات التوصيل السريع";
    } else if(type === 'card') {
        formCard.style.display = 'flex';
        modalTitle.innerText = "بيانات الدفع بالبطاقة";
    }
}

function submitOrder(event) {
    event.preventDefault(); 
    formDelivery.style.display = 'none';
    formCard.style.display = 'none';
    modalTitle.innerText = "اكتمل الطلب";
    successMessage.style.display = 'block';
    
    // تصفير السلة بعد نجاح الطلب
    cart = [];
    updateCart();
}

// 6. الإشعارات (Toast)
function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerHTML = `<i class="fa-solid fa-bell" style="margin-left: 8px;"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px) translateX(-50%)';
        toast.style.transition = 'all 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// 7. إغلاق النوافذ عند النقر خارجها
window.onclick = function(event) {
    if (event.target == checkoutModal) closeCheckoutModal();
    if (event.target == productModal) closeProductModal();
    if (event.target == lightboxOverlay) closeLightbox();
}

// التشغيل الأولي
renderProducts();
updateCart();