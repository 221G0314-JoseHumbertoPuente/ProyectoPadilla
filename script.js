// El código JavaScript permanece igual que en tu versión original
const products = [
    // 🥗 ENTRADAS INTERNACIONALES
    {
        id: 1,
        name: "Bruschetta 🇮🇹",
        price: 12.50,
        category: "entradas",
        description: "Pan tostado con aceite de oliva, ajo, jitomate picado y albahaca fresca.",
        image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=300&h=200&fit=crop"
    },
    {
        id: 2,
        name: "Spring Rolls 🇨🇳🇻🇳",
        price: 14.00,
        category: "entradas",
        description: "Rollos de papel de arroz rellenos de verduras, carne o camarones, servidos con salsa agridulce.",
        image: "https://mymorningmocha.com/wp-content/uploads/2023/11/vegetable-spring-rolls-recipe.jpg"
    },
    {
        id: 3,
        name: "Ceviche 🇵🇪",
        price: 16.50,
        category: "entradas",
        description: "Pescado crudo marinado en jugo de limón con cebolla morada, cilantro y ají.",
        image: "https://www.themediterraneandish.com/wp-content/uploads/2023/04/TMD-Shrimp-Ceviche-WEB-11.jpg"
    },
    {
        id: 4,
        name: "Falafel 🇱🇧",
        price: 13.00,
        category: "entradas",
        description: "Croquetas fritas de garbanzo y especias, servidas con pan pita o salsa tahini.",
        image: "https://static01.nyt.com/images/2013/10/23/dining/23JPFLEX2/23JPFLEX2-superJumbo.jpg"
    },
    {
        id: 5,
        name: "Samosas 🇮🇳",
        price: 11.50,
        category: "entradas",
        description: "Empanadillas fritas rellenas de papa, chícharos y especias.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop"
    },
    {
        id: 6,
        name: "Empanadas 🇪🇸",
        price: 12.00,
        category: "entradas",
        description: "Masa rellena de carne, pollo o queso, horneada o frita.",
        image: "https://www.lavanguardia.com/uploads/2022/04/25/6266b2721f8fe.jpeg"
    },
    {
        id: 7,
        name: "Gyozas 🇯🇵",
        price: 14.50,
        category: "entradas",
        description: "Dumplings rellenos de cerdo o vegetales, cocidos al vapor y luego dorados.",
        image: "https://th.bing.com/th/id/R.c47e0719856cc21d8c7283f86e3536c7?rik=t9ithEFCJUk%2fsQ&pid=ImgRaw&r=0"
    },
    {
        id: 8,
        name: "Tostones 🇩🇴",
        price: 5.00,
        category: "entradas",
        description: "Rodajas de plátano verde fritas y crujientes, con un toque de sal.",
        image: "https://cdn.tasteatlas.com/images/dishes/24b79f565fed40fcb7cdd521825ee5b5.jpg?mw=1300"
    },
    {
        id: 9,
        name: "Arepas 🇻🇪",
        price: 8.00,
        category: "entradas",
        description: "Deliciosas tortitas de maíz doradas por fuera y suaves por dentro.",
        image: "https://www.annarecetasfaciles.com/files/arepas-colombianas-scaled.jpg"
    },
    {
        id: 10,
        name: "Caprese Salad 🇮🇹",
        price: 15.00,
        category: "entradas",
        description: "Rebanadas de jitomate, mozzarella fresca y albahaca, rociadas con aceite de oliva.",
        image: "https://www.thespruceeats.com/thmb/2pjgFA7_nbZtlXr68BECvf6fO48=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/caprese-salad-tomato-salad-2217097-hero-03-75a0b89b30aa4a52b10fe4fdd9abfeb5.jpg"
    },
    {
        id: 11,
        name: "Ensalada griega 🇬🇷",
        price: 7.50,
        category: "entradas",
        description: "Fresca mezcla de vegetales, queso feta y aceitunas con aceite de oliva.",
        image: "https://milrecetas.net/wp-content/uploads/2015/10/Ensalada-Griega-receta-1-scaled.jpg"
    },
    {
        id: 12,
        name: "Quesadillas 🇲🇽",
        price: 14.15,
        category: "entradas",
        description: "Tortillas doraditas, rellenas de queso fundido con jamon, acompañadas con salsa.",
        image: "https://img.freepik.com/fotos-premium/quesadilla-mexicana-sincronizada-jamon-queso-derretido-salsa-pico-gallo-comida-mexicana_636935-1109.jpg?w=2000"
    },

    // 🍝 PLATOS FUERTES INTERNACIONALES
    {
        id: 13,
        name: "Pizza Margherita 🇮🇹",
        price: 18.50,
        category: "platos-fuertes",
        description: "Base de masa con jitomate, mozzarella y albahaca, símbolo de la gastronomía italiana.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop"
    },
    {
        id: 14,
        name: "Sushi 🇯🇵",
        price: 24.00,
        category: "platos-fuertes",
        description: "Arroz avinagrado con pescado crudo o cocido, vegetales y algas nori.",
        image: "https://cdn.pixabay.com/photo/2017/10/15/11/41/sushi-2853382_1280.jpg"
    },
    {
        id: 15,
        name: "Paella 🇪🇸",
        price: 26.50,
        category: "platos-fuertes",
        description: "Arroz con mariscos, pollo, azafrán y verduras, típico de Valencia.",
        image: "https://i.pinimg.com/originals/21/3f/89/213f89c1c2d48b6c940a9c7a54009a4b.jpg"
    },
    {
        id: 16,
        name: "Hamburguesa 🇺🇸",
        price: 16.00,
        category: "platos-fuertes",
        description: "Carne de res a la parrilla entre pan con lechuga, jitomate y queso.",
        image: "https://img.hogar.mapfre.es/wp-content/uploads/2018/09/hamburguesa-sencilla.jpg"
    },
    {
        id: 17,
        name: "Curry de Pollo 🇮🇳",
        price: 19.50,
        category: "platos-fuertes",
        description: "Pollo cocido en una mezcla de especias, tomate y crema de coco.",
        image: "https://i.blogs.es/9ea7a4/pollo_curry-copia/1024_2000.jpg"
    },
    {
        id: 18,
        name: "Tacos al pastor 🇲🇽",
        price: 15.50,
        category: "platos-fuertes",
        description: "Tortillas con carne marinada en achiote, piña, cebolla y cilantro.",
        image: "https://th.bing.com/th/id/R.cbe7570855a830cfc398d239b5fca21e?rik=OnYU3lOsoE6jTw&riu=http%3a%2f%2fmilrecetas.net%2fwp-content%2fuploads%2f2016%2f09%2fTacos-al-pastor-3.jpg&ehk=3ylAYP%2fgLg2n6pPBPanu7ldoF9p%2fJcQXH7osJScmAm0%3d&risl=&pid=ImgRaw&r=0"
    },
    {
        id: 19,
        name: "Fish and Chips 🇬🇧",
        price: 20.00,
        category: "platos-fuertes",
        description: "Pescado empanizado acompañado de papas fritas y salsa tártara.",
        image: "https://thetennyfryer.com/wp-content/uploads/2021/03/methode_times_prod_web_bin_6e4e55c0-da3a-11e9-9cfd-b79996a387b0-scaled.jpg"
    },
    {
        id: 20,
        name: "Pad Thai 🇹🇭",
        price: 18.00,
        category: "platos-fuertes",
        description: "Fideos de arroz salteados con huevo, tofu, camarones, brotes de soya y cacahuate.",
        image: "https://img.taste.com.au/qmxhRlHp/taste/2016/11/pad-thai-16508-1.jpeg"
    },
    {
        id: 21,
        name: "Coq au vin 🇫🇷",
        price: 25.50,
        category: "platos-fuertes",
        description: "Pollo guisado con vino tinto, cebollas y champiñones.",
        image: "https://www.thespruceeats.com/thmb/nI64AxHWTiSFo9SnlyD6l_gJJkQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/coq-au-vin-bd2fe80274374c61bb824ac2d0378459.jpg"
    },
    {
        id: 22,
        name: "Feijoada 🇧🇷",
        price: 22.00,
        category: "platos-fuertes",
        description: "Guiso de frijoles negros con carne de cerdo y arroz, plato nacional brasileño.",
        image: "https://foodiemag.co.za/wp-content/uploads/2024/03/traditional-brazilian-feijoada-meal-with-black-beans-rice-collard-greens-oranges-wooden_996993-11614.jpg"
    },
    {
        id: 23,
        name: "Ratatouille 🇫🇷",
        price: 24.45,
        category: "platos-fuertes",
        description: "Guiso de verduras con tomate, calabacín, berenjena y hierbas.",
        image: "https://essenceeats.com/wp-content/uploads/2021/06/Ratatouille.jpg"
    },
    {
        id: 24,
        name: "Magret de Pato 🇫🇷",
        price: 32.00,
        category: "platos-fuertes",
        description: "Pechuga de pato con piel crujiente y carne jugosa, acompañada de salsa intensa.",
        image: "https://tse1.explicit.bing.net/th/id/OIP.VQrW0Xp9Ms7YmVYFgJwwWwHaHZ?rs=1&pid=ImgDetMain&o=7&rm=3"
    },

    // ☕ BEBIDAS INTERNACIONALES
    {
        id: 25,
        name: "Limoncello 🇮🇹",
        price: 8.50,
        category: "bebidas",
        description: "Licor dulce de limón, típico del sur de Italia.",
        image: "https://www.tuttogreen.it/wp-content/uploads/2016/10/shutterstock_275519900-1.jpg"
    },
    {
        id: 26,
        name: "Piña Colada 🇵🇷",
        price: 10.00,
        category: "bebidas",
        description: "Cóctel con ron, piña y crema de coco.",
        image: "https://boricuaguide.com/wp-content/uploads/2024/09/Pina-colada-Recipe.jpg"
    },
    {
        id: 27,
        name: "Té helado 🇺🇸",
        price: 5.50,
        category: "bebidas",
        description: "Té negro frío endulzado con limón o azúcar.",
        image: "https://cdn7.kiwilimon.com/recetaimagen/3613/18285.jpg"
    },
    {
        id: 28,
        name: "Batido de mango 🇮🇳",
        price: 7.00,
        category: "bebidas",
        description: "Bebida cremosa hecha con mango y yogur.",
        image: "https://recetasdecocina.elmundo.es/wp-content/uploads/2024/04/batido-de-mango-1024x683.jpg"
    },
    {
        id: 29,
        name: "Caipirinha 🇧🇷",
        price: 9.50,
        category: "bebidas",
        description: "Bebida con cachaça, limón, azúcar y hielo.",
        image: "https://www.comedera.com/wp-content/uploads/2022/04/caipirina.png"
    },
    {
        id: 30,
        name: "Café espresso 🇮🇹",
        price: 4.50,
        category: "bebidas",
        description: "Café concentrado, base de muchas bebidas.",
        image: "https://comohacercafe.com/wp-content/uploads/2020/03/espresso.jpeg"
    },
    {
        id: 31,
        name: "Té verde 🇯🇵",
        price: 5.00,
        category: "bebidas",
        description: "Infusión ligera rica en antioxidantes.",
        image: "https://www.65ymas.com/uploads/s1/16/49/43/bigstock-healthy-green-tea-cup-with-tea-15743465.jpeg"
    },
    {
        id: 32,
        name: "Café turco 🇹🇷",
        price: 6.00,
        category: "bebidas",
        description: "Café molido muy fino, hervido y sin filtrar.",
        image: "https://www.guiadasemana.com.br/contentFiles/image/2022/06/FEA/68626_shutterstock-1927926656.jpg"
    },
    {
        id: 33,
        name: "Chocolate caliente 🇲🇽",
        price: 6.50,
        category: "bebidas",
        description: "Bebida espesa con cacao y leche.",
        image: "https://st1.uvnimg.com/f5/5a/575bb15843ed90a2b06d4f3f16c3/iStock_000051552762_Medium.jpg"
    },
    {
        id: 34,
        name: "Mate 🇦🇷🇬",
        price: 7.50,
        category: "bebidas",
        description: "Infusión de yerba mate compartida en calabaza.",
        image: "https://es.pampadirect.com/product_images/uploaded_images/mate-argentino.jpg"
    },
    {
        id: 35,
        name: "Margarita 🇲🇽",
        price: 10.03,
        category: "bebidas",
        description: "Cóctel hecho de tequila mexicano, limón y licor triple sec.",
        image: "https://ik.imagekit.io/bhug69xts/original-margarita.png"
    },
    {
        id: 36,
        name: "Agua de Jamaica 🇦​​🇫​",
        price: 4.50,
        category: "bebidas",
        description: "Bebida refrescante elaborada con la infusión de flor de hibisco, de sabor agridulce.",
        image: "https://www.losvinos.com.ar/wp-content/uploads/2020/09/agua-de-jamaica.jpg"
    },

    // 🍰 POSTRES INTERNACIONALES
    {
        id: 37,
        name: "Tiramisú 🇮🇹",
        price: 9.50,
        category: "postres",
        description: "Capas de bizcocho, café y crema de mascarpone espolvoreado con cacao.",
        image: "https://static01.nyt.com/images/2017/04/05/dining/05COOKING-TIRAMISU1/05COOKING-TIRAMISU1-videoSixteenByNineJumbo1600.jpg"
    },
    {
        id: 38,
        name: "Crème Brûlée 🇫🇷",
        price: 10.50,
        category: "postres",
        description: "Crema dulce con una capa de azúcar caramelizado encima.",
        image: "https://canalcocina.es/medias/images/M1-R5-Creme-Brulee.jpg"
    },
    {
        id: 39,
        name: "Cheesecake 🇺🇸",
        price: 11.00,
        category: "postres",
        description: "Pastel cremoso de queso sobre base de galleta.",
        image: "https://ichef.bbci.co.uk/food/ic/food_16x9_1600/recipes/new_york_cheesecake_20451_16x9.jpg"
    },
    {
        id: 40,
        name: "Baklava 🇹🇷",
        price: 8.50,
        category: "postres",
        description: "Hojaldre relleno de nueces y miel, horneado y bañado en almíbar.",
        image: "https://static.solopostres.com/uploads/2021/04/Baklava.jpg"
    },
    {
        id: 41,
        name: "Churros 🇲🇽",
        price: 7.50,
        category: "postres",
        description: "Crujientes bastones de masa frita con azúcar y canela, servidos calientes.",
        image: "https://lilluna.com/wp-content/uploads/2020/04/churros-resize-10.jpg"
    },
    {
        id: 42,
        name: "Gelato 🇮🇹",
        price: 8.00,
        category: "postres",
        description: "Helado artesanal más denso y cremoso que el tradicional.",
        image: "https://amazingfoodanddrink.com/wp-content/uploads/2024/06/Traditional-Italian-Gelato-featured.webp"
    },
    {
        id: 43,
        name: "Mochi 🇯🇵",
        price: 9.00,
        category: "postres",
        description: "Dulce de arroz glutinoso con relleno de pasta de frijol o helado.",
        image: "https://bing.com/th?id=OSK.1ae45dff17a267386f62b26165faa7d1"
    },
    {
        id: 44,
        name: "Apple Pie 🇺🇸",
        price: 10.00,
        category: "postres",
        description: "Tarta de manzana horneada con canela y azúcar.",
        image: "https://images.ctfassets.net/3s5io6mnxfqz/CNXz6YGnSO7JwEhivvy7U/29530e00586123ecb537eb966ec29f42/image1.jpg"
    },
    {
        id: 45,
        name: "Pavlova 🇦🇺🇸",
        price: 11.50,
        category: "postres",
        description: "Merengue crujiente con frutas y crema batida.",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=200&fit=crop"
    },
    {
        id: 46,
        name: "Pastel Tres Leches 🇲🇽",
        price: 9.00,
        category: "postres",
        description: "Bizcocho empapado en mezcla de leche evaporada, condensada y crema.",
        image: "https://www.allrecipes.com/thmb/Cb0wYk4WlCtmxOIav1ZJuB9d5cE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/221907-Pastel-de-Tres-Leches_Melissa-Goff_5014610_original-4x3-1-1381d72b98a64f9b814e16e41575435a.jpg"
    },
    {
        id: 47,
        name: "Pastel Red Velvet 🇺🇸",
        price: 19.44,
        category: "postres",
        description: "Bizcocho de cacao y color rojo intenso, con betún cremoso de queso.",
        image: "https://assets.elgourmet.com/wp-content/uploads/2021/10/shutterstock_1999720376-e1681420280318.jpg"
    },
    {
        id: 48,
        name: "Brownie 🇺🇸",
        price: 8.50,
        category: "postres",
        description: "Cuadrado de intenso chocolate, denso y húmedo por dentro, con capa crujiente por fuera y nueces.",
        image: "https://tse3.mm.bing.net/th/id/OIP.mLhsuXAcdKcC_iEOwvkmLQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"
    }
];

// Categorías
const categories = [
    { id: "entradas", name: "🥗 Entradas"},
    { id: "platos-fuertes", name: "🍝 Platos Fuertes"},
    { id: "bebidas", name: "☕ Bebidas"},
    { id: "postres", name: "🍰 Postres"}
];

// Credenciales de administrador
const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "cocina123"
};

// Estado de la aplicación
let currentOrder = [];
let currentCategory = "entradas";
let activeOrders = JSON.parse(localStorage.getItem('restaurantActiveOrders')) || [];
let completedOrders = JSON.parse(localStorage.getItem('restaurantCompletedOrders')) || [];
let orderCounter = parseInt(localStorage.getItem('restaurantOrderCounter')) || 1;

// Elementos DOM
const categoriesPanel = document.querySelector('.categories-panel');
const productsPanel = document.querySelector('.products-panel');
const orderContent = document.querySelector('.order-content');
const totalAmount = document.getElementById('total-amount');
const orderCount = document.getElementById('order-count');
const sendKitchenBtn = document.getElementById('send-kitchen');
const clearOrderBtn = document.getElementById('clear-order');
const navButtons = document.querySelectorAll('.nav-btn');
const views = document.querySelectorAll('.view');
let tableNumberInput = document.getElementById('table-number');
let orderNotesInput = document.getElementById('order-notes');
const activeOrdersContainer = document.getElementById('active-orders');
const completedOrdersContainer = document.getElementById('completed-orders');
const currentTimeElement = document.getElementById('current-time');
const kitchenAccessBtn = document.getElementById('kitchen-access-btn');
const loginContainer = document.getElementById('login-container');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('login-btn');
const cancelLoginBtn = document.getElementById('cancel-login');

// Inicializar la aplicación
function init() {
    renderCategories();
    renderProducts();
    updateOrder();
    updateCurrentTime();
    setupEventListeners();

    // Actualizar la hora cada segundo
    setInterval(updateCurrentTime, 1000);
}

// Renderizar categorías
function renderCategories() {
    categoriesPanel.innerHTML = '';

    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = `category-btn ${category.id === currentCategory ? 'active' : ''}`;
        button.innerHTML = `
                    <i class="fas ${category.icon}"></i>
                    ${category.name}
                `;
        button.dataset.category = category.id;
        categoriesPanel.appendChild(button);
    });
}

// Renderizar productos
function renderProducts() {
    productsPanel.innerHTML = '';

    const filteredProducts = products.filter(product => product.category === currentCategory);

    if (filteredProducts.length === 0) {
        productsPanel.innerHTML = '<div class="empty-order">No hay productos en esta categoría</div>';
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card fade-in';
        card.dataset.id = product.id;

        card.innerHTML = `
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}" onerror="this.style.opacity='0'">
                    </div>
                    <div class="product-name">${product.name}</div>
                    <div class="product-description">${product.description}</div>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                `;

        productsPanel.appendChild(card);
    });
}

// Actualizar pedido actual
function updateOrder() {
    const emptyOrderElement = orderContent.querySelector('.empty-order');
    const orderItemsContainer = orderContent.querySelector('.order-items-container');

    // Actualizar contador de productos
    const totalItems = currentOrder.reduce((sum, item) => sum + item.quantity, 0);
    orderCount.textContent = totalItems;

    // Si no hay elementos en el pedido, mostrar mensaje vacío
    if (currentOrder.length === 0) {
        if (!emptyOrderElement) {
            orderContent.innerHTML = `
                        <div class="table-info">
                            <label for="table-number"><i class="fas fa-chair"></i> Mesa:</label>
                            <input type="number" id="table-number" class="table-input" min="1" max="20" value="1">
                        </div>
                        <label for="order-notes"><i class="fas fa-sticky-note"></i> Notas:</label>
                        <textarea id="order-notes" class="notes-input" placeholder="Especificaciones, alergias, etc."></textarea>
                        <div class="empty-order">No hay productos en el pedido</div>
                    `;
        }
        totalAmount.textContent = '0.00';
        return;
    }

    // Si hay elementos, crear la lista de pedidos
    let total = 0;
    let orderItemsHTML = '<div class="order-items-container">';

    currentOrder.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        orderItemsHTML += `
                    <div class="order-item">
                        <div class="order-item-info">
                            <div class="order-item-name">${item.name}</div>
                            <div class="order-item-quantity">
                                <i class="fas fa-box"></i>
                                Cantidad: ${item.quantity}
                            </div>
                        </div>
                        <div class="order-item-price">$${subtotal.toFixed(2)}</div>
                    </div>
                `;
    });

    orderItemsHTML += '</div>';

    orderContent.innerHTML = `
                <div class="table-info">
                    <label for="table-number"><i class="fas fa-chair"></i> Mesa:</label>
                    <input type="number" id="table-number" class="table-input" min="1" max="20" value="${tableNumberInput ? tableNumberInput.value : 1}">
                </div>
                <label for="order-notes"><i class="fas fa-sticky-note"></i> Notas:</label>
                <textarea id="order-notes" class="notes-input" placeholder="Especificaciones, alergias, etc.">${orderNotesInput ? orderNotesInput.value : ''}</textarea>
                ${orderItemsHTML}
            `;

    totalAmount.textContent = total.toFixed(2);

    // Reasignar event listeners a los inputs
    tableNumberInput = document.getElementById('table-number');
    orderNotesInput = document.getElementById('order-notes');
}

// Actualizar vistas de cocina
function updateKitchenViews() {
    // Limpiar contenedores
    activeOrdersContainer.innerHTML = '';
    completedOrdersContainer.innerHTML = '';

    // Mostrar pedidos activos
    if (activeOrders.length === 0) {
        activeOrdersContainer.innerHTML = '<div class="empty-order">No hay pedidos activos</div>';
    } else {
        activeOrders.forEach(order => {
            const orderCard = createOrderCard(order, false);
            activeOrdersContainer.appendChild(orderCard);
        });
    }

    // Mostrar pedidos completados
    if (completedOrders.length === 0) {
        completedOrdersContainer.innerHTML = '<div class="empty-order">No hay pedidos completados</div>';
    } else {
        completedOrders.forEach(order => {
            const orderCard = createOrderCard(order, true);
            completedOrdersContainer.appendChild(orderCard);
        });
    }
}

// Crear tarjeta de pedido para la cocina
function createOrderCard(order, isCompleted) {
    const orderCard = document.createElement('div');
    orderCard.className = `order-card ${isCompleted ? 'completed' : ''} fade-in`;
    orderCard.dataset.id = order.id;

    let itemsHTML = '';
    order.items.forEach(item => {
        itemsHTML += `
                    <div class="order-item-kitchen">
                        <div>${item.quantity}x ${item.name}</div>
                        <div>$${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                `;
    });

    const orderDate = new Date(order.timestamp);
    const formattedTime = `${orderDate.getHours().toString().padStart(2, '0')}:${orderDate.getMinutes().toString().padStart(2, '0')}`;

    orderCard.innerHTML = `
                <div class="order-header-info">
                    <div class="order-id">
                        <i class="fas fa-receipt"></i>
                        #${order.id} - Mesa ${order.table}
                    </div>
                    <div class="order-time">
                        <i class="far fa-clock"></i>
                        ${formattedTime}
                    </div>
                </div>
                <div class="order-items">
                    ${itemsHTML}
                </div>
                ${order.notes ? `<div style="margin-top: 8px; font-size: 0.8rem;"><strong><i class="fas fa-sticky-note"></i> Notas:</strong> ${order.notes}</div>` : ''}
                <div class="order-total" style="margin-top: 8px; font-weight: 600; font-size: 0.9rem;">
                    <i class="fas fa-dollar-sign"></i> Total: $${order.total.toFixed(2)}
                </div>
                ${!isCompleted ? `
                    <div class="order-actions-kitchen">
                        <button class="btn btn-success complete-order" data-id="${order.id}">
                            <i class="fas fa-check"></i>
                            Completar
                        </button>
                    </div>
                ` : `
                    <div class="order-actions-kitchen">
                        <button class="btn btn-danger delete-order" data-id="${order.id}">
                            <i class="fas fa-trash"></i>
                            Eliminar
                        </button>
                    </div>
                `}
            `;

    return orderCard;
}

// Configurar event listeners
function setupEventListeners() {
    // Navegación entre vistas
    document.querySelector('[data-view="order-view"]').addEventListener('click', () => {
        switchView('order-view');
        document.querySelector('[data-view="order-view"]').classList.add('active');
        document.getElementById('kitchen-access-btn').classList.remove('active');
    });

    // Acceso a cocina con autenticación
    kitchenAccessBtn.addEventListener('click', () => {
        showLoginModal();
    });

    // Selección de categorías
    categoriesPanel.addEventListener('click', (e) => {
        if (e.target.classList.contains('category-btn') || e.target.closest('.category-btn')) {
            const categoryBtn = e.target.classList.contains('category-btn') ? e.target : e.target.closest('.category-btn');
            currentCategory = categoryBtn.dataset.category;
            renderCategories();
            renderProducts();
        }
    });

    // Selección de productos
    productsPanel.addEventListener('click', (e) => {
        const productCard = e.target.closest('.product-card');
        if (productCard) {
            const productId = parseInt(productCard.dataset.id);
            addProductToOrder(productId);
        }
    });

    // Botón enviar a cocina
    sendKitchenBtn.addEventListener('click', () => {
        if (currentOrder.length === 0) {
            alert('No hay productos en el pedido');
            return;
        }

        if (!tableNumberInput.value || parseInt(tableNumberInput.value) < 1) {
            alert('Por favor ingrese un número de mesa válido');
            return;
        }

        sendOrderToKitchen();
    });

    // Botón limpiar pedido
    clearOrderBtn.addEventListener('click', () => {
        if (currentOrder.length === 0) return;

        if (confirm('¿Está seguro de que desea limpiar el pedido actual?')) {
            currentOrder = [];
            updateOrder();
        }
    });

    // Delegación de eventos para botones en la vista de cocina
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('complete-order') || e.target.closest('.complete-order')) {
            const completeBtn = e.target.classList.contains('complete-order') ? e.target : e.target.closest('.complete-order');
            const orderId = parseInt(completeBtn.dataset.id);
            completeOrder(orderId);
        }

        if (e.target.classList.contains('delete-order') || e.target.closest('.delete-order')) {
            const deleteBtn = e.target.classList.contains('delete-order') ? e.target : e.target.closest('.delete-order');
            const orderId = parseInt(deleteBtn.dataset.id);
            deleteOrder(orderId);
        }
    });

    // Autenticación
    loginBtn.addEventListener('click', authenticate);
    cancelLoginBtn.addEventListener('click', hideLoginModal);

    // Permitir login con Enter
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            authenticate();
        }
    });

    // Prevenir envío del formulario de login
    document.getElementById('login-form-element').addEventListener('submit', function(e) {
        e.preventDefault();
        authenticate();
    });
}

// Cambiar vista
function switchView(viewId) {
    views.forEach(view => {
        view.classList.remove('active');
    });

    document.getElementById(viewId).classList.add('active');
}

// Mostrar modal de login
function showLoginModal() {
    loginContainer.classList.remove('hidden');
    usernameInput.focus();
}

// Ocultar modal de login
function hideLoginModal() {
    loginContainer.classList.add('hidden');
    usernameInput.value = '';
    passwordInput.value = '';
}

// Autenticar usuario
function authenticate() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        hideLoginModal();
        switchView('kitchen-view');
        updateKitchenViews();
        document.querySelector('[data-view="order-view"]').classList.remove('active');
        kitchenAccessBtn.classList.add('active');
        alert('✅ Ingreso concedido.\nBienvenido al modo cocina.');
    } else {
        alert('❌ Credenciales incorrectas.\nPor favor intente nuevamente.');
        passwordInput.value = '';
        passwordInput.focus();
    }
}

// Agregar producto al pedido
function addProductToOrder(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = currentOrder.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        currentOrder.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    updateOrder();
}

// Enviar pedido a cocina
function sendOrderToKitchen() {
    const total = parseFloat(totalAmount.textContent);
    const tableNumber = parseInt(tableNumberInput.value);
    const notes = orderNotesInput.value;

    // Crear objeto de pedido
    const order = {
        id: orderCounter,
        table: tableNumber,
        items: [...currentOrder],
        total: total,
        notes: notes,
        timestamp: new Date().toISOString()
    };

    // Agregar a pedidos activos
    activeOrders.push(order);

    // Guardar en localStorage
    localStorage.setItem('restaurantActiveOrders', JSON.stringify(activeOrders));
    localStorage.setItem('restaurantOrderCounter', (orderCounter + 1).toString());

    // Incrementar contador
    orderCounter++;

    // Limpiar pedido actual
    currentOrder = [];
    updateOrder();

    // Mostrar confirmación
    alert(`✅ Pedido #${order.id} enviado a cocina para la mesa ${tableNumber}`);
}

// Completar pedido (mover de activos a completados)
function completeOrder(orderId) {
    const orderIndex = activeOrders.findIndex(order => order.id === orderId);

    if (orderIndex !== -1) {
        const completedOrder = activeOrders.splice(orderIndex, 1)[0];
        completedOrders.push(completedOrder);

        // Guardar cambios en localStorage
        localStorage.setItem('restaurantActiveOrders', JSON.stringify(activeOrders));
        localStorage.setItem('restaurantCompletedOrders', JSON.stringify(completedOrders));

        // Si no hay pedidos activos ni completados, reiniciar el contador
        if (activeOrders.length === 0 && completedOrders.length === 0) {
            orderCounter = 1;
            localStorage.setItem('restaurantOrderCounter', orderCounter.toString());
        }

        // Actualizar vista
        updateKitchenViews();

        alert(`✅ Pedido #${orderId} marcado como completado`);
    }
}

// Eliminar pedido completado
function deleteOrder(orderId) {
    if (confirm('¿Está seguro de que desea eliminar este pedido completado?\nEsta acción no se puede deshacer.')) {
        const orderIndex = completedOrders.findIndex(order => order.id === orderId);

        if (orderIndex !== -1) {
            completedOrders.splice(orderIndex, 1);

            // Guardar cambios en localStorage
            localStorage.setItem('restaurantCompletedOrders', JSON.stringify(completedOrders));

            // Si no hay pedidos activos ni completados, reiniciar el contador
            if (activeOrders.length === 0 && completedOrders.length === 0) {
                orderCounter = 1;
                localStorage.setItem('restaurantOrderCounter', orderCounter.toString());
            }

            // Actualizar vista
            updateKitchenViews();

            alert(`🗑️ Pedido #${orderId} eliminado correctamente`);
        }
    }
}

// Actualizar la hora actual
function updateCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    currentTimeElement.textContent = timeString;
}

// Inicializar la aplicación cuando se carga la página
document.addEventListener('DOMContentLoaded', init);