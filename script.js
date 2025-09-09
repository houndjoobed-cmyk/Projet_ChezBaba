// ==========================================
// VARIABLES GLOBALES
// ==========================================
let cartCount = 3; // Nombre d'articles dans le panier
let searchHistory = []; // Historique des recherches

// ==========================================
// FONCTION DE RECHERCHE
// ==========================================
function searchProducts() {
    const searchBar = document.querySelector('.search-bar');
    const searchTerm = searchBar.value.trim();
    
    if (searchTerm) {
        // Ajouter à l'historique
        if (!searchHistory.includes(searchTerm)) {
            searchHistory.push(searchTerm);
        }
        
        // Animation de recherche
        animateSearch();
        
        // Simuler une recherche (à remplacer plus tard)
        console.log(`🔍 Recherche pour: "${searchTerm}"`);
        alert(`Recherche pour: "${searchTerm}"\n(Fonctionnalité à implémenter plus tard)`);
        
        // Vider la barre après recherche
        searchBar.value = '';
    } else {
        // Secouer la barre si vide
        shakeSearchBar();
        alert('Veuillez saisir un terme de recherche');
    }
}

// ==========================================
// ANIMATIONS
// ==========================================
function animateSearch() {
    const searchBtn = document.querySelector('.search-btn');
    searchBtn.style.transform = 'translateY(-50%) rotate(360deg) scale(1.2)';
    
    setTimeout(() => {
        searchBtn.style.transform = 'translateY(-50%) scale(1)';
    }, 300);
}

function shakeSearchBar() {
    const searchBar = document.querySelector('.search-bar');
    searchBar.style.animation = 'shake 0.5s ease-in-out';
    
    setTimeout(() => {
        searchBar.style.animation = '';
    }, 500);
}

// Animation de secousse
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// ==========================================
// GESTION DU PANIER
// ==========================================
function updateCartCount(newCount) {
    cartCount = newCount;
    const cartBadge = document.querySelector('.cart-badge');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
        
        // Animation du badge
        cartBadge.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartBadge.style.transform = 'scale(1)';
        }, 200);
    }
}

function addToCart() {
    updateCartCount(cartCount + 1);
    console.log(`🛒 Article ajouté au panier. Total: ${cartCount}`);
}

function removeFromCart() {
    if (cartCount > 0) {
        updateCartCount(cartCount - 1);
        console.log(`🗑️ Article retiré du panier. Total: ${cartCount}`);
    }
}

// ==========================================
// EVENT LISTENERS
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎉 MarketPlace JavaScript chargé !');
    
    // RECHERCHE AVEC ENTRÉE
    const searchBar = document.querySelector('.search-bar');
    if (searchBar) {
        searchBar.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });

        // Effet de focus sur la barre de recherche
        searchBar.addEventListener('focus', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        searchBar.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
        });
    }

    // ANIMATION AU SURVOL DES LIENS
    const navLinks = document.querySelectorAll('.nav-link, .category-link');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // GESTION DES CLICS SUR LE PANIER
    const cartLink = document.querySelector('.nav-link:has(.fa-shopping-cart)');
    if (cartLink) {
        cartLink.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('🛒 Ouverture du panier');
            alert(`Votre panier contient ${cartCount} article(s)\n(Page panier à créer)`);
        });
    }

    // GESTION DES FAVORIS
    const favLink = document.querySelector('.nav-link:has(.fa-heart)');
    if (favLink) {
        favLink.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('❤️ Ouverture des favoris');
            alert('Page des favoris\n(À créer plus tard)');
        });
    }

    // GESTION DE LA CONNEXION
    const loginLink = document.querySelector('.nav-link:has(.fa-user)');
    if (loginLink) {
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('👤 Ouverture connexion');
            alert('Page de connexion\n(À créer plus tard)');
        });
    }

    // GESTION DES CATÉGORIES
    const categoryLinks = document.querySelectorAll('.category-link');
    categoryLinks.forEach((link, index) => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const categoryName = this.textContent;
            console.log(`📂 Catégorie sélectionnée: ${categoryName}`);
            alert(`Catégorie: ${categoryName}\n(Page catégorie à créer)`);
        });
    });
});

// ==========================================
// FONCTIONS UTILITAIRES
// ==========================================
function toggleFavorite(productId) {
    console.log(`❤️ Toggle favori pour le produit ${productId}`);
    // À implémenter plus tard
}

function showNotification(message, type = 'info') {
    // Créer une notification moderne
    const notification = document.createElement('div');
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007bff'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-weight: 500;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animation de sortie
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==========================================
// DONNÉES TEMPORAIRES POUR LES TESTS
// ==========================================
const tempProducts = [
    { id: 1, name: 'Collier artisanal', price: 25.99, category: 'bijoux' },
    { id: 2, name: 'Vase en céramique', price: 45.00, category: 'maison' },
    { id: 3, name: 'T-shirt vintage', price: 18.50, category: 'vetements' }
];

console.log('📦 Produits temporaires chargés:', tempProducts);
// ==========================================
// VARIABLES PRODUITS
// ==========================================
let favoriteProducts = [];
let currentFilter = 'all';
let loadedProducts = 6;

// Données des produits
const productsData = [
    {
        id: 1,
        name: 'Collier Bohème Doré',
        artist: 'Marie Artisan',
        category: 'bijoux',
        price: 35.99,
        oldPrice: 42.99,
        rating: 5,
        reviews: 24,
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&w=400&q=80',
        badge: 'new'
    },
    {
        id: 2,
        name: 'Vase en Céramique Artisanale',
        artist: 'Atelier Terre',
        category: 'deco',
        price: 67.50,
        rating: 4.5,
        reviews: 156,
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&w=400&q=80',
        badge: 'bestseller'
    },
    {
        id: 3,
        name: 'Sac à Main Cuir Vintage',
        artist: 'Cuir & Style',
        category: 'mode',
        price: 125.00,
        rating: 4,
        reviews: 89,
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&w=400&q=80'
    },
    {
        id: 4,
        name: 'Tableau Abstrait "Océan"',
        artist: 'Julie Peint',
        category: 'art',
        price: 89.99,
        rating: 5,
        reviews: 12,
        image: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&w=400&q=80',
        badge: 'limited'
    },
    {
        id: 5,
        name: 'Bracelet Argent Gravé',
        artist: 'Argent & Cie',
        category: 'bijoux',
        price: 54.99,
        oldPrice: 64.99,
        rating: 4.5,
        reviews: 67,
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&w=400&q=80'
    },
    {
        id: 6,
        name: 'Coussin Brodé Main',
        artist: 'Broderie d\'Art',
        category: 'deco',
        price: 28.50,
        rating: 4,
        reviews: 33,
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&w=400&q=80'
    }
];

// ==========================================
// FONCTIONS FILTRES
// ==========================================
function initProductFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Supprimer active de tous les boutons
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Ajouter active au bouton cliqué
            this.classList.add('active');
            
            // Récupérer le filtre
            const filter = this.getAttribute('data-filter');
            currentFilter = filter;
            
            // Appliquer le filtre
            filterProducts(filter);
            
            console.log(`🔍 Filtre appliqué: ${filter}`);
        });
    });
}

function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
            card.style.display = 'none';
        }
    });
    
    // Animation des cartes visibles
    setTimeout(() => {
        const visibleCards = document.querySelectorAll('.product-card[style*="block"]');
        visibleCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }, 10);
}

// ==========================================
// FONCTIONS FAVORIS
// ==========================================
function toggleFavorite(productId) {
    const heartBtn = document.querySelector(`.product-card:nth-child(${productId}) .btn-favorite`);
    const heartIcon = heartBtn.querySelector('i');
    
    if (favoriteProducts.includes(productId)) {
        // Retirer des favoris
        favoriteProducts = favoriteProducts.filter(id => id !== productId);
        heartBtn.classList.remove('active');
        heartIcon.classList.remove('fas');
        heartIcon.classList.add('far');
        showNotification('Retiré des favoris', 'info');
        
        console.log(`💔 Produit ${productId} retiré des favoris`);
    } else {
        // Ajouter aux favoris
        favoriteProducts.push(productId);
        heartBtn.classList.add('active');
        heartIcon.classList.remove('far');
        heartIcon.classList.add('fas');
        showNotification('Ajouté aux favoris ❤️', 'success');
        
        console.log(`❤️ Produit ${productId} ajouté aux favoris`);
    }
    
    // Animation du bouton
    heartBtn.style.transform = 'scale(1.3)';
    setTimeout(() => {
        heartBtn.style.transform = 'scale(1)';
    }, 200);
    
    console.log('📋 Favoris actuels:', favoriteProducts);
}

// ==========================================
// FONCTIONS PANIER
// ==========================================
function addProductToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    
    if (product) {
        // Mettre à jour le compteur du panier
        updateCartCount(cartCount + 1);
        
        // Animation du bouton
        const addBtn = document.querySelector(`.product-card:nth-child(${productId}) .btn-add-cart`);
        addBtn.style.transform = 'scale(0.95)';
        addBtn.innerHTML = '<i class="fas fa-check"></i> Ajouté !';
        addBtn.style.background = '#28a745';
        
        setTimeout(() => {
            addBtn.style.transform = 'scale(1)';
            addBtn.innerHTML = '<i class="fas fa-shopping-cart"></i> Ajouter au panier';
            addBtn.style.background = 'linear-gradient(45deg, #F56500, #ff8533)';
        }, 1500);
        
        showNotification(`${product.name} ajouté au panier!`, 'success');
        console.log(`🛒 ${product.name} ajouté au panier`);
    }
}

// ==========================================
// FONCTIONS APERÇU
// ==========================================
function quickView(productId) {
    const product = productsData.find(p => p.id === productId);
    
    if (product) {
        // Créer la modal d'aperçu rapide
        createQuickViewModal(product);
        console.log(`👁️ Aperçu rapide du produit: ${product.name}`);
    }
}

function createQuickViewModal(product) {
    // Créer la modal
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeQuickView()"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="closeQuickView()">
                <i class="fas fa-times"></i>
            </button>
            <div class="modal-product">
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-info">
                    <h3>${product.name}</h3>
                    <p class="modal-artist">Par <span>${product.artist}</span></p>
                    <div class="modal-rating">
                        ${generateStars(product.rating)}
                        <span>(${product.reviews} avis)</span>
                    </div>
                    <div class="modal-price">
                        <span class="price">${product.price.toFixed(2)} €</span>
                        ${product.oldPrice ? `<span class="old-price">${product.oldPrice.toFixed(2)} €</span>` : ''}
                    </div>
                    <p class="modal-description">
                        Une création unique et artisanale qui apportera une touche d'originalité à votre quotidien. 
                        Fabriqué avec soin et passion par nos artisans partenaires.
                    </p>
                    <div class="modal-buttons">
                        <button class="btn-modal-cart" onclick="addProductToCart(${product.id}); closeQuickView();">
                            <i class="fas fa-shopping-cart"></i>
                            Ajouter au panier
                        </button>
                        <button class="btn-modal-favorite" onclick="toggleFavorite(${product.id})">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animation d'ouverture
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
    }, 10);
}

function closeQuickView() {
    const modal = document.querySelector('.quick-view-modal');
    if (modal) {
        modal.style.opacity = '0';
        modal.querySelector('.modal-content').style.transform = 'scale(0.8)';
        setTimeout(() => modal.remove(), 300);
    }
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.floor(rating) + 1 && rating % 1 !== 0) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return `<div class="stars">${stars}</div>`;
}

// ==========================================
// FONCTION CHARGER PLUS
// ==========================================
function loadMoreProducts() {
    const loadMoreBtn = document.querySelector('.btn-load-more');
    
    // Animation du bouton
    loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Chargement...';
    loadMoreBtn.disabled = true;
    
    // Simuler le chargement
    setTimeout(() => {
        showNotification('Plus de produits chargés!', 'success');
        loadMoreBtn.innerHTML = '<i class="fas fa-plus"></i> Voir plus de produits';
        loadMoreBtn.disabled = false;
        
        console.log('📦 Plus de produits chargés');
    }, 1500);
}

// ==========================================
// INITIALISATION PRODUITS
// ==========================================
function initProducts() {
    initProductFilters();
    
    // Animation au scroll pour les cards
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });
    
    console.log('🛍️ Section produits initialisée');
}

// Ajouter les styles CSS pour la modal dans le head
function addQuickViewStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .quick-view-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }
        
        .modal-content {
            background: white;
            border-radius: 15px;
            max-width: 800px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            transform: scale(0.8);
            transition: transform 0.3s ease;
        }
        
        .modal-close {
            position: absolute;
            top: 15px;
            right: 15px;
            background: none;
            border: none;
            font-size: 20px;
            cursor: pointer;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: background 0.3s ease;
        }
        
        .modal-close:hover {
            background: #f5f5f5;
        }
        
        .modal-product {
            display: flex;
            padding: 30px;
            gap: 30px;
        }
        
        .modal-image {
            flex: 1;
        }
        
        .modal-image img {
            width: 100%;
            height: 300px;
            object-fit: cover;
            border-radius: 10px;
        }
        
        .modal-info {
            flex: 1;
        }
        
        .modal-info h3 {
            font-size: 1.8rem;
            margin-bottom: 10px;
            color: #222;
        }
        
        .modal-artist {
            color: #666;
            margin-bottom: 15px;
        }
        
        .modal-artist span {
            color: #F56500;
            font-weight: 500;
        }
        
        .modal-rating {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 20px;
        }
        
        .modal-rating .stars {
            color: #ffc107;
        }
        
        .modal-price {
            margin-bottom: 20px;
        }
        
        .modal-price .price {
            font-size: 1.8rem;
            font-weight: 700;
            color: #F56500;
        }
        
        .modal-price .old-price {
            color: #999;
            text-decoration: line-through;
            margin-left: 10px;
        }
        
        .modal-description {
            color: #666;
            line-height: 1.6;
            margin-bottom: 30px;
        }
        
        .modal-buttons {
            display: flex;
            gap: 15px;
        }
        
        .btn-modal-cart {
            flex: 1;
            background: linear-gradient(45deg, #F56500, #ff8533);
            border: none;
            color: white;
            padding: 12px 20px;
            border-radius: 25px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            transition: all 0.3s ease;
        }
        
        .btn-modal-cart:hover {
            background: linear-gradient(45deg, #e55a00, #f56500);
            transform: translateY(-2px);
        }
        
        .btn-modal-favorite {
            background: white;
            border: 2px solid #F56500;
            color: #F56500;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        }
        
        .btn-modal-favorite:hover {
            background: #F56500;
            color: white;
        }
        
        @media (max-width: 768px) {
            .modal-product {
                flex-direction: column;
                padding: 20px;
                gap: 20px;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialiser au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Ajouter les autres initialisations existantes...
    
    // Ajouter l'initialisation des produits
    if (document.querySelector('.products-section')) {
        initProducts();
        addQuickViewStyles();
    }
});
// ==========================================
// FONCTIONS NEWSLETTER
// ==========================================
function subscribeNewsletter(event) {
    event.preventDefault();
    
    const form = event.target;
    const emailInput = form.querySelector('.newsletter-input');
    const submitBtn = form.querySelector('.newsletter-btn');
    const email = emailInput.value.trim();
    
    if (email) {
        // Animation du bouton
        const originalContent = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Inscription...';
        submitBtn.disabled = true;
        
        // Simuler l'inscription
        setTimeout(() => {
            showNotification(`Merci ! Vous êtes maintenant abonné avec ${email}`, 'success');
            emailInput.value = '';
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Inscrit !';
            submitBtn.style.background = '#28a745';
            
            // Remettre le bouton normal après 2 secondes
            setTimeout(() => {
                submitBtn.innerHTML = originalContent;
                submitBtn.style.background = 'white';
                submitBtn.disabled = false;
            }, 2000);
            
            console.log(`📧 Newsletter: ${email} inscrit`);
        }, 1500);
    }
}

// ==========================================
// BOUTON RETOUR EN HAUT
// ==========================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTopBtn');
    
    // Afficher/masquer le bouton selon le scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
}

function scrollToTop() {
    // Animation smooth pour remonter en haut
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    
    console.log('⬆️ Retour en haut de page');
}

// ==========================================
// GESTION DES LIENS FOOTER
// ==========================================
function initFooterLinks() {
    const footerLinks = document.querySelectorAll('.footer-link, .legal-link');
    
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkText = this.textContent;
            showNotification(`Page "${linkText}" en cours de développement`, 'info');
            console.log(`🔗 Lien footer cliqué: ${linkText}`);
        });
    });
}

// ==========================================
// GESTION DES RÉSEAUX SOCIAUX
// ==========================================
function initSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Identifier le réseau social par l'icône
            const icon = this.querySelector('i');
            let socialName = 'Réseau social';
            
            if (icon.classList.contains('fa-facebook-f')) socialName = 'Facebook';
            else if (icon.classList.contains('fa-instagram')) socialName = 'Instagram';
            else if (icon.classList.contains('fa-twitter')) socialName = 'Twitter';
            else if (icon.classList.contains('fa-pinterest')) socialName = 'Pinterest';
            else if (icon.classList.contains('fa-youtube')) socialName = 'YouTube';
            
            // Animation du bouton
            this.style.transform = 'translateY(-2px) scale(1.1)';
            setTimeout(() => {
                this.style.transform = 'translateY(-2px)';
            }, 200);
            
            showNotification(`Redirection vers ${socialName}...`, 'info');
            console.log(`📱 Réseau social: ${socialName}`);
        });
    });
}

// ==========================================
// GESTION DES MÉTHODES DE PAIEMENT
// ==========================================
function initPaymentMethods() {
    const paymentIcons = document.querySelectorAll('.payment-methods i');
    
    paymentIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            let paymentName = 'Méthode de paiement';
            
            if (this.classList.contains('fa-cc-visa')) paymentName = 'Visa';
            else if (this.classList.contains('fa-cc-mastercard')) paymentName = 'Mastercard';
            else if (this.classList.contains('fa-cc-paypal')) paymentName = 'PayPal';
            else if (this.classList.contains('fa-cc-apple-pay')) paymentName = 'Apple Pay';
            else if (this.classList.contains('fa-google-pay')) paymentName = 'Google Pay';
            
            // Animation
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
            
            showNotification(`${paymentName} accepté pour vos achats`, 'info');
            console.log(`💳 Paiement: ${paymentName}`);
        });
    });
}

// ==========================================
// ANIMATION AU SCROLL POUR LE FOOTER
// ==========================================
function initFooterAnimations() {
    const footerElements = document.querySelectorAll('.footer-brand, .footer-links, .footer-contact');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    footerElements.forEach((element, index) => {
        // Style initial pour l'animation
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        observer.observe(element);
    });
}

// ==========================================
// STATISTIQUES SIMULÉES
// ==========================================
function displayFooterStats() {
    // Simuler des statistiques en temps réel
    const stats = {
        products: Math.floor(Math.random() * 1000) + 50000,
        creators: Math.floor(Math.random() * 500) + 10000,
        orders: Math.floor(Math.random() * 100) + 500000
    };
    
    console.log('📊 Statistiques MarketPlace:');
    console.log(`   💼 ${stats.products.toLocaleString()} produits`);
    console.log(`   👨‍🎨 ${stats.creators.toLocaleString()} créateurs`);
    console.log(`   📦 ${stats.orders.toLocaleString()} commandes`);
}

// ==========================================
// EASTER EGG - KONAMI CODE
// ==========================================
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA


function initKonamiCode() {
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.keyCode);
        
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.length === konamiSequence.length) {
            if (konamiCode.every((key, index) => key === konamiSequence[index])) {
                activateEasterEgg();
                konamiCode = [];
            }
        }
    });
}

function activateEasterEgg() {
    // Animation spéciale
    document.body.style.animation = 'rainbow 2s infinite';
    
    // Ajouter l'animation rainbow
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    showNotification('🌈 Code Konami activé ! Easter Egg débloqué !', 'success');
    
    setTimeout(() => {
        document.body.style.animation = '';
        style.remove();
    }, 4000);
    
    console.log('🥚 Easter Egg: Konami Code activé !');
}

// ==========================================
// INITIALISATION FOOTER
// ==========================================
function initFooter() {
    initBackToTop();
    initFooterLinks();
    initSocialLinks();
    initPaymentMethods();
    initFooterAnimations();
    initKonamiCode();
    displayFooterStats();
    
    console.log('🦶 Footer initialisé avec succès');
}
// ==========================================
// NAVIGATION ENTRE SECTIONS
// ==========================================

// Fonction pour afficher la page produit
function showProductPage(productId) {
    // Masquer la page d'accueil
    document.getElementById('homePage').style.display = 'none';
    document.querySelector('.products-section').style.display = 'none';
    
    // Afficher la page produit
    document.getElementById('productPage').style.display = 'block';
    
    // Remonter en haut de page
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Charger les données du produit
    loadProductData(productId);
    
    console.log(`📄 Affichage de la page produit ${productId}`);
}

// Fonction pour revenir à l'accueil
function showHomePage() {
    // Masquer la page produit
    document.getElementById('productPage').style.display = 'none';
    
    // Afficher la page d'accueil
    document.getElementById('homePage').style.display = 'block';
    document.querySelector('.products-section').style.display = 'block';
    
    // Remonter en haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    console.log('🏠 Retour à la page d\'accueil');
}

// Fonction pour afficher une catégorie
function showCategory(categoryName) {
    // Revenir d'abord à l'accueil
    showHomePage();
    
    // Appliquer le filtre
    setTimeout(() => {
        const filterBtn = document.querySelector(`[data-filter="${categoryName}"]`);
        if (filterBtn) {
            filterBtn.click();
        }
    }, 100);
}

// Charger les données du produit
function loadProductData(productId) {
    // Ici vous pouvez personnaliser selon le produit
    const productData = {
        1: {
            title: 'Collier Bohème Doré',
            artist: 'Marie Artisan',
            price: '35,99',
            oldPrice: '42,99',
            mainImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&w=800&q=80'
        },
        2: {
            title: 'Vase en Céramique Artisanale',
            artist: 'Atelier Terre',
            price: '67,50',
            mainImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&w=800&q=80'
        }
        // ... autres produits
    };
    
    const product = productData[productId];
    if (product) {
        // Mettre à jour le titre
        document.querySelector('.product-title-detail').textContent = product.title;
        document.querySelector('.product-artist-detail a').textContent = product.artist;
        document.querySelector('.current-price-detail').textContent = product.price + ' €';
        if (product.oldPrice) {
            document.querySelector('.old-price-detail').textContent = product.oldPrice + ' €';
        }
        document.getElementById('mainProductImage').src = product.mainImage;
    }
}
// ==========================================
// VARIABLES PAGE PRODUIT
// ==========================================
let currentProductImages = [
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&w=800&q=80',
    'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&w=800&q=80',
    'https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&w=800&q=80',
    'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?ixlib=rb-4.0.3&w=800&q=80'
];
let currentZoomIndex = 0;
let currentTab = 'description';
let selectedVariations = {
    length: '40cm',
    finish: 'dore'
};
let productQuantity = 1;

// ==========================================
// GALERIE D'IMAGES
// ==========================================
function changeMainImage(index) {
    const mainImg = document.getElementById('mainProductImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    // Mettre à jour l'image principale
    mainImg.src = currentProductImages[index];
    
    // Mettre à jour les classes actives des miniatures
    thumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
    
    // Sauvegarder l'index actuel pour le zoom
    currentZoomIndex = index;
    
    // Animation de l'image
    mainImg.style.opacity = '0';
    setTimeout(() => {
        mainImg.style.opacity = '1';
    }, 100);
    
    console.log(`🖼️ Image principale changée: ${index}`);
}

function openImageZoom() {
    const modal = document.getElementById('imageZoomModal');
    const zoomImg = document.getElementById('zoomImage');
    
    // Afficher la modal
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    // Charger l'image actuelle
    zoomImg.src = currentProductImages[currentZoomIndex];
    
    // Bloquer le scroll du body
    document.body.style.overflow = 'hidden';
    
    console.log('🔍 Zoom ouvert');
}

function closeImageZoom() {
    const modal = document.getElementById('imageZoomModal');
    
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
    
    // Débloquer le scroll
    document.body.style.overflow = 'auto';
    
    console.log('❌ Zoom fermé');
}

function previousZoomImage() {
    currentZoomIndex = (currentZoomIndex - 1 + currentProductImages.length) % currentProductImages.length;
    document.getElementById('zoomImage').src = currentProductImages[currentZoomIndex];
    
    // Mettre à jour aussi l'image principale
    changeMainImage(currentZoomIndex);
    
    console.log(`⬅️ Image précédente: ${currentZoomIndex}`);
}

function nextZoomImage() {
    currentZoomIndex = (currentZoomIndex + 1) % currentProductImages.length;
    document.getElementById('zoomImage').src = currentProductImages[currentZoomIndex];
    
    // Mettre à jour aussi l'image principale
    changeMainImage(currentZoomIndex);
    
    console.log(`➡️ Image suivante: ${currentZoomIndex}`);
}

// ==========================================
// SYSTÈME D'ONGLETS
// ==========================================
function initProductTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Supprimer les classes actives
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            // Ajouter les classes actives
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
            
            currentTab = targetTab;
            console.log(`📑 Onglet changé: ${targetTab}`);
        });
    });
}

// ==========================================
// VARIATIONS PRODUIT
// ==========================================
function initVariations() {
    const variationBtns = document.querySelectorAll('.variation-btn');
    
    variationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const group = this.closest('.variation-group');
            const groupBtns = group.querySelectorAll('.variation-btn');
            const variationType = group.querySelector('.variation-label').textContent.toLowerCase();
            const value = this.getAttribute('data-variation');
            
            // Supprimer active du groupe
            groupBtns.forEach(b => b.classList.remove('active'));
            
            // Ajouter active au bouton cliqué
            this.classList.add('active');
            
            // Sauvegarder la sélection
            selectedVariations[variationType] = value;
            
            // Mettre à jour le prix si nécessaire
            updatePriceBasedOnVariations();
            
            console.log(`⚙️ Variation sélectionnée: ${variationType} = ${value}`);
            console.log('📋 Variations actuelles:', selectedVariations);
        });
    });
}

function updatePriceBasedOnVariations() {
    const basePrice = 35.99;
    let additionalPrice = 0;
    
    // Calculer les suppléments
    if (selectedVariations.length === '45cm') additionalPrice += 5;
    if (selectedVariations.length === '50cm') additionalPrice += 8;
    if (selectedVariations.finish === 'rose') additionalPrice += 3;
    
    const newPrice = basePrice + additionalPrice;
    
    // Mettre à jour l'affichage du prix
    const priceElement = document.querySelector('.current-price-detail');
    if (priceElement) {
        priceElement.textContent = newPrice.toFixed(2) + ' €';
    }
    
    console.log(`💰 Prix mis à jour: ${newPrice.toFixed(2)}€`);
}

// ==========================================
// GESTION QUANTITÉ
// ==========================================
function changeQuantity(delta) {
    const quantityInput = document.getElementById('quantity');
    let newQuantity = parseInt(quantityInput.value) + delta;
    
    // Limites
    newQuantity = Math.max(1, Math.min(10, newQuantity));
    
    quantityInput.value = newQuantity;
    productQuantity = newQuantity;
    
    // Animation du champ
    quantityInput.style.transform = 'scale(1.05)';
    setTimeout(() => {
        quantityInput.style.transform = 'scale(1)';
    }, 150);
    
    console.log(`🔢 Quantité changée: ${newQuantity}`);
}

// ==========================================
// FONCTIONS D'ACHAT
// ==========================================
function addToCartDetail() {
    const btn = document.querySelector('.btn-add-to-cart-detail');
    const originalText = btn.innerHTML;
    
    // Animation du bouton
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Ajout...';
    btn.disabled = true;
    
    setTimeout(() => {
        // Mettre à jour le compteur global
        updateCartCount(cartCount + productQuantity);
        
        // Bouton succès
        btn.innerHTML = '<i class="fas fa-check"></i> Ajouté au panier !';
        btn.style.background = '#28a745';
        
        // Notification
        showNotification(`${productQuantity} article(s) ajouté(s) au panier !`, 'success');
        
        // Remettre normal après 2 secondes
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = 'linear-gradient(45deg, #F56500, #ff8533)';
            btn.disabled = false;
        }, 2000);
        
        console.log(`🛒 Ajouté au panier: ${productQuantity} × Collier Bohème`);
        console.log('📋 Variations:', selectedVariations);
    }, 1000);
}

function buyNowDetail() {
    const btn = document.querySelector('.btn-buy-now');
    const originalText = btn.innerHTML;
    
    // Animation
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirection...';
    btn.disabled = true;
    
    setTimeout(() => {
        showNotification('Redirection vers le checkout...', 'info');
        
        // Remettre normal
        btn.innerHTML = originalText;
        btn.disabled = false;
        
        console.log('⚡ Achat immédiat:', {
            quantity: productQuantity,
            variations: selectedVariations,
            price: document.querySelector('.current-price-detail').textContent
        });
    }, 1500);
}

// ==========================================
// FONCTIONS FAVORIS ET AVIS
// ==========================================
function toggleFavoriteDetail() {
    const btn = document.querySelector('.btn-favorite-detail');
    const icon = btn.querySelector('i');
    
    if (btn.classList.contains('active')) {
        // Retirer des favoris
        btn.classList.remove('active');
        icon.classList.remove('fas');
        icon.classList.add('far');
        showNotification('Retiré des favoris', 'info');
    } else {
        // Ajouter aux favoris
        btn.classList.add('active');
        icon.classList.remove('far');
        icon.classList.add('fas');
        showNotification('Ajouté aux favoris ❤️', 'success');
    }
    
    // Animation
    btn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 200);
    
    console.log('❤️ Favori toggleé');
}

function helpfulReview(reviewId) {
    const btn = event.target.closest('button');
    const currentCount = parseInt(btn.textContent.match(/\d+/)[0]);
    
    // Augmenter le compteur
    btn.innerHTML = `<i class="far fa-thumbs-up"></i> Utile (${currentCount + 1})`;
    
    // Animation
    btn.style.color = '#F56500';
    btn.style.borderColor = '#F56500';
    btn.disabled = true;
    
    showNotification('Merci pour votre avis !', 'success');
    console.log(`👍 Avis ${reviewId} marqué comme utile`);
}

// ==========================================
// NAVIGATION CLAVIER
// ==========================================
function initKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Navigation dans le zoom
        if (document.getElementById('imageZoomModal').style.display === 'flex') {
            if (e.key === 'Escape') {
                closeImageZoom();
            } else if (e.key === 'ArrowLeft') {
                previousZoomImage();
            } else if (e.key === 'ArrowRight') {
                nextZoomImage();
            }
        }
        
        // Navigation dans les onglets
        if (e.key === 'Tab' && e.ctrlKey) {
            e.preventDefault();
            const tabs = ['description', 'specifications', 'shipping', 'reviews'];
            const currentIndex = tabs.indexOf(currentTab);
            const nextIndex = (currentIndex + 1) % tabs.length;
            
            document.querySelector(`[data-tab="${tabs[nextIndex]}"]`).click();
        }
    });
}

// ==========================================
// ANIMATIONS AU SCROLL
// ==========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observer les éléments
    const elementsToObserve = document.querySelectorAll(
        '.product-features .feature-item, .tab-panel, .review-item, .product-card-small'
    );
    
    elementsToObserve.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// ==========================================
// GESTION RESPONSIVE
// ==========================================
function initResponsiveFeatures() {
    // Swipe sur mobile pour la galerie
    let startX = 0;
    let startY = 0;
    
    const mainImage = document.querySelector('.main-image');
    
    mainImage.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    mainImage.addEventListener('touchend', function(e) {
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        
        const diffX = startX - endX;
        const diffY = startY - endY;
        
        // Swipe horizontal uniquement
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            if (diffX > 0) {
                // Swipe left - image suivante
                const nextIndex = (currentZoomIndex + 1) % currentProductImages.length;
                changeMainImage(nextIndex);
            } else {
                // Swipe right - image précédente  
                const prevIndex = (currentZoomIndex - 1 + currentProductImages.length) % currentProductImages.length;
                changeMainImage(prevIndex);
            }
        }
    });
    
    console.log('📱 Fonctionnalités tactiles activées');
}

// ==========================================
// INITIALISATION PAGE PRODUIT
// ==========================================
function initProductPage() {
    console.log('📄 Initialisation de la page produit...');
    
    // Initialiser tous les composants
    initProductTabs();
    initVariations();
    initKeyboardNavigation();
    initScrollAnimations();
    initResponsiveFeatures();
    
    // Gestion des événements de quantité
    document.getElementById('quantity').addEventListener('change', function() {
        productQuantity = parseInt(this.value) || 1;
        this.value = productQuantity;
        console.log(`🔢 Quantité mise à jour: ${productQuantity}`);
    });
    
    // Fermeture du zoom avec Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.getElementById('imageZoomModal').style.display === 'flex') {
            closeImageZoom();
        }
    });
    
    // Clic sur les produits similaires
    const relatedProducts = document.querySelectorAll('.product-card-small');
    relatedProducts.forEach((card, index) => {
        card.addEventListener('click', function() {
            showNotification('Chargement du produit...', 'info');
            // Simuler le changement de produit
            setTimeout(() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 500);
            console.log(`🔄 Produit similaire sélectionné: ${index + 1}`);
        });
    });
    
    // Animation d'entrée de la page
    const productDetail = document.querySelector('.product-detail');
    if (productDetail) {
        productDetail.style.opacity = '0';
        productDetail.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            productDetail.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            productDetail.style.opacity = '1';
            productDetail.style.transform = 'translateY(0)';
        }, 200);
    }
    
    console.log('✅ Page produit initialisée avec succès !');
}

// ==========================================
// FONCTIONS UTILITAIRES SUPPLÉMENTAIRES
// ==========================================

// Chargement d'images en lazy loading
function loadImageLazy(imgElement, src) {
    const img = new Image();
    img.onload = function() {
        imgElement.style.opacity = '0.5';
        setTimeout(() => {
            imgElement.src = src;
            imgElement.style.opacity = '1';
        }, 200);
    };
    img.src = src;
}

// Partage sur les réseaux sociaux
function shareProduct(platform) {
    const url = window.location.href;
    const title = document.querySelector('.product-title-detail').textContent;
    const text = `Découvrez ce magnifique ${title} sur MarketPlace !`;
    
    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
            break;
        case 'pinterest':
            const imageUrl = document.getElementById('mainProductImage').src;
            shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(imageUrl)}&description=${encodeURIComponent(text)}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
        console.log(`📱 Partage sur ${platform}`);
    }
}

// Sauvegarde dans localStorage (si disponible)
function saveProductView(productId) {
    try {
        let viewedProducts = JSON.parse(localStorage.getItem('viewedProducts') || '[]');
        
        // Ajouter le produit s'il n'est pas déjà présent
        if (!viewedProducts.includes(productId)) {
            viewedProducts.unshift(productId);
            
            // Garder seulement les 10 derniers
            if (viewedProducts.length > 10) {
                viewedProducts = viewedProducts.slice(0, 10);
            }
            
            localStorage.setItem('viewedProducts', JSON.stringify(viewedProducts));
        }
    } catch (e) {
        console.log('💾 LocalStorage non disponible');
    }
}
// Ajouter à l'initialisation globale
document.addEventListener('DOMContentLoaded', function() {
    // ... autres initialisations existantes
    
    // Initialiser le footer
    if (document.querySelector('.footer')) {
        initFooter();
    }
});
// Initialisation de la page produit
if (document.querySelector('.product-page')) {
    initProductPage();
}