/* ==========================================================================
   Bethel Bible House - Core JavaScript Application Engine
   Single-Page Application (SPA) Controller, Router, & State Store
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. Seed Product Database
// --------------------------------------------------------------------------
const productsDb = [
    {
        id: 1,
        title: "KJV Deluxe Gift Bible",
        author: "Thomas Nelson Publishers",
        price: 1499.00,
        originalPrice: 1999.00,
        rating: 4.8,
        reviewsCount: 128,
        stock: 45,
        category: "Holy Bibles",
        tags: ["Bestseller", "Sale"],
        isbn: "978-0718076566",
        publisher: "Thomas Nelson",
        language: "English",
        pages: 1120,
        coverBg: "linear-gradient(135deg, #1E3A5F 0%, #0F1D30 100%)", // Navy Cover
        description: "An elegant, premium-quality King James Version Bible. Features beautiful gilded edges, two satin ribbon markers, and a supple black Leathersoft cover. Perfect for gift-giving, presentations, and personal study."
    },
    {
        id: 2,
        title: "ESV Study Bible",
        author: "Crossway Bibles",
        price: 3499.00,
        originalPrice: null,
        rating: 4.9,
        reviewsCount: 312,
        stock: 12,
        category: "Study Bibles",
        tags: ["Bestseller"],
        isbn: "978-1433502415",
        publisher: "Crossway",
        language: "English",
        pages: 2752,
        coverBg: "linear-gradient(135deg, #4A2E1B 0%, #28190E 100%)", // Deep Brown
        description: "The ESV Study Bible was created to help you understand the Bible in a deeper way. It features more than 25,000 study notes, 240 full-color maps, 80,000 cross-references, and 40 helpful articles on theology and biblical authority."
    },
    {
        id: 3,
        title: "The Jesus Storybook Bible",
        author: "Sally Lloyd-Jones",
        price: 599.00,
        originalPrice: 899.00,
        rating: 4.9,
        reviewsCount: 840,
        stock: 75,
        category: "Children's Bibles",
        tags: ["Bestseller", "Sale"],
        isbn: "978-0310708254",
        publisher: "Zonderkidz",
        language: "English",
        pages: 352,
        coverBg: "linear-gradient(135deg, #D4AF37 0%, #C9A227 100%)", // Golden Yellow
        description: "Every story whispers His name. The Jesus Storybook Bible tells the story beneath all the stories in the Bible, pointing children directly to Jesus as the center of God's great story of salvation."
    },
    {
        id: 4,
        title: "New Morning Mercies",
        author: "Paul David Tripp",
        price: 799.00,
        originalPrice: 999.00,
        rating: 4.8,
        reviewsCount: 205,
        stock: 30,
        category: "Devotionals",
        tags: ["New Arrival"],
        isbn: "978-1433541384",
        publisher: "Crossway",
        language: "English",
        pages: 384,
        coverBg: "linear-gradient(135deg, #2D5A27 0%, #173514 100%)", // Forest Green
        description: "A best-selling 365-day devotional that offers mornings full of encouragement and grace. Each day begins with a tweet-sized gospel truth followed by an inspiring, Bible-centered meditation."
    },
    {
        id: 5,
        title: "Mere Christianity",
        author: "C.S. Lewis",
        price: 499.00,
        originalPrice: 699.00,
        rating: 4.7,
        reviewsCount: 423,
        stock: 60,
        category: "Theology",
        tags: ["Bestseller"],
        isbn: "978-0060652920",
        publisher: "HarperOne",
        language: "English",
        pages: 227,
        coverBg: "linear-gradient(135deg, #5C2D91 0%, #391B5C 100%)", // Royal Purple
        description: "C.S. Lewis's legendary radio talks during WWII, compiled into a single masterpiece. He sets out to explain and defend the beliefs that have been common to all Christians at all times."
    },
    {
        id: 6,
        title: "The Purpose Driven Life",
        author: "Rick Warren",
        price: 599.00,
        originalPrice: null,
        rating: 4.6,
        reviewsCount: 155,
        stock: 22,
        category: "Christian Living",
        tags: [],
        isbn: "978-0310337508",
        publisher: "Zondervan",
        language: "English",
        pages: 368,
        coverBg: "linear-gradient(135deg, #A45A52 0%, #6E3B35 100%)", // Warm Crimson
        description: "A blueprint for Christian living in the 21st century. Discover God's five purposes for your life, and embark on a 42-day spiritual journey to find meaning, peace, and your eternal destiny."
    },
    {
        id: 7,
        title: "Knowing God",
        author: "J.I. Packer",
        price: 699.00,
        originalPrice: 899.00,
        rating: 4.8,
        reviewsCount: 96,
        stock: 15,
        category: "Theology",
        tags: ["Bestseller", "Sale"],
        isbn: "978-0830816507",
        publisher: "IVP Books",
        language: "English",
        pages: 286,
        coverBg: "linear-gradient(135deg, #1C355E 0%, #0F1F3B 100%)", // Dark Ocean Blue
        description: "A contemporary Christian classic. J.I. Packer's profound work points readers back to the foundational truth that knowing God is the ultimate purpose and joy of the human soul."
    },
    {
        id: 8,
        title: "Morning & Evening Devotional",
        author: "Charles H. Spurgeon",
        price: 1199.00,
        originalPrice: null,
        rating: 4.9,
        reviewsCount: 177,
        stock: 18,
        category: "Devotionals",
        tags: ["Bestseller"],
        isbn: "978-1598561128",
        publisher: "Hendrickson Publishers",
        language: "English",
        pages: 744,
        coverBg: "linear-gradient(135deg, #C9A227 0%, #8A6E16 100%)", // Golden Brown
        description: "Spurgeon's classic devotional containing twice-daily readings for every day of the year. Features complete scriptures referenced alongside Spurgeon's warm, pastoral meditations."
    },
    {
        id: 9,
        title: "NIV Beautiful Word Coloring Bible",
        author: "Zondervan",
        price: 1899.00,
        originalPrice: 2499.00,
        rating: 4.8,
        reviewsCount: 220,
        stock: 25,
        category: "Holy Bibles",
        tags: ["Sale"],
        isbn: "978-0310444268",
        publisher: "Zondervan",
        language: "English",
        pages: 1472,
        coverBg: "linear-gradient(135deg, #EC8B7A 0%, #D15A46 100%)", // Coral Red
        description: "With hundreds of verses illustrated in beautiful line art, the NIV Beautiful Word Coloring Bible is a sensory experience designed to help you reflect on scripture through creative meditation."
    },
    {
        id: 10,
        title: "The Action Bible (Comic Edition)",
        author: "Doug Mauss",
        price: 999.00,
        originalPrice: 1299.00,
        rating: 4.9,
        reviewsCount: 390,
        stock: 35,
        category: "Children's Bibles",
        tags: ["Bestseller", "New Arrival"],
        isbn: "978-0830779383",
        publisher: "David C Cook",
        language: "English",
        pages: 832,
        coverBg: "linear-gradient(135deg, #E65C00 0%, #F9D423 100%)", // Vibrant Orange-Gold
        description: "The Action Bible presents 230 fast-paced narratives in chronological order, making it easy to follow the Bible's historical flow. Dynamic comic book illustrations engage young readers like never before."
    },
    {
        id: 11,
        title: "Crazy Love",
        author: "Francis Chan",
        price: 449.00,
        originalPrice: 599.00,
        rating: 4.7,
        reviewsCount: 188,
        stock: 50,
        category: "Christian Living",
        tags: ["Sale"],
        isbn: "978-1434705945",
        publisher: "David C Cook",
        language: "English",
        pages: 224,
        coverBg: "linear-gradient(135deg, #6C7A89 0%, #4E5D6C 100%)", // Slate Grey
        description: "Chan asks: 'Have you ever wondered if we're missing it?' He challenges readers to think about the character of God's love and how we should respond to the Creator of the universe."
    },
    {
        id: 12,
        title: "Brass Communion Tray",
        author: "Kingdom Church Supplies",
        price: 4999.00,
        originalPrice: null,
        rating: 4.5,
        reviewsCount: 14,
        stock: 8,
        category: "Church Supplies",
        tags: [],
        isbn: "CS-BCT-40",
        publisher: "Kingdom Supplies",
        language: "N/A",
        pages: 0,
        coverBg: "linear-gradient(135deg, #E5A93B 0%, #D4AF37 100%)", // Solid Brass Gold
        description: "Heavy-duty brass-plated communion tray holding up to 40 standard glasses. Crafted with an easy-to-clean polished mirror finish. Built to last for years of reverent worship services."
    },
    {
        id: 13,
        title: "Worship Chords & Hymnal Guide",
        author: "Bethel Music Publishing",
        price: 799.00,
        originalPrice: 999.00,
        rating: 4.6,
        reviewsCount: 38,
        stock: 40,
        category: "Worship Resources",
        tags: ["New Arrival"],
        isbn: "978-1640608511",
        publisher: "Bethel Publishing",
        language: "English",
        pages: 180,
        coverBg: "linear-gradient(135deg, #1A1A1A 0%, #333333 100%)", // Matte Black
        description: "Chord sheets, lead sheets, and vocal arrangements for the 100 most popular contemporary worship songs and traditional hymns. Designed for worship leaders, pianists, and guitarists."
    },
    {
        id: 14,
        title: "Scripture Coffee Mug Set (4-Pack)",
        author: "Grace & Co. Gifts",
        price: 999.00,
        originalPrice: null,
        rating: 4.8,
        reviewsCount: 88,
        stock: 20,
        category: "Gifts",
        tags: ["Bestseller"],
        isbn: "G-MUG-SCRIPT",
        publisher: "Grace Gifts",
        language: "English",
        pages: 0,
        coverBg: "linear-gradient(135deg, #D5D6D2 0%, #A2B5CD 100%)", // Ceramic Teal-Grey
        description: "Set of 4 high-quality ceramic coffee mugs, each printed with an encouraging scripture: Psalm 23:1, Matthew 19:26, Proverbs 3:5, and Philippians 4:13. Dishwasher and microwave safe."
    },
    {
        id: 15,
        title: "Olive Wood Olive Branch Cross Bookmark",
        author: "Holy Land Handicrafts",
        price: 399.00,
        originalPrice: 499.00,
        rating: 4.9,
        reviewsCount: 74,
        stock: 120,
        category: "Gifts",
        tags: ["Sale"],
        isbn: "G-BOOK-WOOD",
        publisher: "Bethlehem Crafts",
        language: "N/A",
        pages: 0,
        coverBg: "linear-gradient(135deg, #D2B48C 0%, #8B5A2B 100%)", // Olive Wood Grain
        description: "Individually handcrafted in Bethlehem from genuine, sustainably sourced olive wood. Features a detailed carving of a cross and olive leaves, completed with a rustic leather tie."
    }
];

// --------------------------------------------------------------------------
// 2. Global State Management
// --------------------------------------------------------------------------
const State = {
    cart: JSON.parse(localStorage.getItem("bbh_cart")) || [],
    wishlist: JSON.parse(localStorage.getItem("bbh_wishlist")) || [],
    compareList: JSON.parse(localStorage.getItem("bbh_compare")) || [],
    recentlyViewed: JSON.parse(localStorage.getItem("bbh_recently_viewed")) || [],
    theme: localStorage.getItem("bbh_theme") || "light",
    session: JSON.parse(localStorage.getItem("bbh_session")) || { isLoggedIn: false, email: "" },
    appliedCoupon: JSON.parse(localStorage.getItem("bbh_coupon")) || null,
    orders: JSON.parse(localStorage.getItem("bbh_orders")) || [
        {
            orderId: "BBH-98431",
            date: "2026-07-15",
            status: "Delivered",
            total: 1898.00,
            items: [{ title: "KJV Deluxe Gift Bible", qty: 1 }, { title: "Olive Wood Olive Branch Cross Bookmark", qty: 1 }]
        }
    ],

    saveCart() {
        localStorage.setItem("bbh_cart", JSON.stringify(this.cart));
        updateCartBadges();
    },
    saveWishlist() {
        localStorage.setItem("bbh_wishlist", JSON.stringify(this.wishlist));
        updateWishlistBadges();
    },
    saveCompare() {
        localStorage.setItem("bbh_compare", JSON.stringify(this.compareList));
        updateCompareTray();
    },
    saveRecentlyViewed() {
        localStorage.setItem("bbh_recently_viewed", JSON.stringify(this.recentlyViewed));
    },
    saveSession() {
        localStorage.setItem("bbh_session", JSON.stringify(this.session));
    },
    saveOrders() {
        localStorage.setItem("bbh_orders", JSON.stringify(this.orders));
    },
    saveCoupon() {
        localStorage.setItem("bbh_coupon", JSON.stringify(this.appliedCoupon));
    }
};

// --------------------------------------------------------------------------
// 3. Application Router (Client-side Hash Router)
// --------------------------------------------------------------------------
const routes = {
    "home": renderHome,
    "shop": renderShop,
    "product-details": renderProductDetails,
    "cart": renderCart,
    "checkout": renderCheckout,
    "about": renderAbout,
    "contact": renderContact,
    "account": renderAccount,
    "order-tracking": renderOrderTracking,
    "blog": renderBlog,
    "events": renderEvents,
    "bulk-order": renderBulkOrder,
    "gift-cards": renderGiftCards,
    "shipping-policy": () => renderPolicy("Shipping Policy", "We ship our Bibles and resources wordwide. Orders over $50 qualify for free standard shipping. Orders are processed in 1-2 business days. Express shipping options are available at checkout."),
    "returns-policy": () => renderPolicy("Returns Policy", "We offer a 30-day hassle-free return policy. If you are not fully satisfied with your purchase, you can return Bibles and books in their original condition for a full refund or exchange. Custom engraved items are not returnable."),
    "privacy-policy": () => renderPolicy("Privacy & Cookie Policy", "At Bethel Bible House, we value your trust. We collect only necessary information to process orders and improve your shopping experience. We never sell or share your personal data with third parties."),
    "terms-conditions": () => renderPolicy("Terms & Conditions", "By purchasing from Bethel Bible House, you agree to our standard terms. All products are subject to availability. Prices may change without notice. We reserve the right to refuse orders that suspect bulk resale without permission.")
};

function router() {
    const hashInfo = parseHash(window.location.hash);
    const routeHandler = routes[hashInfo.route] || renderHome;
    
    // Page Transitions
    const appContent = document.getElementById("app-content");
    appContent.classList.remove("fade-in");
    void appContent.offsetWidth; // Trigger reflow
    appContent.classList.add("fade-in");
    
    // Set Active Nav Link
    document.querySelectorAll(".nav-item, .mobile-nav-item").forEach(el => {
        el.classList.remove("active");
        if (el.getAttribute("href") === `#${hashInfo.route}`) {
            el.classList.add("active");
        }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
    routeHandler(hashInfo.params);
}

function parseHash(hashString) {
    if (!hashString || hashString === "#") {
        return { route: "home", params: {} };
    }
    
    const cleanHash = hashString.substring(1);
    const queryIdx = cleanHash.indexOf("?");
    
    if (queryIdx === -1) {
        return { route: cleanHash, params: {} };
    }
    
    const route = cleanHash.substring(0, queryIdx);
    const queryString = cleanHash.substring(queryIdx + 1);
    const params = {};
    
    queryString.split("&").forEach(param => {
        const [key, value] = param.split("=");
        params[decodeURIComponent(key)] = decodeURIComponent(value || "");
    });
    
    return { route, params };
}

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", () => {
    initApp();
    router();
});

// --------------------------------------------------------------------------
// 4. App Initialization & Global Interactive Events
// --------------------------------------------------------------------------
function initApp() {
    // Theme Toggle
    const themeBtn = document.getElementById("theme-toggle");
    const darkIcon = document.querySelector(".toggle-icon-dark");
    const lightIcon = document.querySelector(".toggle-icon-light");
    
    if (State.theme === "dark") {
        document.body.classList.add("dark-theme");
        darkIcon.style.display = "none";
        lightIcon.style.display = "inline-block";
    }

    themeBtn.addEventListener("click", () => {
        if (document.body.classList.contains("dark-theme")) {
            document.body.classList.remove("dark-theme");
            darkIcon.style.display = "inline-block";
            lightIcon.style.display = "none";
            State.theme = "light";
        } else {
            document.body.classList.add("dark-theme");
            darkIcon.style.display = "none";
            lightIcon.style.display = "inline-block";
            State.theme = "dark";
        }
        localStorage.setItem("bbh_theme", State.theme);
        showToast("Theme toggled successfully!", "success");
    });

    // Sticky Nav Direction Observer
    let lastScroll = 0;
    const header = document.getElementById("main-header");
    window.addEventListener("scroll", () => {
        const currentScroll = window.pageYOffset;
        
        // Back to top visible trigger
        const backToTopBtn = document.getElementById("back-to-top-btn");
        if (currentScroll > 300) {
            backToTopBtn.classList.add("active");
        } else {
            backToTopBtn.classList.remove("active");
        }

        // Header slide up/down logic
        if (currentScroll <= 60) {
            header.classList.remove("scroll-up", "scroll-down");
            return;
        }
        if (currentScroll > lastScroll && !header.classList.contains("scroll-down")) {
            header.classList.remove("scroll-up");
            header.classList.add("scroll-down");
        } else if (currentScroll < lastScroll && header.classList.contains("scroll-down")) {
            header.classList.remove("scroll-down");
            header.classList.add("scroll-up");
        }
        lastScroll = currentScroll;
    });

    // Back to top trigger action
    document.getElementById("back-to-top-btn").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Drawers setup (Cart, Wishlist, Mobile menu)
    setupDrawer("cart-drawer-trigger", "cart-drawer", "cart-drawer-close", "cart-drawer-overlay");
    setupDrawer("wishlist-drawer-trigger", "wishlist-drawer", "wishlist-drawer-close", "wishlist-drawer-overlay");
    setupDrawer("mobile-nav-toggle", "mobile-nav-drawer", "mobile-nav-close", "mobile-nav-overlay");
    
    // Close drawers on clicking list triggers (e.g. mobile links)
    document.querySelectorAll(".drawer-close-trigger").forEach(el => {
        el.addEventListener("click", () => {
            document.querySelectorAll(".drawer, .drawer-overlay").forEach(item => item.classList.remove("active"));
        });
    });

    // Mobile nav shop collapsible category trigger
    const mobileShopCollapse = document.getElementById("mobile-shop-collapse");
    const mobileShopSub = document.getElementById("mobile-shop-sub-menu");
    if (mobileShopCollapse) {
        mobileShopCollapse.addEventListener("click", () => {
            const isHidden = mobileShopSub.style.display === "none";
            mobileShopSub.style.display = isHidden ? "flex" : "none";
            mobileShopCollapse.querySelector("i").className = isHidden ? "fa-solid fa-chevron-up" : "fa-solid fa-chevron-down";
        });
    }

    // Live Search input actions
    const searchTrigger = document.getElementById("search-trigger");
    const searchContainer = document.getElementById("search-container");
    const liveSearchInput = document.getElementById("live-search-input");
    const searchClearBtn = document.getElementById("search-clear-btn");
    const searchResultsPanel = document.getElementById("search-results-panel");

    searchTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        searchContainer.classList.toggle("active");
        if (searchContainer.classList.contains("active")) {
            liveSearchInput.focus();
        }
    });

    document.addEventListener("click", (e) => {
        if (!searchContainer.contains(e.target)) {
            searchContainer.classList.remove("active");
        }
    });

    liveSearchInput.addEventListener("input", () => {
        const val = liveSearchInput.value.trim().toLowerCase();
        searchClearBtn.style.display = val ? "inline-block" : "none";
        
        if (val.length < 2) {
            searchResultsPanel.innerHTML = `<div class="search-placeholder">Start typing to search products...</div>`;
            return;
        }

        const filtered = productsDb.filter(p => 
            p.title.toLowerCase().includes(val) || 
            p.author.toLowerCase().includes(val) || 
            p.category.toLowerCase().includes(val) || 
            p.isbn.includes(val)
        );

        if (filtered.length === 0) {
            searchResultsPanel.innerHTML = `<div class="search-placeholder">No results found for "${val}"</div>`;
            return;
        }

        searchResultsPanel.innerHTML = filtered.map(p => `
            <div class="search-result-item" onclick="navigateTo('#product-details?id=${p.id}')">
                <div class="search-result-thumb" style="background: ${p.coverBg}">
                    ${p.title.substring(0, 8)}...
                </div>
                <div class="search-result-info">
                    <h5>${escapeHtml(p.title)}</h5>
                    <p>by ${escapeHtml(p.author)} • ₹${p.price.toFixed(2)}</p>
                </div>
            </div>
        `).join("");
    });

    searchClearBtn.addEventListener("click", () => {
        liveSearchInput.value = "";
        searchClearBtn.style.display = "none";
        searchResultsPanel.innerHTML = `<div class="search-placeholder">Start typing to search products...</div>`;
        liveSearchInput.focus();
    });

    // Wishlist and Cart Drawer Items populated initially
    updateCartBadges();
    updateWishlistBadges();
    updateCompareTray();

    // Modals overlays click behavior
    document.getElementById("quickview-modal-overlay").addEventListener("click", closeQuickview);
    document.getElementById("quickview-close-btn").addEventListener("click", closeQuickview);
    document.getElementById("compare-modal-overlay").addEventListener("click", closeCompareModal);
    document.getElementById("compare-modal-close").addEventListener("click", closeCompareModal);
    document.getElementById("btn-open-compare-modal").addEventListener("click", openCompareModal);
    document.getElementById("btn-clear-compare").addEventListener("click", clearCompareList);

    // Apply coupon handlers in Cart Drawer
    document.getElementById("cart-apply-coupon").addEventListener("click", applyCouponDrawer);

    // WhatsApp Chat Simulation
    const waToggle = document.getElementById("whatsapp-toggle-btn");
    const waChat = document.getElementById("whatsapp-chat-box");
    const waClose = document.getElementById("whatsapp-close-btn");
    const waSend = document.getElementById("whatsapp-send-btn");
    const waInput = document.getElementById("whatsapp-user-msg");

    waToggle.addEventListener("click", () => waChat.classList.toggle("active"));
    waClose.addEventListener("click", () => waChat.classList.remove("active"));
    waSend.addEventListener("click", sendWhatsAppMessage);
    waInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendWhatsAppMessage();
    });
}

function setupDrawer(triggerId, drawerId, closeId, overlayId) {
    const trigger = document.getElementById(triggerId);
    const drawer = document.getElementById(drawerId);
    const close = document.getElementById(closeId);
    const overlay = document.getElementById(overlayId);

    if (!trigger || !drawer) return;

    trigger.addEventListener("click", () => {
        drawer.classList.add("active");
        overlay.classList.add("active");
    });

    const closeHandler = () => {
        drawer.classList.remove("active");
        overlay.classList.remove("active");
    };

    close.addEventListener("click", closeHandler);
    overlay.addEventListener("click", closeHandler);
}

// --------------------------------------------------------------------------
// 5. Global Actions, Badges & Helper Utilities
// --------------------------------------------------------------------------
function navigateTo(hash) {
    window.location.hash = hash;
    // Close search box
    document.getElementById("search-container").classList.remove("active");
}

function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function getRatingStarsHtml(rating) {
    let stars = "";
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= full) {
            stars += '<i class="fa-solid fa-star"></i>';
        } else if (i === full + 1 && half) {
            stars += '<i class="fa-solid fa-star-half-stroke"></i>';
        } else {
            stars += '<i class="fa-regular fa-star"></i>';
        }
    }
    return stars;
}

// Toast System
function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let iconClass = "fa-circle-info";
    if (type === "success") iconClass = "fa-circle-check";
    if (type === "warning") iconClass = "fa-triangle-exclamation";
    if (type === "error") iconClass = "fa-circle-xmark";

    toast.innerHTML = `
        <i class="fa-solid ${iconClass} toast-icon"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add("active"), 10);

    // Auto remove
    setTimeout(() => {
        toast.classList.remove("active");
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// Cart updates
function updateCartBadges() {
    const totalQty = State.cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-badge").innerText = totalQty;
    document.getElementById("cart-drawer-count").innerText = totalQty;
    renderCartDrawerItems();
}

function addToCart(productId, qty = 1, showFeedback = true) {
    const product = productsDb.find(p => p.id === productId);
    if (!product) return;

    if (product.stock === 0) {
        showToast("Sorry, this item is out of stock.", "error");
        return;
    }

    const existingIndex = State.cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        const newQty = State.cart[existingIndex].quantity + qty;
        if (newQty > product.stock) {
            showToast(`Cannot add more. Only ${product.stock} items left in stock.`, "warning");
            State.cart[existingIndex].quantity = product.stock;
        } else {
            State.cart[existingIndex].quantity = newQty;
            if (showFeedback) showToast(`Updated "${product.title}" quantity in cart!`, "success");
        }
    } else {
        State.cart.push({ id: productId, quantity: qty, hasGiftWrapping: false });
        if (showFeedback) showToast(`Added "${product.title}" to cart!`, "success");
    }

    State.saveCart();
}

function updateCartQty(productId, qty) {
    const itemIdx = State.cart.findIndex(item => item.id === productId);
    if (itemIdx === -1) return;

    const product = productsDb.find(p => p.id === productId);
    if (qty <= 0) {
        removeFromCart(productId);
        return;
    }

    if (qty > product.stock) {
        showToast(`Sorry, only ${product.stock} items available in stock.`, "warning");
        State.cart[itemIdx].quantity = product.stock;
    } else {
        State.cart[itemIdx].quantity = qty;
    }

    State.saveCart();
    
    // If we are currently on the full cart page, refresh it
    if (window.location.hash.startsWith("#cart")) {
        renderCart();
    }
}

function removeFromCart(productId) {
    State.cart = State.cart.filter(item => item.id !== productId);
    State.saveCart();
    showToast("Item removed from cart.", "info");

    if (window.location.hash.startsWith("#cart")) {
        renderCart();
    }
}

function renderCartDrawerItems() {
    const wrapper = document.getElementById("cart-drawer-items-wrapper");
    const footer = document.getElementById("cart-drawer-footer");
    
    if (State.cart.length === 0) {
        wrapper.innerHTML = `
            <div class="drawer-empty-state">
                <i class="fa-solid fa-bag-shopping empty-icon"></i>
                <p>Your cart is empty</p>
                <a href="#shop" class="btn-primary btn-sm drawer-close-trigger">Browse Shop</a>
            </div>
        `;
        footer.style.display = "none";
        return;
    }

    footer.style.display = "block";
    let subtotal = 0;

    wrapper.innerHTML = State.cart.map(item => {
        const product = productsDb.find(p => p.id === item.id);
        if (!product) return "";

        const itemTotal = product.price * item.quantity;
        subtotal += itemTotal;

        return `
            <div class="cart-item-card">
                <div class="cart-item-thumb" style="background: ${product.coverBg}">
                    ${escapeHtml(product.title.substring(0, 10))}...
                </div>
                <div class="cart-item-details">
                    <h4>${escapeHtml(product.title)}</h4>
                    <p class="text-accent">₹${product.price.toFixed(2)}</p>
                    <div class="cart-item-price-qty">
                        <div class="qty-selector">
                            <button class="qty-btn" onclick="updateCartQty(${product.id}, ${item.quantity - 1})">-</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button class="qty-btn" onclick="updateCartQty(${product.id}, ${item.quantity + 1})">+</button>
                        </div>
                        <button class="cart-item-remove-btn" onclick="removeFromCart(${product.id})">
                            <i class="fa-regular fa-trash-can"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    // Subtotal, Discount & Shipping
    document.getElementById("cart-drawer-subtotal").innerText = `₹${subtotal.toFixed(2)}`;
    
    let discount = 0;
    if (State.appliedCoupon) {
        discount = subtotal * State.appliedCoupon.rate;
        document.getElementById("cart-discount-row").style.display = "flex";
        document.getElementById("cart-drawer-discount").innerText = `-₹${discount.toFixed(2)}`;
    } else {
        document.getElementById("cart-discount-row").style.display = "none";
    }

    const freeShippingThreshold = 2000.00;
    let shipping = 0;
    if (subtotal > 0 && subtotal < freeShippingThreshold) {
        shipping = 150.00;
        document.getElementById("cart-drawer-shipping").innerText = `₹${shipping.toFixed(2)}`;
        
        const diff = freeShippingThreshold - subtotal;
        document.getElementById("shipping-progress-text").innerHTML = `Spend <strong>₹${diff.toFixed(2)}</strong> more for FREE shipping!`;
        const percentage = (subtotal / freeShippingThreshold) * 100;
        document.getElementById("shipping-progress-bar").style.width = `${percentage}%`;
    } else if (subtotal >= freeShippingThreshold) {
        shipping = 0;
        document.getElementById("cart-drawer-shipping").innerText = "FREE";
        document.getElementById("shipping-progress-text").innerHTML = "Congratulations! You qualified for <strong>FREE shipping</strong>!";
        document.getElementById("shipping-progress-bar").style.width = "100%";
    }

    const finalTotal = subtotal - discount + shipping;
    document.getElementById("cart-drawer-total").innerText = `₹${finalTotal.toFixed(2)}`;
}

function applyCouponDrawer() {
    const input = document.getElementById("cart-coupon-input");
    const msg = document.getElementById("coupon-message");
    const code = input.value.trim().toUpperCase();

    if (code === "FAITH20") {
        State.appliedCoupon = { code: "FAITH20", rate: 0.20 };
        State.saveCoupon();
        msg.className = "coupon-msg text-success";
        msg.innerText = "Coupon FAITH20 (20% off) applied!";
        showToast("Coupon FAITH20 applied!", "success");
        updateCartBadges();
    } else if (code === "") {
        msg.className = "coupon-msg text-error";
        msg.innerText = "Please enter a code.";
    } else {
        msg.className = "coupon-msg text-error";
        msg.innerText = "Invalid coupon code.";
    }
}

// Wishlist actions
function updateWishlistBadges() {
    document.getElementById("wishlist-badge").innerText = State.wishlist.length;
    document.getElementById("wishlist-drawer-count").innerText = State.wishlist.length;
    renderWishlistDrawerItems();
}

function toggleWishlist(productId) {
    const idx = State.wishlist.indexOf(productId);
    const product = productsDb.find(p => p.id === productId);
    if (!product) return;

    if (idx > -1) {
        State.wishlist.splice(idx, 1);
        showToast(`Removed "${product.title}" from wishlist.`, "info");
    } else {
        State.wishlist.push(productId);
        showToast(`Added "${product.title}" to wishlist!`, "success");
    }
    State.saveWishlist();

    // Re-render UI cards that might contain wishlist buttons
    if (window.location.hash.startsWith("#shop")) {
        renderShop(parseHash(window.location.hash).params);
    } else if (window.location.hash.startsWith("#home")) {
        renderHome();
    } else if (window.location.hash.startsWith("#product-details")) {
        renderProductDetails(parseHash(window.location.hash).params);
    }
}

function renderWishlistDrawerItems() {
    const wrapper = document.getElementById("wishlist-drawer-items-wrapper");
    
    if (State.wishlist.length === 0) {
        wrapper.innerHTML = `
            <div class="drawer-empty-state">
                <i class="fa-regular fa-heart empty-icon"></i>
                <p>Your wishlist is empty</p>
                <a href="#shop" class="btn-primary btn-sm drawer-close-trigger">Browse Shop</a>
            </div>
        `;
        return;
    }

    wrapper.innerHTML = State.wishlist.map(id => {
        const product = productsDb.find(p => p.id === id);
        if (!product) return "";

        return `
            <div class="cart-item-card">
                <div class="cart-item-thumb" style="background: ${product.coverBg}">
                    ${escapeHtml(product.title.substring(0, 10))}...
                </div>
                <div class="cart-item-details">
                    <h4>${escapeHtml(product.title)}</h4>
                    <p class="text-accent">₹${product.price.toFixed(2)}</p>
                    <div style="display: flex; gap: 10px; margin-top: 8px;">
                        <button class="btn-primary btn-sm" style="padding: 4px 8px; font-size: 0.75rem;" onclick="addToCart(${product.id}); toggleWishlist(${product.id});">
                            Add to Cart
                        </button>
                        <button class="cart-item-remove-btn" onclick="toggleWishlist(${product.id})">
                            <i class="fa-solid fa-xmark"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// --------------------------------------------------------------------------
// 6. Product Quick Preview Modal Actions
// --------------------------------------------------------------------------
function openQuickview(productId) {
    const product = productsDb.find(p => p.id === productId);
    if (!product) return;

    const mainOverlay = document.getElementById("quickview-modal-overlay");
    const modal = document.getElementById("quickview-modal");
    const body = document.getElementById("quickview-modal-body");

    body.innerHTML = `
        <div class="product-details-grid">
            <div class="gallery-main-view" style="height: 320px;">
                ${product.image ? `
                    <img src="${product.image}?v=2" alt="${escapeHtml(product.title)}" class="product-cover-img" style="max-height: 260px; width: auto; border-radius: var(--border-radius-sm); box-shadow: var(--shadow-premium);">
                ` : `
                    <div class="book-cover-mock" style="background: ${product.coverBg}; width: 140px; height: 200px;">
                        <div class="book-title-mock" style="font-size: 0.75rem;">${escapeHtml(product.title)}</div>
                        <div class="book-cross-mock"><i class="fa-solid fa-cross"></i></div>
                        <div class="book-author-mock" style="font-size: 0.65rem;">${escapeHtml(product.author)}</div>
                    </div>
                `}
            </div>
            <div>
                <span class="product-card-category">${product.category}</span>
                <h1 style="font-size: 1.6rem; margin-top: 4px;">${escapeHtml(product.title)}</h1>
                <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 12px;">by ${escapeHtml(product.author)}</p>
                <div class="product-card-rating">
                    <span class="rating-stars">${getRatingStarsHtml(product.rating)}</span>
                    <span>(${product.reviewsCount} reviews)</span>
                </div>
                <div class="product-details-price" style="margin-bottom: 16px;">
                    <span class="price-current">₹${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="price-original">₹${product.originalPrice.toFixed(2)}</span>` : ""}
                </div>
                <p style="font-size: 0.85rem; line-height: 1.5; color: var(--text-muted); margin-bottom: 20px;">
                    ${product.description.substring(0, 180)}...
                </p>
                <div class="product-actions-bar" style="border: none; padding: 0; margin: 0; gap: 12px;">
                    <button class="btn-primary" style="flex: 1;" onclick="addToCart(${product.id}); closeQuickview();">
                        <i class="fa-solid fa-bag-shopping"></i> Add to Cart
                    </button>
                    <button class="btn-secondary btn-icon-round" onclick="toggleWishlist(${product.id}); closeQuickview();">
                        <i class="fa-regular fa-heart"></i>
                    </button>
                </div>
                <div style="margin-top: 16px; font-size: 0.8rem;">
                    <a href="#product-details?id=${product.id}" onclick="closeQuickview();" class="btn-text-link">
                        View Full Details <i class="fa-solid fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </div>
    `;

    mainOverlay.classList.add("active");
    modal.classList.add("active");
}

function closeQuickview() {
    document.getElementById("quickview-modal-overlay").classList.remove("active");
    document.getElementById("quickview-modal").classList.remove("active");
}

// --------------------------------------------------------------------------
// 7. Product Comparison System
// --------------------------------------------------------------------------
function toggleCompare(productId) {
    const product = productsDb.find(p => p.id === productId);
    if (!product) return;

    const idx = State.compareList.indexOf(productId);
    if (idx > -1) {
        State.compareList.splice(idx, 1);
        showToast("Removed from comparison.", "info");
    } else {
        if (State.compareList.length >= 3) {
            showToast("You can compare up to 3 products at a time.", "warning");
            return;
        }
        State.compareList.push(productId);
        showToast("Added to comparison tray.", "success");
    }
    State.saveCompare();
}

function updateCompareTray() {
    const tray = document.getElementById("compare-tray");
    const row = document.getElementById("compare-items-row");

    if (State.compareList.length === 0) {
        tray.classList.remove("active");
        return;
    }

    tray.classList.add("active");
    row.innerHTML = State.compareList.map(id => {
        const p = productsDb.find(prod => prod.id === id);
        if (!p) return "";
        return `
            <div class="compare-item-thumb" style="background: ${p.coverBg}">
                ${escapeHtml(p.title.substring(0, 10))}...
                <button class="remove-compare-btn" onclick="toggleCompare(${p.id})"><i class="fa-solid fa-xmark"></i></button>
            </div>
        `;
    }).join("");
}

function clearCompareList() {
    State.compareList = [];
    State.saveCompare();
    showToast("Comparison list cleared.", "info");
}

function openCompareModal() {
    const overlay = document.getElementById("compare-modal-overlay");
    const modal = document.getElementById("compare-modal");
    const body = document.getElementById("compare-modal-body");

    if (State.compareList.length === 0) return;

    const productsToCompare = State.compareList.map(id => productsDb.find(p => p.id === id)).filter(Boolean);

    body.innerHTML = `
        <table class="compare-table">
            <thead>
                <tr>
                    <th>Specification</th>
                    ${productsToCompare.map(p => `
                        <th>
                            <div style="font-size: 0.85rem; color: var(--primary-color);">${escapeHtml(p.title)}</div>
                            <div class="text-accent">₹${p.price.toFixed(2)}</div>
                        </th>
                    `).join("")}
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Author / Publisher</td>
                    ${productsToCompare.map(p => `<td>${escapeHtml(p.author)}</td>`).join("")}
                </tr>
                <tr>
                    <td>Category</td>
                    ${productsToCompare.map(p => `<td>${p.category}</td>`).join("")}
                </tr>
                <tr>
                    <td>ISBN</td>
                    ${productsToCompare.map(p => `<td>${p.isbn}</td>`).join("")}
                </tr>
                <tr>
                    <td>Pages</td>
                    ${productsToCompare.map(p => `<td>${p.pages > 0 ? p.pages : "N/A"}</td>`).join("")}
                </tr>
                <tr>
                    <td>Language</td>
                    ${productsToCompare.map(p => `<td>${p.language}</td>`).join("")}
                </tr>
                <tr>
                    <td>Availability</td>
                    ${productsToCompare.map(p => `<td>${p.stock > 0 ? `<span class="text-success">In Stock (${p.stock})</span>` : '<span class="text-error">Out of Stock</span>'}</td>`).join("")}
                </tr>
                <tr>
                    <td>Rating</td>
                    ${productsToCompare.map(p => `<td>${p.rating} / 5.0 (${p.reviewsCount} reviews)</td>`).join("")}
                </tr>
                <tr>
                    <td>Action</td>
                    ${productsToCompare.map(p => `
                        <td>
                            <button class="btn-primary btn-sm btn-full" onclick="addToCart(${p.id}); closeCompareModal();">Add to Cart</button>
                        </td>
                    `).join("")}
                </tr>
            </tbody>
        </table>
    `;

    overlay.classList.add("active");
    modal.classList.add("active");
}

function closeCompareModal() {
    document.getElementById("compare-modal-overlay").classList.remove("active");
    document.getElementById("compare-modal").classList.remove("active");
}

// --------------------------------------------------------------------------
// 8. WhatsApp Floating Chat Simulation
// --------------------------------------------------------------------------
function sendWhatsAppMessage() {
    const input = document.getElementById("whatsapp-user-msg");
    const body = document.querySelector(".whatsapp-chat-body");
    const text = input.value.trim();

    if (!text) return;

    // Display user bubble
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userBubble = document.createElement("div");
    userBubble.className = "chat-bubble user-bubble";
    userBubble.innerHTML = `<p>${escapeHtml(text)}</p><span class="chat-time">${time}</span>`;
    body.appendChild(userBubble);
    body.scrollTop = body.scrollHeight;

    input.value = "";

    // Open WhatsApp Web/App in a new tab after a brief delay
    setTimeout(() => {
        const waUrl = `https://wa.me/919360779623?text=${encodeURIComponent(text)}`;
        window.open(waUrl, "_blank");
        
        const agentBubble = document.createElement("div");
        agentBubble.className = "chat-bubble agent-bubble";
        agentBubble.innerHTML = `<p>Redirecting you to chat with our MD, Basker. L on WhatsApp... If the window did not open, <a href="${waUrl}" target="_blank" style="text-decoration: underline; color: var(--accent-color); font-weight: 600;">click here to chat</a>.</p><span class="chat-time">${time}</span>`;
        body.appendChild(agentBubble);
        body.scrollTop = body.scrollHeight;
    }, 1000);
}

// --------------------------------------------------------------------------
// 9. Page View Renderer Functions
// --------------------------------------------------------------------------

// Policy Static Pages
function renderPolicy(title, content) {
    const container = document.getElementById("app-content");
    container.innerHTML = `
        <div class="container py-4">
            <div class="breadcrumbs">
                <a href="#home">Home</a>
                <span class="breadcrumbs-separator"><i class="fa-solid fa-chevron-right"></i></span>
                <span class="breadcrumbs-current">${title}</span>
            </div>
            <div class="checkout-section" style="max-width: 800px; margin: 0 auto;">
                <h1 class="mb-2 text-primary">${title}</h1>
                <p style="color: var(--text-muted); font-size: 1rem; line-height: 1.8;">${content}</p>
                <div class="mt-3">
                    <a href="#shop" class="btn-primary">Return to Shop</a>
                </div>
            </div>
        </div>
    `;
}

// Render: HOME Page
function renderHome() {
    const app = document.getElementById("app-content");
    
    // Filter Featured, Bestsellers, and New Arrivals
    const bestSellers = productsDb.filter(p => p.tags.includes("Bestseller")).slice(0, 4);
    const newArrivals = productsDb.filter(p => p.tags.includes("New Arrival"));
    const featured = productsDb.slice(0, 8);

    app.innerHTML = `
        <!-- Hero Section -->
        <section class="hero">
            <div class="container hero-grid-container">
                <div class="hero-content">
                    <div class="hero-logo-emblem">
                        <img src="assets/logo.jpg" alt="Bethel Bible House Logo" style="height: 45px; width: auto; border-radius: 4px;">
                        <span class="hero-logo-text">Bethel <span class="text-accent">Bible House</span></span>
                    </div>
                    <span class="hero-badge">Est. 1992 • Christian Bookstore</span>
                    <h1>Growing Faith Through God's Word</h1>
                    <p>Discover Holy Bibles, theology works, daily devotionals, inspirational gifts, and church resources curated for every stage of your spiritual walk.</p>
                    <div class="hero-actions">
                        <a href="#shop" class="btn-accent">Shop Collection</a>
                        <a href="#shop?category=Holy Bibles" class="btn-secondary" style="border-color: rgba(255,255,255,0.4); color: white; background: rgba(255,255,255,0.1)">Browse Bibles</a>
                    </div>
                </div>
                <div class="hero-image-wrapper">
                    <img src="assets/hero_bible_flowers.jpg" alt="Bethel Bible House Banner" class="hero-banner-img">
                </div>
            </div>
        </section>

        <!-- Featured Categories Grid -->
        <section class="container py-4">
            <div class="section-header">
                <h2>Featured Categories</h2>
                <a href="#shop" class="btn-text-link">View All <i class="fa-solid fa-arrow-right"></i></a>
            </div>
            <div class="grid grid-4">
                <div class="category-card" onclick="navigateTo('#shop?category=Holy Bibles')">
                    <div class="category-icon-wrapper"><i class="fa-solid fa-book-bible"></i></div>
                    <h3>Holy Bibles</h3>
                    <p>Gift, journaling, and classic translations</p>
                </div>
                <div class="category-card" onclick="navigateTo('#shop?category=Study Bibles')">
                    <div class="category-icon-wrapper"><i class="fa-solid fa-graduation-cap"></i></div>
                    <h3>Study Bibles</h3>
                    <p>Deep commentary and maps</p>
                </div>
                <div class="category-card" onclick="navigateTo('#shop?category=Devotionals')">
                    <div class="category-icon-wrapper"><i class="fa-solid fa-sun"></i></div>
                    <h3>Devotionals</h3>
                    <p>365-day daily readings and guides</p>
                </div>
                <div class="category-card" onclick="navigateTo('#shop?category=Christian Living')">
                    <div class="category-icon-wrapper"><i class="fa-solid fa-house-chimney-window"></i></div>
                    <h3>Christian Living</h3>
                    <p>Spiritual growth and lifestyle guidance</p>
                </div>
                <div class="category-card" onclick="navigateTo('#shop?category=Theology')">
                    <div class="category-icon-wrapper"><i class="fa-solid fa-feather-pointed"></i></div>
                    <h3>Theology</h3>
                    <p>Apologetics, history, and theology essays</p>
                </div>
                <div class="category-card" onclick="navigateTo('#shop?category=Children\\'s Bibles')">
                    <div class="category-icon-wrapper"><i class="fa-solid fa-child-reaching"></i></div>
                    <h3>Children's Bibles</h3>
                    <p>Colorful illustrations for kids</p>
                </div>
                <div class="category-card" onclick="navigateTo('#shop?category=Church Supplies')">
                    <div class="category-icon-wrapper"><i class="fa-solid fa-church"></i></div>
                    <h3>Church Supplies</h3>
                    <p>Communion elements and accessories</p>
                </div>
                <div class="category-card" onclick="navigateTo('#shop?category=Gifts')">
                    <div class="category-icon-wrapper"><i class="fa-solid fa-gift"></i></div>
                    <h3>Inspirational Gifts</h3>
                    <p>Olive wood, bookmarks, and mugs</p>
                </div>
            </div>
        </section>

        <!-- Scripture Banner -->
        <section class="container py-2">
            <div class="scripture-banner">
                <blockquote>"Your word is a lamp to my feet and a light to my path."</blockquote>
                <cite>— Psalm 119:105</cite>
            </div>
        </section>

        <!-- Featured Products -->
        <section class="container py-4">
            <div class="section-header">
                <h2>Featured Resources</h2>
                <a href="#shop" class="btn-text-link">View Shop <i class="fa-solid fa-arrow-right"></i></a>
            </div>
            <div class="grid grid-4">
                ${featured.map(p => getProductCardHtml(p)).join("")}
            </div>
        </section>

        <!-- Bestsellers Section -->
        <section class="container py-2" style="background-color: var(--bg-card); border-radius: var(--border-radius); padding: 48px 24px; border: 1px solid var(--border-color);">
            <div class="section-header">
                <h2>Bestsellers</h2>
                <a href="#shop" class="btn-text-link">Explore Bestsellers <i class="fa-solid fa-arrow-right"></i></a>
            </div>
            <div class="grid grid-4">
                ${bestSellers.map(p => getProductCardHtml(p)).join("")}
            </div>
        </section>

        <!-- New Arrivals Section (Horizontal scrolling) -->
        <section class="container py-4">
            <div class="section-header">
                <h2>New Arrivals</h2>
                <div style="font-size: 0.8rem; color: var(--text-light);"><i class="fa-solid fa-left-right"></i> Swipe to scroll</div>
            </div>
            <div class="horizontal-scroll-container">
                ${newArrivals.map(p => getProductCardHtml(p)).join("")}
            </div>
        </section>

        <!-- Testimonials -->
        <section class="container py-4">
            <div class="section-header text-center" style="display: block; margin-bottom: 48px;">
                <h2 style="display: inline-block;">What Our Community Says</h2>
            </div>
            <div class="grid grid-3">
                <div class="testimonial-card">
                    <div class="testimonial-stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
                    <p class="testimonial-text">"I ordered an ESV Study Bible and a carved bookmark. The packaging was beautiful and peaceful, and the delivery took only two days. They are truly dedicated to spreading the Gospel!"</p>
                    <div class="testimonial-user">
                        <div class="testimonial-avatar">SM</div>
                        <div class="testimonial-meta">
                            <h4>Sister Martha G.</h4>
                            <p>Trichy, TN</p>
                        </div>
                    </div>
                </div>
                <div class="testimonial-card">
                    <div class="testimonial-stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
                    <p class="testimonial-text">"Bethel Bible House helped our church organize a bulk order of communion trays and study materials. Their bulk discount was a massive blessing to our small congregation budget."</p>
                    <div class="testimonial-user">
                        <div class="testimonial-avatar">PR</div>
                        <div class="testimonial-meta">
                            <h4>Pastor Robert</h4>
                            <p>Grace Fellowship Church</p>
                        </div>
                    </div>
                </div>
                <div class="testimonial-card">
                    <div class="testimonial-stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star-half-stroke"></i></div>
                    <p class="testimonial-text">"The scripture mugs are absolute favorites in my home. A beautiful reminder of God's grace every single morning. I highly recommend Bethel Bible House!"</p>
                    <div class="testimonial-user">
                        <div class="testimonial-avatar">JD</div>
                        <div class="testimonial-meta">
                            <h4>Jonathan Davis</h4>
                            <p>Dallas, TX</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Why Choose Us -->
        <section class="container py-2">
            <div class="grid grid-4">
                <div class="feature-card">
                    <i class="fa-solid fa-cross feature-icon"></i>
                    <div class="feature-info">
                        <h3>Genuine Literature</h3>
                        <p>Curated list of biblically sound publications.</p>
                    </div>
                </div>
                <div class="feature-card">
                    <i class="fa-solid fa-shield-halved feature-icon"></i>
                    <div class="feature-info">
                        <h3>Secure Payments</h3>
                        <p>SSL encrypted checkout transactions.</p>
                    </div>
                </div>
                <div class="feature-card">
                    <i class="fa-solid fa-truck-fast feature-icon"></i>
                    <div class="feature-info">
                        <h3>Fast Delivery</h3>
                        <p>Shipped directly from our warehouse hubs.</p>
                    </div>
                </div>
                <div class="feature-card">
                    <i class="fa-solid fa-hands-praying feature-icon"></i>
                    <div class="feature-info">
                        <h3>Trusted Since 1992</h3>
                        <p>Serving families and ministries for 34 years.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Newsletter Sign-up -->
        <section class="container py-4">
            <div class="newsletter-section">
                <div class="newsletter-content">
                    <div class="newsletter-info">
                        <h2>Join Our Inspirational Community</h2>
                        <p>Receive new arrivals, study guides, bulk order discounts, and spiritual updates directly.</p>
                    </div>
                    <div class="newsletter-form">
                        <input type="email" id="nl-email-input" placeholder="Your email address" required>
                        <button class="btn-primary" onclick="subscribeNewsletter()">Subscribe</button>
                    </div>
                </div>
            </div>
        </section>
    `;
}

function subscribeNewsletter() {
    const input = document.getElementById("nl-email-input");
    if (input && input.value.trim() !== "") {
        showToast(`Blessings! You have subscribed with: ${input.value}`, "success");
        input.value = "";
    } else {
        showToast("Please enter a valid email address.", "warning");
    }
}

// Generate Product Card HTML template
function getProductCardHtml(p) {
    const isWishlisted = State.wishlist.includes(p.id);
    const isCompared = State.compareList.includes(p.id);
    
    // Generate Badges List
    let badgeHtml = "";
    if (p.tags.includes("New Arrival")) badgeHtml = `<span class="badge-tag new-arrival">New</span>`;
    else if (p.tags.includes("Bestseller")) badgeHtml = `<span class="badge-tag bestseller">Bestseller</span>`;
    else if (p.tags.includes("Sale")) badgeHtml = `<span class="badge-tag sale">Sale</span>`;

    return `
        <div class="product-card" id="product-${p.id}">
            <div class="product-card-badge">${badgeHtml}</div>
            <div class="product-card-wishlist">
                <button class="btn-wishlist ${isWishlisted ? "active" : ""}" onclick="toggleWishlist(${p.id})" aria-label="Toggle wishlist">
                    <i class="${isWishlisted ? "fa-solid" : "fa-regular"} fa-heart"></i>
                </button>
            </div>
            
            <div class="product-cover-container">
                ${p.image ? `
                    <img src="${p.image}?v=2" alt="${escapeHtml(p.title)}" class="product-cover-img" style="height: 180px; width: auto; object-fit: contain; border-radius: var(--border-radius-sm); filter: drop-shadow(4px 6px 8px rgba(0,0,0,0.15));">
                ` : `
                    <div class="book-cover-mock" style="background: ${p.coverBg}">
                        <div class="book-title-mock">${escapeHtml(p.title)}</div>
                        <div class="book-cross-mock"><i class="fa-solid fa-cross"></i></div>
                        <div class="book-author-mock">${escapeHtml(p.author.substring(0, 15))}</div>
                    </div>
                `}
                <div class="product-card-overlay">
                    <button class="btn-overlay-action" onclick="openQuickview(${p.id})">
                        <i class="fa-regular fa-eye"></i> Quick View
                    </button>
                    <button class="btn-overlay-action" onclick="toggleCompare(${p.id})">
                        <i class="fa-solid fa-scale-unbalanced"></i> ${isCompared ? "Remove" : "Compare"}
                    </button>
                </div>
            </div>

            <div class="product-card-info">
                <span class="product-card-category">${p.category}</span>
                <h3 class="product-card-title"><a href="#product-details?id=${p.id}">${escapeHtml(p.title)}</a></h3>
                <p class="product-card-author">by ${escapeHtml(p.author)}</p>
                
                <div class="product-card-rating">
                    <span class="rating-stars">${getRatingStarsHtml(p.rating)}</span>
                    <span>(${p.reviewsCount})</span>
                </div>

                <div class="product-card-footer">
                    <div class="product-card-price">
                        <span class="price-current">₹${p.price.toFixed(2)}</span>
                        ${p.originalPrice ? `<span class="price-original">₹${p.originalPrice.toFixed(2)}</span>` : ""}
                    </div>
                    <button class="btn-card-add" onclick="addToCart(${p.id})" aria-label="Add to cart">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Render: SHOP Catalog Page
let activeFilters = {
    category: "",
    language: "",
    author: "",
    maxPrice: 5000,
    search: "",
    sortBy: "popularity",
    viewMode: "grid", // grid, list
    page: 1
};

function renderShop(params) {
    // Reset active filters with route params
    if (params.category) activeFilters.category = params.category;
    else if (!window.location.hash.includes("category")) activeFilters.category = "";
    
    if (params.search) activeFilters.search = params.search;
    else if (!window.location.hash.includes("search")) activeFilters.search = "";

    const app = document.getElementById("app-content");

    // Dynamic Filter lists from Database
    const categories = [...new Set(productsDb.map(p => p.category))];
    const languages = [...new Set(productsDb.map(p => p.language))].filter(l => l !== "N/A");
    const authors = [...new Set(productsDb.map(p => p.author))].slice(0, 5); // Limit list

    // Compute products list applying active filters
    let products = productsDb.filter(p => {
        if (activeFilters.category && p.category !== activeFilters.category) return false;
        if (activeFilters.language && p.language !== activeFilters.language) return false;
        if (activeFilters.author && p.author !== activeFilters.author) return false;
        if (p.price > activeFilters.maxPrice) return false;
        
        if (activeFilters.search) {
            const query = activeFilters.search.toLowerCase();
            return p.title.toLowerCase().includes(query) || 
                   p.author.toLowerCase().includes(query) || 
                   p.isbn.includes(query);
        }
        return true;
    });

    // Sorting
    if (activeFilters.sortBy === "price-low") {
        products.sort((a, b) => a.price - b.price);
    } else if (activeFilters.sortBy === "price-high") {
        products.sort((a, b) => b.price - a.price);
    } else if (activeFilters.sortBy === "rating") {
        products.sort((a, b) => b.rating - a.rating);
    }

    // Pagination (e.g. 6 items per page)
    const itemsPerPage = 8;
    const totalPages = Math.ceil(products.length / itemsPerPage);
    const startIdx = (activeFilters.page - 1) * itemsPerPage;
    const paginatedProducts = products.slice(startIdx, startIdx + itemsPerPage);

    app.innerHTML = `
        <div class="container py-4">
            <!-- Breadcrumbs -->
            <div class="breadcrumbs">
                <a href="#home">Home</a>
                <span class="breadcrumbs-separator"><i class="fa-solid fa-chevron-right"></i></span>
                <span class="breadcrumbs-current">Shop Catalog</span>
            </div>

            <div class="shop-layout">
                <!-- Sidebar Filters -->
                <aside class="filter-sidebar">
                    <div class="filter-group">
                        <h4 class="filter-title">Categories</h4>
                        <div class="filter-list">
                            <label class="filter-checkbox-label">
                                <span><input type="radio" name="shop-cat" value="" ${activeFilters.category === "" ? "checked" : ""} onchange="updateShopFilter('category', '')"> All Products</span>
                                <span class="filter-item-count">${productsDb.length}</span>
                            </label>
                            ${categories.map(c => {
                                const count = productsDb.filter(p => p.category === c).length;
                                return `
                                    <label class="filter-checkbox-label">
                                        <span><input type="radio" name="shop-cat" value="${c}" ${activeFilters.category === c ? "checked" : ""} onchange="updateShopFilter('category', '${c}')"> ${c}</span>
                                        <span class="filter-item-count">${count}</span>
                                    </label>
                                `;
                            }).join("")}
                        </div>
                    </div>

                    <div class="filter-group">
                        <h4 class="filter-title">Price Limit</h4>
                        <div class="price-slider-container">
                            <input type="range" class="w-full" min="100" max="5000" step="100" value="${activeFilters.maxPrice}" id="price-range-slider" oninput="updateShopPriceSlider(this.value)">
                            <div class="price-range-inputs">
                                <span>Min: ₹100.00</span>
                                <span>Max: <strong id="price-slider-val">₹${activeFilters.maxPrice}</strong></span>
                            </div>
                        </div>
                    </div>

                    <div class="filter-group">
                        <h4 class="filter-title">Language</h4>
                        <div class="filter-list">
                            <label class="filter-checkbox-label">
                                <span><input type="radio" name="shop-lang" value="" ${activeFilters.language === "" ? "checked" : ""} onchange="updateShopFilter('language', '')"> All Languages</span>
                            </label>
                            ${languages.map(l => `
                                <label class="filter-checkbox-label">
                                    <span><input type="radio" name="shop-lang" value="${l}" ${activeFilters.language === l ? "checked" : ""} onchange="updateShopFilter('language', '${l}')"> ${l}</span>
                                </label>
                            `).join("")}
                        </div>
                    </div>

                    <div class="filter-group">
                        <h4 class="filter-title">Featured Authors</h4>
                        <div class="filter-list">
                            <label class="filter-checkbox-label">
                                <span><input type="radio" name="shop-auth" value="" ${activeFilters.author === "" ? "checked" : ""} onchange="updateShopFilter('author', '')"> All Authors</span>
                            </label>
                            ${authors.map(a => `
                                <label class="filter-checkbox-label">
                                    <span><input type="radio" name="shop-auth" value="${a}" ${activeFilters.author === a ? "checked" : ""} onchange="updateShopFilter('author', '${a}')"> ${escapeHtml(a)}</span>
                                </label>
                            `).join("")}
                        </div>
                    </div>
                    
                    <button class="btn-secondary btn-sm btn-full" onclick="resetShopFilters()">Reset All Filters</button>
                </aside>

                <!-- Products Catalog List -->
                <div>
                    <!-- Catalog Controls -->
                    <div class="catalog-controls">
                        <div class="catalog-info">
                            Showing <strong>${products.length === 0 ? 0 : startIdx + 1} - ${Math.min(startIdx + itemsPerPage, products.length)}</strong> of <strong>${products.length}</strong> books
                            ${activeFilters.category ? ` in <em>"${activeFilters.category}"</em>` : ""}
                        </div>
                        <div class="catalog-actions">
                            <select onchange="updateShopFilter('sortBy', this.value)">
                                <option value="popularity" ${activeFilters.sortBy === "popularity" ? "selected" : ""}>Sort: Popularity</option>
                                <option value="price-low" ${activeFilters.sortBy === "price-low" ? "selected" : ""}>Price: Low to High</option>
                                <option value="price-high" ${activeFilters.sortBy === "price-high" ? "selected" : ""}>Price: High to Low</option>
                                <option value="rating" ${activeFilters.sortBy === "rating" ? "selected" : ""}>Rating</option>
                            </select>
                            
                            <div class="view-toggles">
                                <button class="view-toggle-btn ${activeFilters.viewMode === "grid" ? "active" : ""}" onclick="updateShopFilter('viewMode', 'grid')" aria-label="Grid View">
                                    <i class="fa-solid fa-grip"></i>
                                </button>
                                <button class="view-toggle-btn ${activeFilters.viewMode === "list" ? "active" : ""}" onclick="updateShopFilter('viewMode', 'list')" aria-label="List View">
                                    <i class="fa-solid fa-list"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Products Grid -->
                    ${products.length === 0 ? `
                        <div style="text-align: center; padding: 64px 0; color: var(--text-muted);">
                            <i class="fa-solid fa-book-open" style="font-size: 3rem; color: var(--text-light); margin-bottom: 16px;"></i>
                            <h3>No Books Found</h3>
                            <p>Try resetting the price limits or clearing the filters.</p>
                        </div>
                    ` : `
                        <div class="grid ${activeFilters.viewMode === "grid" ? "grid-3" : "list-view"} shop-catalog" id="shop-catalog-list">
                            ${paginatedProducts.map(p => getProductCardHtml(p)).join("")}
                        </div>
                    `}

                    <!-- Pagination -->
                    ${totalPages > 1 ? `
                        <div class="pagination">
                            <button class="page-btn" onclick="updateShopFilter('page', ${Math.max(1, activeFilters.page - 1)})" ${activeFilters.page === 1 ? "disabled style='opacity:0.5;'" : ""}>
                                <i class="fa-solid fa-chevron-left"></i>
                            </button>
                            ${Array.from({ length: totalPages }, (_, i) => i + 1).map(num => `
                                <button class="page-btn ${activeFilters.page === num ? "active" : ""}" onclick="updateShopFilter('page', ${num})">${num}</button>
                            `).join("")}
                            <button class="page-btn" onclick="updateShopFilter('page', ${Math.min(totalPages, activeFilters.page + 1)})" ${activeFilters.page === totalPages ? "disabled style='opacity:0.5;'" : ""}>
                                <i class="fa-solid fa-chevron-right"></i>
                            </button>
                        </div>
                    ` : ""}
                </div>
            </div>
        </div>
    `;
}

function updateShopFilter(key, val) {
    activeFilters[key] = val;
    if (key !== "page") activeFilters.page = 1; // Reset to page 1 for filter change
    renderShop(parseHash(window.location.hash).params);
}

function updateShopPriceSlider(val) {
    document.getElementById("price-slider-val").innerText = `₹${val}`;
    // Debounce filter trigger or invoke directly
    activeFilters.maxPrice = parseFloat(val);
    activeFilters.page = 1;
    renderShop(parseHash(window.location.hash).params);
}

function resetShopFilters() {
    activeFilters = {
        category: "",
        language: "",
        author: "",
        maxPrice: 5000,
        search: "",
        sortBy: "popularity",
        viewMode: activeFilters.viewMode,
        page: 1
    };
    navigateTo("#shop");
}

// Render: PRODUCT DETAILS Page
function renderProductDetails(params) {
    const productId = parseInt(params.id);
    const product = productsDb.find(p => p.id === productId);
    const container = document.getElementById("app-content");

    if (!product) {
        container.innerHTML = `
            <div class="container py-4 text-center">
                <h2 class="text-error">Product Not Found</h2>
                <p class="mt-1">The resource you requested is missing or expired.</p>
                <a href="#shop" class="btn-primary mt-2">Back to Catalog</a>
            </div>
        `;
        return;
    }

    // Save in recently viewed
    if (!State.recentlyViewed.includes(product.id)) {
        State.recentlyViewed.unshift(product.id);
        if (State.recentlyViewed.length > 5) State.recentlyViewed.pop();
        State.saveRecentlyViewed();
    }

    const related = productsDb.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

    container.innerHTML = `
        <div class="container py-4">
            <!-- Breadcrumbs -->
            <div class="breadcrumbs">
                <a href="#home">Home</a>
                <span class="breadcrumbs-separator"><i class="fa-solid fa-chevron-right"></i></span>
                <a href="#shop?category=${product.category}">${product.category}</a>
                <span class="breadcrumbs-separator"><i class="fa-solid fa-chevron-right"></i></span>
                <span class="breadcrumbs-current">${escapeHtml(product.title)}</span>
            </div>

            <div class="product-details-grid">
                <!-- Gallery Section -->
                <div class="product-gallery">
                    <div class="gallery-main-view" id="main-product-gallery-viewer">
                        ${product.image ? `
                            <img src="${product.image}?v=2" alt="${escapeHtml(product.title)}" class="product-cover-img" style="max-height: 320px; width: auto; border-radius: var(--border-radius); box-shadow: var(--shadow-premium);">
                        ` : `
                            <div class="book-cover-mock" style="background: ${product.coverBg}">
                                <div class="book-title-mock">${escapeHtml(product.title)}</div>
                                <div class="book-cross-mock"><i class="fa-solid fa-cross"></i></div>
                                <div class="book-author-mock">${escapeHtml(product.author)}</div>
                            </div>
                        `}
                    </div>
                    <div class="gallery-thumbs">
                        ${product.image ? `
                            <div class="gallery-thumb-item active" onclick="swapProductGalleryImage('${product.image}?v=2', true)">
                                <img src="${product.image}?v=2" alt="Thumb" style="height: 50px; width: auto; border-radius: 4px; object-fit: contain;">
                            </div>
                        ` : `
                            <div class="gallery-thumb-item active" onclick="swapProductGalleryImage('${product.coverBg}', false)">
                                <div class="book-cover-mock" style="background: ${product.coverBg}"></div>
                            </div>
                        `}
                        <div class="gallery-thumb-item" onclick="swapProductGalleryImage('linear-gradient(135deg, #A47F24 0%, #7E5F15 100%)', false)">
                            <div class="book-cover-mock" style="background: linear-gradient(135deg, #A47F24 0%, #7E5F15 100%)"></div>
                        </div>
                        <div class="gallery-thumb-item" onclick="swapProductGalleryImage('linear-gradient(135deg, #1C2541 0%, #0B132B 100%)', false)">
                            <div class="book-cover-mock" style="background: linear-gradient(135deg, #1C2541 0%, #0B132B 100%)"></div>
                        </div>
                    </div>
                </div>

                <!-- Product Information Panel -->
                <div class="product-info-panel">
                    <span class="product-card-category">${product.category}</span>
                    <h1>${escapeHtml(product.title)}</h1>
                    <p class="product-card-author" style="font-size: 1rem;">by ${escapeHtml(product.author)}</p>
                    
                    <div class="product-info-meta">
                        <span class="rating-stars">${getRatingStarsHtml(product.rating)}</span>
                        <span style="color: var(--text-muted);">${product.rating} / 5.0 (${product.reviewsCount} verified reviews)</span>
                        <span>•</span>
                        <span>Availability: 
                            ${product.stock > 0 ? `<strong class="text-success">In Stock (${product.stock})</strong>` : `<strong class="text-error">Out of Stock</strong>`}
                        </span>
                    </div>

                    <div class="product-details-price">
                        <span class="price-current">₹${product.price.toFixed(2)}</span>
                        ${product.originalPrice ? `<span class="price-original">₹${product.originalPrice.toFixed(2)}</span>` : ""}
                    </div>

                    <p class="product-description">${escapeHtml(product.description)}</p>

                    <div class="product-actions-bar">
                        <div class="qty-selector">
                            <button class="qty-btn" onclick="adjustDetailsQty(-1)">-</button>
                            <span class="qty-val" id="details-qty-val">1</span>
                            <button class="qty-btn" onclick="adjustDetailsQty(1)">+</button>
                        </div>
                        <button class="btn-primary" onclick="triggerDetailsAdd(${product.id})">
                            <i class="fa-solid fa-bag-shopping"></i> Add to Cart
                        </button>
                        <button class="btn-accent" onclick="triggerDetailsBuyNow(${product.id})">
                            Buy Now
                        </button>
                        <button class="btn-secondary btn-icon-round" onclick="toggleWishlist(${product.id})" aria-label="Add to wishlist">
                            <i class="fa-regular fa-heart"></i>
                        </button>
                    </div>

                    <!-- Book Specifications -->
                    <h3 class="mb-1" style="font-size: 1.15rem; color: var(--primary-color);">Product Specifications</h3>
                    <div class="specs-table">
                        <span class="spec-label">ISBN-13:</span>
                        <span class="spec-value">${product.isbn}</span>
                        <span class="spec-label">Publisher:</span>
                        <span class="spec-value">${escapeHtml(product.publisher)}</span>
                        <span class="spec-label">Language:</span>
                        <span class="spec-value">${product.language}</span>
                        <span class="spec-label">Page Count:</span>
                        <span class="spec-value">${product.pages > 0 ? product.pages + " pages" : "N/A"}</span>
                    </div>
                </div>
            </div>

            <!-- Reviews Section -->
            <section class="reviews-section">
                <h3 class="mb-3">Customer Reviews</h3>
                <div class="reviews-summary">
                    <div class="review-avg-box">
                        <div class="review-avg-number">${product.rating}</div>
                        <div class="rating-stars" style="font-size: 1.2rem; margin: 8px 0;">${getRatingStarsHtml(product.rating)}</div>
                        <p style="font-size: 0.8rem; color: var(--text-muted)">Based on ${product.reviewsCount} reviews</p>
                    </div>
                    <div>
                        <h4 class="mb-1">Share your feedback</h4>
                        <p class="mb-2" style="font-size: 0.85rem; color: var(--text-muted)">Have you read this book? Tell the church community your thoughts.</p>
                        <div style="display: flex; gap: 12px;">
                            <input type="text" id="review-comment-input" placeholder="Write a review..." style="flex:1; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); padding: 10px 14px; background: var(--bg-card);">
                            <button class="btn-primary btn-sm" onclick="submitReview(${product.id})">Submit Review</button>
                        </div>
                    </div>
                </div>

                <div class="review-list">
                    <div class="review-item">
                        <div class="review-item-header">
                            <span class="review-author">Sarah Jenkins <span class="text-success" style="font-size: 0.75rem;"><i class="fa-solid fa-circle-check"></i> Verified Purchaser</span></span>
                            <span class="review-date">July 18, 2026</span>
                        </div>
                        <div class="rating-stars mb-1">${getRatingStarsHtml(5)}</div>
                        <p class="review-comment">This edition is exceptionally beautiful. Gilded pages and study guides make it perfect for early morning devotionals. Highly recommended!</p>
                    </div>
                    <div class="review-item">
                        <div class="review-item-header">
                            <span class="review-author">Mark Henderson <span class="text-success" style="font-size: 0.75rem;"><i class="fa-solid fa-circle-check"></i> Verified Purchaser</span></span>
                            <span class="review-date">June 29, 2026</span>
                        </div>
                        <div class="rating-stars mb-1">${getRatingStarsHtml(4.5)}</div>
                        <p class="review-comment">Strong binding, clear typography. The index section is really useful for theologians and pastors alike. Will purchase more as seminary gifts.</p>
                    </div>
                </div>
            </section>

            <!-- Related Products -->
            ${related.length > 0 ? `
                <section class="py-4 mt-3" style="border-top: 1px solid var(--border-color);">
                    <h3 class="mb-3">Related Products</h3>
                    <div class="grid grid-4">
                        ${related.map(p => getProductCardHtml(p)).join("")}
                    </div>
                </section>
            ` : ""}
        </div>
    `;
}

function swapProductGalleryImage(bgStyle, isImageUrl = false) {
    const viewer = document.getElementById("main-product-gallery-viewer");
    if (viewer) {
        if (isImageUrl) {
            viewer.innerHTML = `
                <img src="${bgStyle}" alt="Product image" class="product-cover-img" style="max-height: 320px; width: auto; border-radius: var(--border-radius); box-shadow: var(--shadow-premium);">
            `;
        } else {
            viewer.innerHTML = `
                <div class="book-cover-mock" style="background: ${bgStyle}">
                    <div class="book-title-mock">Bethel Bible House</div>
                    <div class="book-cross-mock"><i class="fa-solid fa-cross"></i></div>
                    <div class="book-author-mock">Study Editions</div>
                </div>
            `;
        }
    }
}

function adjustDetailsQty(val) {
    const qtySpan = document.getElementById("details-qty-val");
    let current = parseInt(qtySpan.innerText);
    current += val;
    if (current < 1) current = 1;
    qtySpan.innerText = current;
}

function triggerDetailsAdd(productId) {
    const qty = parseInt(document.getElementById("details-qty-val").innerText);
    addToCart(productId, qty);
}

function triggerDetailsBuyNow(productId) {
    const qty = parseInt(document.getElementById("details-qty-val").innerText);
    addToCart(productId, qty, false);
    navigateTo("#cart");
}

function submitReview(productId) {
    const input = document.getElementById("review-comment-input");
    if (input && input.value.trim() !== "") {
        showToast("Thank you! Your review has been submitted for pastoral review.", "success");
        input.value = "";
    } else {
        showToast("Please enter a review message.", "warning");
    }
}

// Render: CART Full View
function renderCart() {
    const app = document.getElementById("app-content");

    if (State.cart.length === 0) {
        app.innerHTML = `
            <div class="container py-4 text-center">
                <i class="fa-solid fa-bag-shopping text-light" style="font-size: 4rem; margin-bottom: 20px;"></i>
                <h2>Your Cart is Empty</h2>
                <p style="color: var(--text-muted); margin-top: 8px;">Explore our catalog of Bibles and Christian books to get started.</p>
                <a href="#shop" class="btn-primary mt-3">Browse Shop</a>
            </div>
        `;
        return;
    }

    let subtotal = 0;

    const itemsHtml = State.cart.map(item => {
        const product = productsDb.find(p => p.id === item.id);
        if (!product) return "";
        
        const itemTotal = product.price * item.quantity;
        subtotal += itemTotal;

        return `
            <div class="cart-table-item">
                <div class="cart-item-thumb" style="background: ${product.coverBg}; width: 50px; height: 70px; font-size: 0.6rem;">
                    ${escapeHtml(product.title.substring(0, 8))}
                </div>
                <div>
                    <h4 style="font-size: 0.95rem;"><a href="#product-details?id=${product.id}">${escapeHtml(product.title)}</a></h4>
                    <p style="font-size: 0.75rem; color: var(--text-muted);">by ${escapeHtml(product.author)}</p>
                </div>
                <div class="text-accent" style="font-weight: 600;">₹${product.price.toFixed(2)}</div>
                <div>
                    <div class="qty-selector">
                        <button class="qty-btn" onclick="updateCartQty(${product.id}, ${item.quantity - 1})">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartQty(${product.id}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <div>
                    <button style="color: var(--text-light);" onclick="removeFromCart(${product.id})">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                </div>
            </div>
        `;
    }).join("");

    let discount = 0;
    if (State.appliedCoupon) {
        discount = subtotal * State.appliedCoupon.rate;
    }

    const freeShippingThreshold = 2000.00;
    let shipping = 0;
    if (subtotal > 0 && subtotal < freeShippingThreshold) shipping = 150.00;

    const total = subtotal - discount + shipping;

    app.innerHTML = `
        <div class="container py-4">
            <h1 class="mb-3 text-primary">Your Shopping Cart</h1>
            <div class="cart-layout">
                <div>
                    <div class="cart-table-container">
                        <div class="cart-table-headers">
                            <span>Product</span>
                            <span>Description</span>
                            <span>Price</span>
                            <span>Quantity</span>
                            <span></span>
                        </div>
                        ${itemsHtml}
                    </div>
                </div>
                
                <aside class="cart-summary-box">
                    <h3 class="cart-summary-title">Order Summary</h3>
                    <div class="drawer-totals" style="margin-bottom: 24px;">
                        <div class="totals-row">
                            <span>Subtotal:</span>
                            <span>₹${subtotal.toFixed(2)}</span>
                        </div>
                        ${State.appliedCoupon ? `
                            <div class="totals-row discount-row">
                                <span>Discount (${State.appliedCoupon.code}):</span>
                                <span class="text-success">-₹${discount.toFixed(2)}</span>
                            </div>
                        ` : ""}
                        <div class="totals-row">
                            <span>Shipping:</span>
                            <span>${shipping === 0 ? "FREE" : `₹${shipping.toFixed(2)}`}</span>
                        </div>
                        <hr style="margin: 12px 0; border: 0; border-top: 1px solid var(--border-color);">
                        <div class="totals-row total-row">
                            <span>Total:</span>
                            <span class="text-primary">₹${total.toFixed(2)}</span>
                        </div>
                    </div>
                    <a href="#checkout" class="btn-primary btn-full text-center">Proceed to Checkout</a>
                    <a href="#shop" class="btn-secondary btn-full text-center mt-1">Continue Shopping</a>
                </aside>
            </div>
        </div>
    `;
}

// Render: CHECKOUT Page
function renderCheckout() {
    const app = document.getElementById("app-content");

    if (State.cart.length === 0) {
        navigateTo("#cart");
        return;
    }

    let subtotal = State.cart.reduce((sum, item) => {
        const p = productsDb.find(prod => prod.id === item.id);
        return sum + (p ? p.price * item.quantity : 0);
    }, 0);

    let discount = State.appliedCoupon ? subtotal * State.appliedCoupon.rate : 0;
    let shipping = subtotal > 2000 ? 0 : 150.00;
    let total = subtotal - discount + shipping;

    app.innerHTML = `
        <div class="container py-4">
            <h1 class="mb-3 text-primary">Secure Checkout</h1>
            
            <div class="checkout-layout">
                <!-- Address Form & Steps -->
                <div class="checkout-steps">
                    <!-- Billing & Shipping details -->
                    <div class="checkout-section">
                        <h3 class="checkout-section-title"><i class="fa-solid fa-truck text-accent"></i> 1. Shipping Address</h3>
                        <form id="checkout-shipping-form" onsubmit="event.preventDefault();">
                            <div class="form-grid">
                                <div class="form-group">
                                    <label for="ship-first">First Name *</label>
                                    <input type="text" id="ship-first" required value="Sarah">
                                </div>
                                <div class="form-group">
                                    <label for="ship-last">Last Name *</label>
                                    <input type="text" id="ship-last" required value="Jenkins">
                                </div>
                                <div class="form-group form-grid-full">
                                    <label for="ship-address">Street Address *</label>
                                    <input type="text" id="ship-address" required value="100 Grace Lane">
                                </div>
                                <div class="form-group">
                                    <label for="ship-city">City / Suburb *</label>
                                    <input type="text" id="ship-city" required value="Trichy">
                                </div>
                                <div class="form-group">
                                    <label for="ship-state">State / Province *</label>
                                    <input type="text" id="ship-state" required value="Tamil Nadu">
                                </div>
                                <div class="form-group">
                                    <label for="ship-zip">ZIP / Postal Code *</label>
                                    <input type="text" id="ship-zip" required value="620019">
                                </div>
                                <div class="form-group">
                                    <label for="ship-phone">Phone Number *</label>
                                    <input type="tel" id="ship-phone" required value="616-555-9831">
                                </div>
                            </div>
                        </form>
                    </div>

                    <!-- Payment methods -->
                    <div class="checkout-section">
                        <h3 class="checkout-section-title"><i class="fa-solid fa-credit-card text-accent"></i> 2. Payment Method</h3>
                        <div class="payment-methods-selector">
                            <div class="payment-method-card active" onclick="selectPaymentMethod(this, 'credit')">
                                <div class="payment-method-info">
                                    <i class="fa-solid fa-credit-card" style="font-size: 1.4rem; color: var(--primary-color);"></i>
                                    <div>
                                        <h4 style="font-size: 0.9rem;">Credit / Debit Card</h4>
                                        <p style="font-size: 0.75rem; color: var(--text-muted);">Visa, MasterCard, Discover, AMEX</p>
                                    </div>
                                </div>
                                <i class="fa-solid fa-circle-dot text-accent"></i>
                            </div>
                            
                            <div class="payment-method-card" onclick="selectPaymentMethod(this, 'paypal')">
                                <div class="payment-method-info">
                                    <i class="fa-brands fa-paypal" style="font-size: 1.4rem; color: #003087;"></i>
                                    <div>
                                        <h4 style="font-size: 0.9rem;">PayPal</h4>
                                        <p style="font-size: 0.75rem; color: var(--text-muted);">Redirect to secure external gateway</p>
                                    </div>
                                </div>
                                <i class="fa-regular fa-circle text-light"></i>
                            </div>
                        </div>

                        <!-- Card details panel -->
                        <div id="credit-card-details-fields" style="margin-top: 16px;">
                            <div class="form-grid">
                                <div class="form-group form-grid-full">
                                    <label for="card-num">Card Number *</label>
                                    <input type="text" id="card-num" placeholder="XXXX XXXX XXXX XXXX" required value="4111 2222 3333 4444">
                                </div>
                                <div class="form-group">
                                    <label for="card-exp">Expiration Date *</label>
                                    <input type="text" id="card-exp" placeholder="MM/YY" required value="12/28">
                                </div>
                                <div class="form-group">
                                    <label for="card-cvv">CVV *</label>
                                    <input type="password" id="card-cvv" placeholder="XXX" required value="123">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Order Totals summary sidebar -->
                <aside class="cart-summary-box">
                    <h3 class="cart-summary-title">Review Order</h3>
                    <div style="max-height: 180px; overflow-y: auto; margin-bottom: 20px;">
                        ${State.cart.map(item => {
                            const p = productsDb.find(prod => prod.id === item.id);
                            if (!p) return "";
                            return `
                                <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px;">
                                    <span>${escapeHtml(p.title)} (x${item.quantity})</span>
                                    <span>₹${(p.price * item.quantity).toFixed(2)}</span>
                                </div>
                            `;
                        }).join("")}
                    </div>
                    <hr style="margin-bottom: 16px; border: 0; border-top: 1px solid var(--border-color);">
                    <div class="drawer-totals" style="margin-bottom: 24px;">
                        <div class="totals-row">
                            <span>Subtotal:</span>
                            <span>₹${subtotal.toFixed(2)}</span>
                        </div>
                        ${State.appliedCoupon ? `
                            <div class="totals-row">
                                <span>Discount (${State.appliedCoupon.code}):</span>
                                <span class="text-success">-₹${discount.toFixed(2)}</span>
                            </div>
                        ` : ""}
                        <div class="totals-row">
                            <span>Shipping:</span>
                            <span>${shipping === 0 ? "FREE" : `₹${shipping.toFixed(2)}`}</span>
                        </div>
                        <hr style="margin: 8px 0; border: 0; border-top: 1px solid var(--border-color);">
                        <div class="totals-row total-row">
                            <span>Total:</span>
                            <span>₹${total.toFixed(2)}</span>
                        </div>
                    </div>

                    <button class="btn-primary btn-full text-center" onclick="processPlaceOrder()">Place Order & Pay</button>
                    <p style="font-size: 0.7rem; color: var(--text-light); text-align: center; margin-top: 12px;">
                        <i class="fa-solid fa-lock"></i> Your details are encrypted with 256-bit SSL technology.
                    </p>
                </aside>
            </div>
        </div>
    `;
}

function selectPaymentMethod(element, type) {
    document.querySelectorAll(".payment-method-card").forEach(card => {
        card.classList.remove("active");
        card.querySelector("i:last-child").className = "fa-regular fa-circle text-light";
    });

    element.classList.add("active");
    element.querySelector("i:last-child").className = "fa-solid fa-circle-dot text-accent";

    const cardFields = document.getElementById("credit-card-details-fields");
    if (type === "credit") {
        cardFields.style.display = "block";
    } else {
        cardFields.style.display = "none";
    }
}

function processPlaceOrder() {
    // Generate order ID
    const orderNum = "BBH-" + Math.floor(10000 + Math.random() * 90000);
    const date = new Date().toISOString().split("T")[0];
    
    let subtotal = State.cart.reduce((sum, item) => {
        const p = productsDb.find(prod => prod.id === item.id);
        return sum + (p ? p.price * item.quantity : 0);
    }, 0);
    let discount = State.appliedCoupon ? subtotal * State.appliedCoupon.rate : 0;
    let shipping = subtotal > 2000 ? 0 : 150.00;
    let total = subtotal - discount + shipping;

    const orderItems = State.cart.map(item => {
        const p = productsDb.find(prod => prod.id === item.id);
        return { title: p ? p.title : "Product", qty: item.quantity };
    });

    const newOrder = {
        orderId: orderNum,
        date: date,
        status: "Processing",
        total: total,
        items: orderItems
    };

    State.orders.unshift(newOrder);
    State.saveOrders();

    // Clear cart
    State.cart = [];
    State.appliedCoupon = null;
    State.saveCart();
    State.saveCoupon();

    // Show Confirmation Layout in content
    const container = document.getElementById("app-content");
    container.innerHTML = `
        <div class="container py-4 text-center">
            <div class="checkout-section" style="max-width: 600px; margin: 0 auto; padding: 48px;">
                <i class="fa-solid fa-circle-check text-success" style="font-size: 4rem; margin-bottom: 24px;"></i>
                <h1 class="text-primary">Order Confirmed!</h1>
                <p class="mt-1" style="font-size: 1.1rem; color: var(--text-main);">Thank you for your purchase from Bethel Bible House.</p>
                <p style="color: var(--text-muted); margin-top: 8px;">Your order has been placed successfully. A confirmation email with receipt copy has been sent to your inbox.</p>
                
                <div style="background-color: var(--bg-light); border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); padding: 16px; margin: 24px 0; text-align: left;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 8px;">
                        <span>Order ID:</span>
                        <strong>${orderNum}</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 8px;">
                        <span>Estimated Delivery:</span>
                        <strong>3 - 5 Business Days</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                        <span>Total Paid:</span>
                        <strong class="text-accent">₹${total.toFixed(2)}</strong>
                    </div>
                </div>

                <a href="#order-tracking?id=${orderNum}" class="btn-primary">Track Order</a>
                <a href="#shop" class="btn-secondary mt-1">Continue Shopping</a>
            </div>
        </div>
    `;

    showToast("Order placed successfully!", "success");
}

// Render: ABOUT Page
function renderAbout() {
    const app = document.getElementById("app-content");
    app.innerHTML = `
        <div class="container py-4">
            <div class="breadcrumbs">
                <a href="#home">Home</a>
                <span class="breadcrumbs-separator"><i class="fa-solid fa-chevron-right"></i></span>
                <span class="breadcrumbs-current">About Us</span>
            </div>

            <div class="about-hero">
                <h1>Our Story & Mission</h1>
                <p>Spreading the light of God's Word to families, ministries, and individuals since 1992.</p>
            </div>

            <section class="story-block">
                <div class="story-content">
                    <h2>Our Story</h2>
                    <p>Bethel Bible House was established in 1992 by a small community of theologians and pastors in Trichy, Tamil Nadu. What began as a humble library shelf in a church basement quickly expanded into a dedicated literature house committed to theological excellence and scriptural purity.</p>
                    <p>For over 34 years, we have worked directly with Bible publishers, seminaries, and missionary agencies to supply resources that build faith and encourage devotion.</p>
                </div>
                <div class="story-image-placeholder">
                    <i class="fa-solid fa-church"></i>
                </div>
            </section>

            <section class="story-block" style="grid-template-columns: 1fr 1fr;">
                <div class="story-image-placeholder">
                    <i class="fa-solid fa-heart-praying"></i>
                </div>
                <div class="story-content">
                    <h2>Our Mission & Ministry</h2>
                    <p>Our goal is not simply to sell books, but to encourage spiritual growth. We believe that regular, deep connection with scripture transforms hearts and empowers communities.</p>
                    <p>Every purchase made at Bethel Bible House goes directly to supporting church library kits, Sunday school curriculums, and local chaplain ministries in Trichy hospitals and rehabilitation centers.</p>
                </div>
            </section>

            <!-- Theological Statement banner -->
            <section class="scripture-banner mt-3">
                <blockquote style="font-size: 1.4rem;">"We are committed to providing resources that are biblically sound, historically grounded, and pastoral in application, helping you study the Word with confidence."</blockquote>
                <cite>— The Bethel Board of Elders</cite>
            </section>
        </div>
    `;
}

// Render: CONTACT Page
function renderContact() {
    const app = document.getElementById("app-content");
    app.innerHTML = `
        <div class="container py-4">
            <div class="breadcrumbs">
                <a href="#home">Home</a>
                <span class="breadcrumbs-separator"><i class="fa-solid fa-chevron-right"></i></span>
                <span class="breadcrumbs-current">Contact Us</span>
            </div>

            <h1 class="mb-3 text-primary text-center">Contact Bethel Bible House</h1>
            <p class="text-center text-muted mb-4" style="max-width: 600px; margin: 0 auto 32px auto;">
                Have questions about custom Bible engravings, church bulk pricing, or theological references? Reach out and our ministry coordinators will respond within 24 hours.
            </p>

            <div class="contact-grid">
                <aside class="contact-info-card">
                    <div class="contact-info-item">
                        <div class="contact-info-icon"><i class="fa-solid fa-location-dot"></i></div>
                        <div>
                            <h4>Store Address</h4>
                            <p style="font-size: 0.85rem; color: var(--text-muted);">No. 2/134, Bose Street,<br>South Kattur, Trichy - 620019</p>
                        </div>
                    </div>
                    <div class="contact-info-item">
                        <div class="contact-info-icon"><i class="fa-solid fa-phone"></i></div>
                        <div>
                            <h4>Phone Support</h4>
                            <p style="font-size: 0.85rem; color: var(--text-muted);">+91 9360779623 (Basker. L, MD)</p>
                        </div>
                    </div>
                    <div class="contact-info-item">
                        <div class="contact-info-icon"><i class="fa-solid fa-envelope"></i></div>
                        <div>
                            <h4>Email Enquiries</h4>
                            <p style="font-size: 0.85rem; color: var(--text-muted);">support@bethelbiblehouse.com</p>
                        </div>
                    </div>
                    <div class="contact-info-item">
                        <div class="contact-info-icon"><i class="fa-solid fa-clock"></i></div>
                        <div>
                            <h4>Business Hours</h4>
                            <p style="font-size: 0.85rem; color: var(--text-muted);">Mon - Sat: 9am - 6pm<br>Sunday: Closed for Worship</p>
                        </div>
                    </div>
                </aside>

                <div class="checkout-section">
                    <h3 class="mb-2"><i class="fa-solid fa-envelope-open-text text-accent"></i> Send Us an Inquiry</h3>
                    <form onsubmit="submitContactForm(event)" class="grid grid-2">
                        <div class="form-group">
                            <label for="contact-name">Full Name *</label>
                            <input type="text" id="contact-name" required placeholder="John Doe">
                        </div>
                        <div class="form-group">
                            <label for="contact-email">Email Address *</label>
                            <input type="email" id="contact-email" required placeholder="john@example.com">
                        </div>
                        <div class="form-group form-grid-full">
                            <label for="contact-subject">Subject</label>
                            <input type="text" id="contact-subject" placeholder="Bulk order quote, study guide question...">
                        </div>
                        <div class="form-group form-grid-full">
                            <label for="contact-msg">Message *</label>
                            <textarea id="contact-msg" rows="5" required placeholder="Describe your request..."></textarea>
                        </div>
                        <div class="form-grid-full">
                            <button type="submit" class="btn-primary">Submit Message</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
}

function submitContactForm(e) {
    e.preventDefault();
    showToast("Thank you! Your message has been sent to our customer care team.", "success");
    e.target.reset();
}

// Render: ACCOUNT/DASHBOARD Page
function renderAccount() {
    const app = document.getElementById("app-content");

    if (!State.session.isLoggedIn) {
        app.innerHTML = `
            <div class="container py-4">
                <div class="checkout-section" style="max-width: 480px; margin: 0 auto;">
                    <h2 class="mb-2 text-primary"><i class="fa-regular fa-user text-accent"></i> Customer Account Login</h2>
                    <form onsubmit="handleLoginSubmit(event)" class="grid">
                        <div class="form-group">
                            <label for="login-email">Email Address *</label>
                            <input type="email" id="login-email" required placeholder="sarah@example.com">
                        </div>
                        <div class="form-group">
                            <label for="login-pass">Password *</label>
                            <input type="password" id="login-pass" required placeholder="••••••••">
                        </div>
                        <button type="submit" class="btn-primary w-full">Sign In</button>
                    </form>
                    <p style="font-size: 0.75rem; color: var(--text-muted); text-align: center; margin-top: 16px;">
                        Demo Credentials: Use any email and password.
                    </p>
                </div>
            </div>
        `;
        return;
    }

    // Dashboard layout
    app.innerHTML = `
        <div class="container py-4">
            <div class="breadcrumbs">
                <a href="#home">Home</a>
                <span class="breadcrumbs-separator"><i class="fa-solid fa-chevron-right"></i></span>
                <span class="breadcrumbs-current">My Account</span>
            </div>

            <div class="section-header">
                <h2>Welcome Back, Member</h2>
                <button class="btn-secondary btn-sm" onclick="handleLogout()">Sign Out</button>
            </div>

            <div class="shop-layout">
                <!-- User Profile -->
                <aside class="filter-sidebar">
                    <h3 class="filter-title"><i class="fa-regular fa-address-card text-accent"></i> Profile Details</h3>
                    <div style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.8;">
                        <p><strong>Email:</strong> ${State.session.email}</p>
                        <p><strong>Account Type:</strong> Sanctuary Member</p>
                        <p><strong>Status:</strong> Active</p>
                        <p><strong>Join Date:</strong> July 2026</p>
                    </div>
                </aside>

                <!-- Orders History -->
                <div class="checkout-section">
                    <h3 class="mb-2 text-primary">Your Order History</h3>
                    ${State.orders.length === 0 ? `
                        <p style="color: var(--text-light); text-align: center; padding: 32px 0;">You haven't placed any orders yet.</p>
                    ` : `
                        <div class="table-responsive">
                            <table class="compare-table" style="font-size: 0.85rem;">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Date</th>
                                        <th>Items</th>
                                        <th>Status</th>
                                        <th>Total Paid</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${State.orders.map(o => `
                                        <tr>
                                            <td><strong>${o.orderId}</strong></td>
                                            <td>${o.date}</td>
                                            <td>
                                                ${o.items.map(i => `${escapeHtml(i.title)} (x${i.qty})`).join("<br>")}
                                            </td>
                                            <td>
                                                <span class="badge-tag" style="background: ${o.status === "Delivered" ? "#C8E6C9; color: #256029" : "#FFF9C4; color: #F57F17"};">
                                                    ${o.status}
                                                </span>
                                            </td>
                                            <td>₹${o.total.toFixed(2)}</td>
                                            <td>
                                                <a href="#order-tracking?id=${o.orderId}" class="btn-text-link btn-sm">Track</a>
                                            </td>
                                        </tr>
                                    `).join("")}
                                </tbody>
                            </table>
                        </div>
                    `}
                </div>
            </div>
        </div>
    `;
}

function handleLoginSubmit(e) {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    State.session = { isLoggedIn: true, email: email };
    State.saveSession();
    showToast("Signed in successfully!", "success");
    renderAccount();
}

function handleLogout() {
    State.session = { isLoggedIn: false, email: "" };
    State.saveSession();
    showToast("Signed out successfully.", "info");
    renderAccount();
}

// Render: ORDER TRACKING Page
function renderOrderTracking(params) {
    const orderIdParam = params.id || "";
    const app = document.getElementById("app-content");

    let foundOrder = null;
    if (orderIdParam) {
        foundOrder = State.orders.find(o => o.orderId === orderIdParam);
    }

    app.innerHTML = `
        <div class="container py-4">
            <div class="breadcrumbs">
                <a href="#home">Home</a>
                <span class="breadcrumbs-separator"><i class="fa-solid fa-chevron-right"></i></span>
                <span class="breadcrumbs-current">Order Tracking</span>
            </div>

            <div class="checkout-section" style="max-width: 600px; margin: 0 auto;">
                <h2 class="mb-2 text-primary text-center"><i class="fa-solid fa-truck-ramp-box text-accent"></i> Track Your Order</h2>
                <p class="text-center text-muted mb-3" style="font-size: 0.85rem;">Enter your Order reference ID (e.g. BBH-98431) to view processing stages.</p>
                
                <div style="display: flex; gap: 12px; margin-bottom: 24px;">
                    <input type="text" id="track-id-input" value="${orderIdParam}" placeholder="BBH-XXXXX" style="flex:1; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); padding: 10px 14px; background: var(--bg-card);">
                    <button class="btn-primary" onclick="lookupTrackOrder()">Track Status</button>
                </div>

                ${orderIdParam ? (foundOrder ? `
                    <div style="border-top: 1px solid var(--border-color); padding-top: 24px;">
                        <h4 class="mb-2">Order Status for <strong>${orderIdParam}</strong></h4>
                        
                        <!-- Progress steps -->
                        <div style="display: flex; flex-direction: column; gap: 20px; margin-top: 16px;">
                            <div style="display: flex; gap: 16px; align-items: flex-start;">
                                <div style="width: 24px; height: 24px; border-radius: 50%; background: var(--color-success); color: white; display: flex; align-items: center; justify-content: center; font-size: 0.8rem;"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <h5>Order Placed</h5>
                                    <p style="font-size: 0.75rem; color: var(--text-muted);">Confirmed on ${foundOrder.date}</p>
                                </div>
                            </div>
                            
                            <div style="display: flex; gap: 16px; align-items: flex-start;">
                                <div style="width: 24px; height: 24px; border-radius: 50%; background: ${foundOrder.status !== "Cancelled" ? "var(--color-success)" : "var(--border-color)"}; color: white; display: flex; align-items: center; justify-content: center; font-size: 0.8rem;">
                                    <i class="fa-solid ${foundOrder.status === "Delivered" ? "fa-check" : "fa-ellipsis"}"></i>
                                </div>
                                <div>
                                    <h5>Processing & Packaging</h5>
                                    <p style="font-size: 0.75rem; color: var(--text-muted);">Verifying stock items and wrapping</p>
                                </div>
                            </div>

                            <div style="display: flex; gap: 16px; align-items: flex-start;">
                                <div style="width: 24px; height: 24px; border-radius: 50%; background: ${foundOrder.status === "Delivered" ? "var(--color-success)" : "var(--border-color)"}; color: white; display: flex; align-items: center; justify-content: center; font-size: 0.8rem;">
                                    <i class="fa-solid ${foundOrder.status === "Delivered" ? "fa-check" : "fa-truck"}"></i>
                                </div>
                                <div class="step-content">
                                    <p style="font-weight: 600; font-size: 0.85rem;">In Transit</p>
                                    <p style="font-size: 0.75rem; color: var(--text-muted);">In transit to Trichy distribution hub</p>
                                </div>
                            </div>

                            <div style="display: flex; gap: 16px; align-items: flex-start;">
                                <div style="width: 24px; height: 24px; border-radius: 50%; background: ${foundOrder.status === "Delivered" ? "var(--color-success)" : "var(--border-color)"}; color: white; display: flex; align-items: center; justify-content: center; font-size: 0.8rem;">
                                    <i class="fa-solid ${foundOrder.status === "Delivered" ? "fa-house-chimney-check" : "fa-house"}"></i>
                                </div>
                                <div>
                                    <h5>Delivered</h5>
                                    <p style="font-size: 0.75rem; color: var(--text-muted);">${foundOrder.status === "Delivered" ? "Handed over directly to resident" : "Pending arrival estimate"}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ` : `
                    <div style="text-align: center; padding: 24px; border-top: 1px solid var(--border-color); color: var(--text-light);">
                        <i class="fa-solid fa-triangle-exclamation" style="font-size: 2rem; margin-bottom: 8px;"></i>
                        <p>No order found matching "${orderIdParam}"</p>
                    </div>
                `) : ""}
            </div>
        </div>
    `;
}

function lookupTrackOrder() {
    const id = document.getElementById("track-id-input").value.trim();
    if (!id) {
        showToast("Please enter an Order ID.", "warning");
        return;
    }
    navigateTo(`#order-tracking?id=${id}`);
}

// Render: BLOG Section
function renderBlog() {
    const app = document.getElementById("app-content");
    app.innerHTML = `
        <div class="container py-4">
            <h1 class="mb-3 text-primary text-center">Bethel Bible House Blog</h1>
            <p class="text-center text-muted mb-4" style="max-width: 600px; margin: 0 auto 32px auto;">Pastoral essays, scripture study blueprints, and Christian living reviews.</p>
            
            <div class="grid grid-3">
                <div class="blog-card">
                    <div class="blog-image-mock" style="background: linear-gradient(135deg, #1E3A8A 0%, #0F172A 100%)">
                        <i class="fa-solid fa-scroll"></i>
                    </div>
                    <div class="blog-info">
                        <span class="blog-meta">July 15, 2026 • By Pastor Thomas</span>
                        <h3>How to Choose the Right Study Bible</h3>
                        <p>ESV, KJV, or NIV? We break down the core translation models and study note systems to guide your daily theological study.</p>
                        <a href="#blog" class="btn-text-link">Read Essay <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>

                <div class="blog-card">
                    <div class="blog-image-mock" style="background: linear-gradient(135deg, #4A2E1B 0%, #28190E 100%)">
                        <i class="fa-solid fa-dove"></i>
                    </div>
                    <div class="blog-info">
                        <span class="blog-meta">July 02, 2026 • By Sarah Jenkins</span>
                        <h3>Spiritual Rhythms for Busy Families</h3>
                        <p>Simple ways to incorporate daily scripture reading, children's devotionals, and bedtime prayers into busy weekly routines.</p>
                        <a href="#blog" class="btn-text-link">Read Essay <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>

                <div class="blog-card">
                    <div class="blog-image-mock" style="background: linear-gradient(135deg, #2D5A27 0%, #173514 100%)">
                        <i class="fa-solid fa-book-bible"></i>
                    </div>
                    <div class="blog-info">
                        <span class="blog-meta">June 18, 2026 • By Prof. David</span>
                        <h3>The Art of Memorizing Scripture</h3>
                        <p>Proven techniques to write scripture on your heart using index cards, digital tools, and choral repetition styles.</p>
                        <a href="#blog" class="btn-text-link">Read Essay <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Render: EVENTS Page
function renderEvents() {
    const app = document.getElementById("app-content");
    app.innerHTML = `
        <div class="container py-4">
            <h1 class="mb-3 text-primary text-center">Church & Community Events</h1>
            <p class="text-center text-muted mb-4" style="max-width: 600px; margin: 0 auto 32px auto;">Gathering with local congregations in Trichy to study and grow together.</p>

            <div class="grid grid-2">
                <div class="checkout-section">
                    <span class="badge-tag bestseller">August 12, 2026</span>
                    <h3 class="mt-1">Annual Church Sunday School Fair</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin: 12px 0;">We host representatives from 20+ local Tamil Nadu churches. Exploring curriculum guides, communion elements, and teacher training tools. Registration is free.</p>
                    <button class="btn-primary btn-sm" onclick="showToast('RSVP Registered! We look forward to seeing you.', 'success')">RSVP Register</button>
                </div>
                
                <div class="checkout-section">
                    <span class="badge-tag bestseller">September 05, 2026</span>
                    <h3 class="mt-1">Theology & Apologetics Evening Seminar</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin: 12px 0;">Join us for an evening of apologetics discussion led by local seminary professors. Discussing faith in a modern scientific world. Free copy of pack resources provided.</p>
                    <button class="btn-primary btn-sm" onclick="showToast('RSVP Registered! We look forward to seeing you.', 'success')">RSVP Register</button>
                </div>
            </div>
        </div>
    `;
}

// Render: BULK ORDER Page
function renderBulkOrder() {
    const app = document.getElementById("app-content");
    app.innerHTML = `
        <div class="container py-4">
            <div class="breadcrumbs">
                <a href="#home">Home</a>
                <span class="breadcrumbs-separator"><i class="fa-solid fa-chevron-right"></i></span>
                <span class="breadcrumbs-current">Bulk Ordering</span>
            </div>

            <div class="checkout-section" style="max-width: 720px; margin: 0 auto;">
                <h2 class="mb-2 text-primary"><i class="fa-solid fa-church text-accent"></i> Church Bulk Ordering & Tax-Exemption</h2>
                <p class="text-muted mb-3" style="font-size: 0.85rem;">Are you buying Bibles, hymnals, or communion supplies for your parish? We offer graduated discounts: 15% off orders of 10+ items, and 25% off orders of 50+ items.</p>
                
                <form onsubmit="submitBulkRequest(event)" class="grid grid-2">
                    <div class="form-group">
                        <label for="bulk-church">Church / Organization Name *</label>
                        <input type="text" id="bulk-church" required placeholder="Grace Fellowship Church">
                    </div>
                    <div class="form-group">
                        <label for="bulk-contact">Contact Name *</label>
                        <input type="text" id="bulk-contact" required placeholder="Deacon John">
                    </div>
                    <div class="form-group">
                        <label for="bulk-email">Email Address *</label>
                        <input type="email" id="bulk-email" required placeholder="deacon@grace.org">
                    </div>
                    <div class="form-group">
                        <label for="bulk-qty">Approximate Quantity Needed *</label>
                        <select id="bulk-qty">
                            <option value="10-49">10 - 49 items (15% discount)</option>
                            <option value="50-100">50 - 100 items (25% discount)</option>
                            <option value="100+">100+ items (Custom Quote)</option>
                        </select>
                    </div>
                    <div class="form-group form-grid-full">
                        <label for="bulk-items">List of Bibles or Products Needed *</label>
                        <textarea id="bulk-items" rows="3" required placeholder="E.g. 40 ESV Study Bibles, Hardcover..."></textarea>
                    </div>
                    <div class="form-group form-grid-full">
                        <label for="bulk-tax">Tax-Exempt Certificate Number (Optional)</label>
                        <input type="text" id="bulk-tax" placeholder="E.g. TE-9843-MI">
                    </div>
                    <div class="form-grid-full">
                        <button type="submit" class="btn-primary w-full">Request Bulk Quote</button>
                    </div>
                </form>
            </div>
        </div>
    `;
}

function submitBulkRequest(e) {
    e.preventDefault();
    showToast("Bulk quote request submitted! Our ministry team will review and email your proposal.", "success");
    e.target.reset();
}

// Render: GIFT CARDS Page
function renderGiftCards() {
    const app = document.getElementById("app-content");
    app.innerHTML = `
        <div class="container py-4">
            <div class="checkout-section" style="max-width: 500px; margin: 0 auto; text-align: center;">
                <i class="fa-solid fa-gift text-accent" style="font-size: 3.5rem; margin-bottom: 16px;"></i>
                <h2 class="text-primary mb-1">Bethel E-Gift Cards</h2>
                <p class="text-muted mb-3" style="font-size: 0.85rem;">Share the blessing of scripture. Recipient receives a secure redeem code instantly via email.</p>
                
                <div class="grid" style="text-align: left;">
                    <div class="form-group">
                        <label>Select Amount</label>
                        <select id="gift-card-amount">
                            <option value="1000">₹1000.00 Gift Card</option>
                            <option value="2000" selected>₹2000.00 Gift Card</option>
                            <option value="5000">₹5000.00 Gift Card</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="gift-email">Recipient Email Address *</label>
                        <input type="email" id="gift-email" required placeholder="friend@example.com">
                    </div>
                    <div class="form-group">
                        <label for="gift-msg">Blessing Note (Optional)</label>
                        <input type="text" id="gift-msg" placeholder="May God bless your study!">
                    </div>
                    <button class="btn-primary w-full" onclick="purchaseGiftCard()">Purchase Gift Card</button>
                </div>
            </div>
        </div>
    `;
}

function purchaseGiftCard() {
    const email = document.getElementById("gift-email").value;
    const amount = document.getElementById("gift-card-amount").value;

    if (!email) {
        showToast("Please enter recipient email address.", "warning");
        return;
    }
    showToast(`Added ₹${amount}.00 Gift Card for ${email} to cart!`, "success");
    
    // Create custom item representation in Cart state
    State.cart.push({ id: 14,
        image: "assets/Bibles/corrected/photo_2026-07-21_16-34-29.png", quantity: 1 }); // Seed mug representation as placeholder
    State.saveCart();
    navigateTo("#cart");
}
