/* ==========================================================================
   [STORE NAME] — Storefront Functionality & Product Catalog
   Vanilla JavaScript (runs locally by opening index.html in any browser)
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. STORE CONFIGURATION (EDIT THESE PLACEHOLDERS FIRST)
   -------------------------------------------------------------------------- */
const STORE_CONFIG = {
  storeName: "[STORE NAME]",
  // Replace "[OWNER WHATSAPP NUMBER]" with your 10-digit Indian number + country code 91
  // Example once ready: "919876543210" (no + sign or spaces needed)
  whatsappNumber: "[OWNER WHATSAPP NUMBER]",
};

/* --------------------------------------------------------------------------
   2. PRODUCT CATEGORIES
   Used to generate the Featured Categories section and filter buttons.
   -------------------------------------------------------------------------- */
const CATEGORIES = [
  {
    name: "Ladies Handbags",
    image: "images/handbag-tote.jpg",
  },
  {
    name: "School Bags",
    image: "images/school-bag.jpg",
  },
  {
    name: "College Bags",
    image: "images/college-backpack.jpg",
  },
  {
    name: "Backpacks",
    image: "images/college-backpack.jpg",
  },
  {
    name: "Travel Bags",
    image: "images/travel-duffel.svg",
  },
  {
    name: "Luggage",
    image: "images/luggage-trolley.jpg",
  },
  {
    name: "Accessories",
    image: "images/bag-accessories.jpg",
  },
];

/* --------------------------------------------------------------------------
   3. PRODUCT CATALOG ARRAY
   HOW TO ADD, EDIT, OR REMOVE PRODUCTS:
   - To EDIT a product: Update its name, price, colours, sizes, or image path below.
   - To REMOVE a product: Delete its { ... } object block from the array.
   - To ADD a product: Copy the template below, paste it inside PRODUCTS, and
     update each field with your real product details and image filename.

   PRODUCT TEMPLATE:
   {
     id: "unique-bag-id",
     name: "Product Name",
     category: "Ladies Handbags", // Must match one of the categories above
     price: "₹1,499",             // Replace placeholder with your actual price
     shortDescription: "Brief 1-line summary shown on the product card.",
     description: "Full description shown inside the View Details modal.",
     colours: ["Tan", "Black"],
     sizes: ["Medium", "Large"],  // Use [] if size options are not applicable
     highlights: [
       "Material or fabric detail",
       "Pocket / compartment detail",
       "Strap or warranty detail"
     ],
     image: "images/your-photo.jpg",
     isBestseller: false          // Set to true to feature in Best-Selling Bags
   },
   -------------------------------------------------------------------------- */
const PRODUCTS = [
  {
    id: "structured-everyday-tote",
    name: "Structured Everyday Tote Bag",
    category: "Ladies Handbags",
    price: "₹[1,899]",
    shortDescription: "Spacious structured handbag with zip closure and twin shoulder handles.",
    description:
      "Designed for workdays and city errands, this structured ladies tote comfortably holds a notebook, water bottle, cosmetics pouch, and daily essentials while keeping its polished shape.",
    colours: ["Cognac Tan", "Classic Black", "Olive"],
    sizes: ["Regular (Fits 13\" Tablet)", "Large (Fits 14\" Laptop)"],
    highlights: [
      "Durable textured vegan leatherette exterior",
      "Smooth top zipper with inner zip & slip pockets",
      "Comfortable reinforced shoulder straps",
    ],
    image: "images/handbag-tote.jpg",
    isBestseller: true,
  },
  {
    id: "quilted-crossbody-sling",
    name: "Quilted Crossbody Sling Bag",
    category: "Ladies Handbags",
    price: "₹[1,249]",
    shortDescription: "Compact quilted sling with adjustable strap for festive & casual outings.",
    description:
      "Lightweight yet roomy enough for your smartphone, compact wallet, keys, and sunglasses. Features subtle gold-tone hardware and an easy-adjust crossbody strap.",
    colours: ["Emerald Green", "Ivory Cream", "Wine"],
    sizes: [],
    highlights: [
      "Soft diamond-quilted finish",
      "Dual compartments for neat organization",
      "Detachable and adjustable crossbody strap",
    ],
    image: "images/handbag-sling.svg",
    isBestseller: false,
  },
  {
    id: "ergonomic-junior-school-pack",
    name: "Ergonomic Junior School Bag",
    category: "School Bags",
    price: "₹[1,199]",
    shortDescription: "Padded back support, 3 spacious compartments, and twin bottle holders.",
    description:
      "Built for school students who carry books, lunch boxes, and stationery daily. Breathable mesh padding reduces shoulder strain while water-resistant fabric protects notebooks.",
    colours: ["Navy & Tan", "Royal Blue", "Maroon"],
    sizes: ["Primary (18L)", "Middle School (24L)"],
    highlights: [
      "Water-resistant polyester fabric",
      "Breathable cushioned shoulder straps & back panel",
      "Reflective front strip for evening visibility",
    ],
    image: "images/school-bag.jpg",
    isBestseller: true,
  },
  {
    id: "campus-shield-school-bag",
    name: "All-Weather Senior School Backpack",
    category: "School Bags",
    price: "₹[1,450]",
    shortDescription: "High-capacity multi-pocket school bag with reinforced base.",
    description:
      "Ideal for high school students carrying heavy textbooks and sports gear. Includes a quick-access front organizer pocket and sturdy bar-tacked stitching at stress points.",
    colours: ["Midnight Navy", "Charcoal Black"],
    sizes: ["28L", "32L"],
    highlights: [
      "Heavy-duty dual-runner zippers",
      "Dedicated front geometry & stationery pocket",
      "Reinforced bottom panel for extra durability",
    ],
    image: "images/school-bag.jpg",
    isBestseller: false,
  },
  {
    id: "minimalist-college-laptop-pack",
    name: "Minimalist Laptop College Bag",
    category: "College Bags",
    price: "₹[1,599]",
    shortDescription: "Sleek water-resistant canvas pack with padded 15.6\" laptop sleeve.",
    description:
      "Made for college campuses, coaching classes, and daily commutes. Combines clean minimalist styling with smart internal compartments for laptops, chargers, and registers.",
    colours: ["Charcoal Grey", "Deep Olive", "Matte Black"],
    sizes: ["24L (Fits 15.6\" Laptop)"],
    highlights: [
      "Padded shock-absorbing laptop compartment",
      "Water-repellent coated canvas fabric",
      "Hidden rear pocket for valuables & metro cards",
    ],
    image: "images/college-backpack.jpg",
    isBestseller: true,
  },
  {
    id: "urban-daypack-college",
    name: "Everyday Campus Daypack",
    category: "College Bags",
    price: "₹[1,299]",
    shortDescription: "Lightweight college backpack with easy-access front zip pouch.",
    description:
      "A fuss-free everyday college bag that balances style and comfort. Great for carrying notebooks, a tablet, tiffin box, and umbrella without feeling bulky.",
    colours: ["Slate Grey", "Sand Beige", "Navy"],
    sizes: ["22L"],
    highlights: [
      "Featherlight build for all-day campus wear",
      "Side stretch pocket for 1L water bottle",
      "Soft-touch inner lining",
    ],
    image: "images/college-backpack.jpg",
    isBestseller: false,
  },
  {
    id: "commuter-pro-backpack",
    name: "All-Weather Commuter Backpack",
    category: "Backpacks",
    price: "₹[1,999]",
    shortDescription: "Office-ready multi-compartment backpack with trolley pass-through strap.",
    description:
      "Crafted for working professionals and daily travellers. Keeps laptops, documents, power banks, and clothes neatly separated with a clean executive silhouette.",
    colours: ["Graphite", "Espresso Brown", "Black"],
    sizes: ["26L", "30L"],
    highlights: [
      "Dedicated padded laptop & tablet sleeves",
      "Luggage trolley strap on the back panel",
      "Quick-access top pocket for sunglasses or keys",
    ],
    image: "images/college-backpack.jpg",
    isBestseller: true,
  },
  {
    id: "weekend-cabin-duffel",
    name: "Weekend Cabin Duffel Bag",
    category: "Travel Bags",
    price: "₹[2,299]",
    shortDescription: "Roomy 2–3 day travel duffel with leatherette trim and shoe pocket.",
    description:
      "Whether it is a weekend getaway, wedding trip, or overnight train journey, this structured travel duffel fits effortlessly into overhead compartments and car boots.",
    colours: ["Olive & Saddle Brown", "Charcoal & Black"],
    sizes: ["38L (Cabin Friendly)", "48L (Weekender)"],
    highlights: [
      "Separate zippered side compartment for footwear",
      "Padded detachable shoulder strap & grab handles",
      "Protective bottom studs to keep fabric clean",
    ],
    image: "images/travel-duffel.svg",
    isBestseller: true,
  },
  {
    id: "expandable-family-holdall",
    name: "Expandable Family Travel Holdall",
    category: "Travel Bags",
    price: "₹[2,599]",
    shortDescription: "Heavy-duty soft travel bag with expandable main compartment.",
    description:
      "Designed for longer family trips where extra packing space matters. Wide U-shaped opening makes packing folded clothes effortless.",
    colours: ["Deep Brown", "Navy Blue"],
    sizes: ["55L"],
    highlights: [
      "Expandable gusset adds extra packing capacity",
      "High-tensile webbing straps for heavy loads",
      "Lockable main zipper sliders",
    ],
    image: "images/travel-duffel.svg",
    isBestseller: false,
  },
  {
    id: "hardshell-cabin-trolley",
    name: "Hard-Shell 4-Wheel Cabin Trolley",
    category: "Luggage",
    price: "₹[3,799]",
    shortDescription: "Scratch-resistant polycarbonate suitcase with 360° spinner wheels.",
    description:
      "Engineered for smooth movement across airports and railway platforms. Features a telescopic aluminium handle, built-in number lock, and tidy zippered interior dividers.",
    colours: ["Forest Green", "Champagne Beige", "Midnight Black"],
    sizes: ["Cabin (55 cm)", "Medium (65 cm)", "Large (75 cm)"],
    highlights: [
      "4 silent 360-degree double spinner wheels",
      "Integrated 3-dial combination lock",
      "Cross-ribbon compression straps inside",
    ],
    image: "images/luggage-trolley.jpg",
    isBestseller: true,
  },
  {
    id: "checkin-spinner-luggage",
    name: "Family Check-In Spinner Suitcase",
    category: "Luggage",
    price: "₹[4,999]",
    shortDescription: "Generous check-in hard luggage built for domestic & international trips.",
    description:
      "Spacious check-in trolley crafted to handle long journeys with confidence. Impact-resistant outer shell paired with smooth-gliding wheels for effortless handling.",
    colours: ["Forest Green", "Steel Blue"],
    sizes: ["Medium (65 cm)", "Large (75 cm)"],
    highlights: [
      "Impact-resistant lightweight hard shell",
      "Side & top cushioned grab handles",
      "Dual mesh organizer pockets inside",
    ],
    image: "images/luggage-trolley.jpg",
    isBestseller: false,
  },
  {
    id: "everyday-wallet-organizer-set",
    name: "Wallet & Travel Organizer Pouch Set",
    category: "Accessories",
    price: "₹[899]",
    shortDescription: "Coordinated bi-fold wallet, slim cardholder, and zip travel pouch.",
    description:
      "Keep cash, cards, cables, and small travel essentials neatly organized inside your handbag or backpack. Makes a practical everyday set or thoughtful gift.",
    colours: ["Cognac Brown", "Classic Black", "Tan"],
    sizes: [],
    highlights: [
      "Multiple card slots & full-length currency pocket",
      "Compact zip pouch for earphones, chargers & coins",
      "Smooth pebbled leatherette finish",
    ],
    image: "images/bag-accessories.jpg",
    isBestseller: false,
  },
];

/* --------------------------------------------------------------------------
   4. STATE & DOM REFERENCES
   -------------------------------------------------------------------------- */
let activeCategory = "All";
let searchQuery = "";
let activeModalProduct = null;
let selectedColour = "";
let selectedSize = "";

const dom = {
  siteHeader: document.getElementById("siteHeader"),
  mainNav: document.getElementById("mainNav"),
  mobileMenuToggle: document.getElementById("mobileMenuToggle"),
  navLinks: document.querySelectorAll(".nav-link"),

  categoriesGrid: document.getElementById("categoriesGrid"),
  bestsellersGrid: document.getElementById("bestsellersGrid"),
  allProductsGrid: document.getElementById("allProductsGrid"),
  categoryFilters: document.getElementById("categoryFilters"),
  productSearchInput: document.getElementById("productSearchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  catalogCount: document.getElementById("catalogCount"),
  emptyState: document.getElementById("emptyState"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),

  productModal: document.getElementById("productModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  modalProductImage: document.getElementById("modalProductImage"),
  modalProductCategory: document.getElementById("modalProductCategory"),
  modalProductTitle: document.getElementById("modalProductTitle"),
  modalProductPrice: document.getElementById("modalProductPrice"),
  modalProductDescription: document.getElementById("modalProductDescription"),
  modalColoursGroup: document.getElementById("modalColoursGroup"),
  modalColoursList: document.getElementById("modalColoursList"),
  selectedColourLabel: document.getElementById("selectedColourLabel"),
  modalSizesGroup: document.getElementById("modalSizesGroup"),
  modalSizesList: document.getElementById("modalSizesList"),
  selectedSizeLabel: document.getElementById("selectedSizeLabel"),
  modalHighlights: document.getElementById("modalHighlights"),
  modalWhatsappBtn: document.getElementById("modalWhatsappBtn"),

  headerWhatsappBtn: document.getElementById("headerWhatsappBtn"),
  offerWhatsappBtn: document.getElementById("offerWhatsappBtn"),
  contactWhatsappBtn: document.getElementById("contactWhatsappBtn"),
  mapLocationWhatsappBtn: document.getElementById("mapLocationWhatsappBtn"),
  footerWhatsappBtn: document.getElementById("footerWhatsappBtn"),
  floatingWhatsappBtn: document.getElementById("floatingWhatsappBtn"),
  headerSearchBtn: document.getElementById("headerSearchBtn"),
  currentYear: document.getElementById("currentYear"),
};

/* --------------------------------------------------------------------------
   5. IMAGE PLACEHOLDER FALLBACK
   Ensures clean visuals even if an image file has not been added yet.
   -------------------------------------------------------------------------- */
function getFallbackImageUri(labelText) {
  const safeLabel = String(labelText || "Product Photo").replace(/[<>&"]/g, "");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="#f5f1eb"/>
      <rect x="40" y="40" width="520" height="520" rx="24" fill="#faf8f5" stroke="#dfd7cb" stroke-width="2" stroke-dasharray="10 8"/>
      <path d="M235 235h130l14 145H221l14-145z" fill="none" stroke="#9a6b42" stroke-width="8" stroke-linejoin="round"/>
      <path d="M262 235v-22a38 38 0 0 1 76 0v22" fill="none" stroke="#1c2a24" stroke-width="8" stroke-linecap="round"/>
      <text x="300" y="445" font-family="Arial, sans-serif" font-size="22" font-weight="600" fill="#1c2a24" text-anchor="middle">${safeLabel}</text>
      <text x="300" y="478" font-family="Arial, sans-serif" font-size="15" fill="#777269" text-anchor="middle">Image Placeholder — Replace in images/ folder</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function attachImageFallback(imgElement, labelText) {
  imgElement.addEventListener(
    "error",
    () => {
      imgElement.src = getFallbackImageUri(labelText);
    },
    { once: true }
  );
}

/* --------------------------------------------------------------------------
   6. WHATSAPP ORDER & ENQUIRY HELPERS
   Uses [OWNER WHATSAPP NUMBER] placeholder cleanly until replaced by owner.
   -------------------------------------------------------------------------- */
function getFormattedWhatsAppNumber() {
  const raw = STORE_CONFIG.whatsappNumber.trim();
  // Keep placeholder intact until the owner replaces it with a real phone number
  if (raw.includes("[") || raw.includes("]")) {
    return raw;
  }
  return raw.replace(/[^\d]/g, "");
}

function openWhatsAppWithMessage(messageText) {
  const targetNumber = getFormattedWhatsAppNumber();
  const encodedText = encodeURIComponent(messageText);
  const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodedText}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}

function orderProductOnWhatsApp(product, colour = "", size = "") {
  const variantDetails = [];
  if (colour) variantDetails.push(`Colour: ${colour}`);
  if (size) variantDetails.push(`Size: ${size}`);

  const variantLine = variantDetails.length
    ? `\nPreferences: ${variantDetails.join(" | ")}`
    : "";

  const message =
    `Hello ${STORE_CONFIG.storeName}, I would like to order / enquire about:\n` +
    `• Product: ${product.name}\n` +
    `• Category: ${product.category}\n` +
    `• Price: ${product.price}` +
    `${variantLine}\n\n` +
    `Please share availability and ordering details.`;

  openWhatsAppWithMessage(message);
}

/* --------------------------------------------------------------------------
   7. RENDERING: CATEGORIES, PRODUCT CARDS & FILTERS
   -------------------------------------------------------------------------- */
function renderCategories() {
  dom.categoriesGrid.innerHTML = "";

  CATEGORIES.forEach((cat) => {
    const count = PRODUCTS.filter((p) => p.category === cat.name).length;

    const card = document.createElement("button");
    card.type = "button";
    card.className = "category-card";
    card.setAttribute("aria-label", `Filter by ${cat.name}`);

    card.innerHTML = `
      <div class="category-thumb">
        <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
      </div>
      <div class="category-info">
        <h3 class="category-name">${cat.name}</h3>
        <span class="category-count">${count} ${count === 1 ? "item" : "items"}</span>
      </div>
    `;

    const img = card.querySelector("img");
    attachImageFallback(img, cat.name);

    // Clicking a featured category jumps to Products and activates its filter
    card.addEventListener("click", () => {
      setActiveCategory(cat.name);
      document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    });

    dom.categoriesGrid.appendChild(card);
  });
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const badgeHtml = product.isBestseller
    ? `<span class="product-badge">Best Seller</span>`
    : "";

  card.innerHTML = `
    <div class="product-media" role="button" tabindex="0" aria-label="View details for ${product.name}">
      ${badgeHtml}
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
    </div>
    <div class="product-body">
      <span class="product-category-label">${product.category}</span>
      <h3 class="product-title" role="button" tabindex="0">${product.name}</h3>
      <p class="product-price">${product.price}</p>
      <p class="product-desc">${product.shortDescription}</p>
      <div class="product-actions">
        <button type="button" class="btn btn-outline view-details-btn">View Details</button>
        <button type="button" class="btn btn-whatsapp whatsapp-order-btn">WhatsApp Order</button>
      </div>
    </div>
  `;

  const img = card.querySelector("img");
  attachImageFallback(img, product.name);

  // Open Product Details Modal
  const openDetails = () => openProductModal(product);
  card.querySelector(".product-media").addEventListener("click", openDetails);
  card.querySelector(".product-title").addEventListener("click", openDetails);
  card.querySelector(".view-details-btn").addEventListener("click", openDetails);

  // Keyboard accessibility on media & title
  [card.querySelector(".product-media"), card.querySelector(".product-title")].forEach((el) => {
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDetails();
      }
    });
  });

  // Direct WhatsApp Order button
  card.querySelector(".whatsapp-order-btn").addEventListener("click", () => {
    orderProductOnWhatsApp(product);
  });

  return card;
}

function renderBestsellers() {
  dom.bestsellersGrid.innerHTML = "";
  const bestsellers = PRODUCTS.filter((product) => product.isBestseller);

  bestsellers.forEach((product) => {
    dom.bestsellersGrid.appendChild(createProductCard(product));
  });
}

function renderCategoryFilterButtons() {
  dom.categoryFilters.innerHTML = "";
  const filterNames = ["All", ...CATEGORIES.map((c) => c.name)];

  filterNames.forEach((name) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn${activeCategory === name ? " active" : ""}`;
    btn.textContent = name;
    btn.dataset.category = name;

    btn.addEventListener("click", () => {
      setActiveCategory(name);
    });

    dom.categoryFilters.appendChild(btn);
  });
}

function setActiveCategory(categoryName) {
  activeCategory = categoryName;

  // Update active button state
  const buttons = dom.categoryFilters.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === activeCategory);
  });

  renderFilteredProducts();
}

function renderFilteredProducts() {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    const searchableText = [
      product.name,
      product.category,
      product.shortDescription,
      product.description,
      ...(product.colours || []),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      normalizedQuery === "" || searchableText.includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  dom.allProductsGrid.innerHTML = "";

  if (filtered.length === 0) {
    dom.emptyState.hidden = false;
    dom.catalogCount.textContent = "0 bags found";
    return;
  }

  dom.emptyState.hidden = true;
  dom.catalogCount.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} products`;

  filtered.forEach((product) => {
    dom.allProductsGrid.appendChild(createProductCard(product));
  });
}

/* --------------------------------------------------------------------------
   8. PRODUCT DETAILS MODAL
   -------------------------------------------------------------------------- */
function openProductModal(product) {
  activeModalProduct = product;
  selectedColour = product.colours && product.colours.length ? product.colours[0] : "";
  selectedSize = product.sizes && product.sizes.length ? product.sizes[0] : "";

  dom.modalProductImage.src = product.image;
  dom.modalProductImage.alt = product.name;
  attachImageFallback(dom.modalProductImage, product.name);

  dom.modalProductCategory.textContent = product.category;
  dom.modalProductTitle.textContent = product.name;
  dom.modalProductPrice.textContent = product.price;
  dom.modalProductDescription.textContent = product.description;

  // Render Colour Selector
  if (product.colours && product.colours.length > 0) {
    dom.modalColoursGroup.hidden = false;
    dom.selectedColourLabel.textContent = selectedColour;
    dom.modalColoursList.innerHTML = "";

    product.colours.forEach((colour) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `option-pill${colour === selectedColour ? " selected" : ""}`;
      pill.textContent = colour;

      pill.addEventListener("click", () => {
        selectedColour = colour;
        dom.selectedColourLabel.textContent = colour;
        dom.modalColoursList
          .querySelectorAll(".option-pill")
          .forEach((p) => p.classList.toggle("selected", p === pill));
      });

      dom.modalColoursList.appendChild(pill);
    });
  } else {
    dom.modalColoursGroup.hidden = true;
  }

  // Render Size Selector (hidden when sizes array is empty)
  if (product.sizes && product.sizes.length > 0) {
    dom.modalSizesGroup.hidden = false;
    dom.selectedSizeLabel.textContent = selectedSize;
    dom.modalSizesList.innerHTML = "";

    product.sizes.forEach((size) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `option-pill${size === selectedSize ? " selected" : ""}`;
      pill.textContent = size;

      pill.addEventListener("click", () => {
        selectedSize = size;
        dom.selectedSizeLabel.textContent = size;
        dom.modalSizesList
          .querySelectorAll(".option-pill")
          .forEach((p) => p.classList.toggle("selected", p === pill));
      });

      dom.modalSizesList.appendChild(pill);
    });
  } else {
    dom.modalSizesGroup.hidden = true;
  }

  // Render Highlights
  dom.modalHighlights.innerHTML = "";
  (product.highlights || []).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    dom.modalHighlights.appendChild(li);
  });

  // Show Modal
  dom.productModal.hidden = false;
  document.body.classList.add("modal-open");
  dom.closeModalBtn.focus();
}

function closeProductModal() {
  dom.productModal.hidden = true;
  document.body.classList.remove("modal-open");
  activeModalProduct = null;
}

/* --------------------------------------------------------------------------
   9. NAVIGATION, SEARCH, WHATSAPP BUTTONS & SCROLL EFFECTS
   -------------------------------------------------------------------------- */
function setupNavigation() {
  // Mobile menu toggle
  dom.mobileMenuToggle.addEventListener("click", () => {
    const isOpen = dom.mainNav.classList.toggle("open");
    dom.mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when clicking a nav link
  dom.navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      dom.mainNav.classList.remove("open");
      dom.mobileMenuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Header shadow & active nav highlight on scroll
  const sections = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", () => {
    dom.siteHeader.classList.toggle("scrolled", window.scrollY > 12);

    const scrollPos = window.scrollY + 140;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        dom.navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  });

  // Header search shortcut focuses search input after scrolling to catalog
  dom.headerSearchBtn.addEventListener("click", () => {
    setTimeout(() => {
      dom.productSearchInput.focus();
    }, 350);
  });
}

function setupSearchAndModalEvents() {
  dom.productSearchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    dom.clearSearchBtn.hidden = searchQuery.trim() === "";
    renderFilteredProducts();
  });

  dom.clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    dom.productSearchInput.value = "";
    dom.clearSearchBtn.hidden = true;
    renderFilteredProducts();
    dom.productSearchInput.focus();
  });

  dom.resetFiltersBtn.addEventListener("click", () => {
    searchQuery = "";
    dom.productSearchInput.value = "";
    dom.clearSearchBtn.hidden = true;
    setActiveCategory("All");
  });

  // Modal Close Controls
  dom.closeModalBtn.addEventListener("click", closeProductModal);
  dom.productModal.addEventListener("click", (event) => {
    if (event.target === dom.productModal) {
      closeProductModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dom.productModal.hidden) {
      closeProductModal();
    }
  });

  // Modal WhatsApp Enquiry Button
  dom.modalWhatsappBtn.addEventListener("click", () => {
    if (activeModalProduct) {
      orderProductOnWhatsApp(activeModalProduct, selectedColour, selectedSize);
    }
  });
}

function setupGeneralWhatsAppButtons() {
  const defaultEnquiry = `Hello ${STORE_CONFIG.storeName}, I would like to enquire about your bags and current availability.`;
  const offerEnquiry = `Hello ${STORE_CONFIG.storeName}, please share details about your current special offers and combo deals.`;
  const locationEnquiry = `Hello ${STORE_CONFIG.storeName}, please share your store's exact Google Maps location pin and directions.`;

  dom.headerWhatsappBtn.addEventListener("click", () => openWhatsAppWithMessage(defaultEnquiry));
  dom.contactWhatsappBtn.addEventListener("click", () => openWhatsAppWithMessage(defaultEnquiry));
  if (dom.mapLocationWhatsappBtn) {
    dom.mapLocationWhatsappBtn.addEventListener("click", () => openWhatsAppWithMessage(locationEnquiry));
  }
  if (dom.footerWhatsappBtn) {
    dom.footerWhatsappBtn.addEventListener("click", () => openWhatsAppWithMessage(defaultEnquiry));
  }
  dom.floatingWhatsappBtn.addEventListener("click", () => openWhatsAppWithMessage(defaultEnquiry));
  dom.offerWhatsappBtn.addEventListener("click", () => openWhatsAppWithMessage(offerEnquiry));
}

function setupFooterCategoryLinks() {
  const footerCatLinks = document.querySelectorAll("[data-footer-category]");
  footerCatLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const categoryName = link.getAttribute("data-footer-category");
      if (categoryName) {
        setActiveCategory(categoryName);
      }
    });
  });
}

function setupScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   10. INITIALIZE STOREFRONT ON PAGE LOAD
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  if (dom.currentYear) {
    dom.currentYear.textContent = new Date().getFullYear();
  }

  renderCategories();
  renderBestsellers();
  renderCategoryFilterButtons();
  renderFilteredProducts();

  setupNavigation();
  setupSearchAndModalEvents();
  setupGeneralWhatsAppButtons();
  setupFooterCategoryLinks();
  setupScrollReveal();
});
