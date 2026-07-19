 let cart = [];

  function addToCart(btn) {
    const card = btn.closest('.product-card');
    const name = card.dataset.name;
    const price = parseInt(card.dataset.price);
    const existing = cart.find(i => i.name === name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    updateCart();
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
    btn.classList.add('added');
    setTimeout(() => {
      btn.innerHTML = '<i class="fa-solid fa-plus"></i> Add';
      btn.classList.remove('added');
    }, 1400);
    openCart();
  }

  function removeFromCart(name) {
    cart = cart.filter(i => i.name !== name);
    updateCart();
    if (cart.length === 0) closeCart();
  }

  function updateQty(name, delta) {
    const item = cart.find(i => i.name === name);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { removeFromCart(name); return; }
    updateCart();
  }

  function updateCart() {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById('cartCount').textContent = count;
    document.getElementById('cartTotal').textContent = '₹' + total.toLocaleString('en-IN');
    const list = document.getElementById('cartList');
    const empty = document.getElementById('cartEmpty');
    const footer = document.getElementById('cartFooter');
    if (cart.length === 0) {
      empty.style.display = 'flex';
      list.innerHTML = '';
      footer.style.display = 'none';
    } else {
      empty.style.display = 'none';
      footer.style.display = 'block';
      list.innerHTML = cart.map(i => `
        <li class="cart-item">
          <div class="cart-item-info">
            <strong>${i.name}</strong>
            <span>₹${i.price.toLocaleString('en-IN')}</span>
          </div>
          <div class="cart-item-qty">
            <button onclick="updateQty('${i.name}',-1)">−</button>
            <span>${i.qty}</span>
            <button onclick="updateQty('${i.name}',1)">+</button>
          </div>
          <button class="cart-remove" onclick="removeFromCart('${i.name}')"><i class="fa-solid fa-xmark"></i></button>
        </li>`).join('');
    }
  }

  function openCart() {
    document.getElementById('cartSidebar').classList.add('open');
    document.getElementById('cartOverlay').classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('show');
    document.body.style.overflow = '';
  }

  // ---- PERFUME VIEW ALL — inline expand below cards ----
  let perfumeExpanded = false;
  function togglePerfume() {
    const extras = document.querySelectorAll('.perfume-extra');
    const btn = document.getElementById('perfumeViewAllBtn');
    const icon = document.getElementById('perfumeViewAllIcon');
    const text = document.getElementById('perfumeViewAllText');
    perfumeExpanded = !perfumeExpanded;
    extras.forEach((el, i) => {
      if (perfumeExpanded) {
        el.style.display = 'block';
        el.style.animationDelay = (i * 0.07) + 's';
        el.classList.add('wooden-reveal');
      } else {
        el.style.display = 'none';
        el.classList.remove('wooden-reveal');
      }
    });
    text.textContent = perfumeExpanded ? 'Show Less' : 'View All Perfumes';
    icon.className = perfumeExpanded ? 'fa-solid fa-chevron-up' : 'fa-solid fa-grid-2';
    btn.classList.toggle('active', perfumeExpanded);
  }

  // ---- TOAST ----
  function showToast(msg) {
    let t = document.getElementById('lxToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'lxToast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  // ---- WOODEN VIEW ALL ----
  let woodenExpanded = false;
  function toggleWooden() {
    const extras = document.querySelectorAll('.wooden-extra');
    const btn = document.getElementById('woodenViewAllBtn');
    const icon = document.getElementById('woodenViewAllIcon');
    const text = document.getElementById('woodenViewAllText');
    woodenExpanded = !woodenExpanded;
    extras.forEach((el, i) => {
      if (woodenExpanded) {
        el.style.display = 'block';
        el.style.animationDelay = (i * 0.08) + 's';
        el.classList.add('wooden-reveal');
      } else {
        el.style.display = 'none';
        el.classList.remove('wooden-reveal');
      }
    });
    text.textContent = woodenExpanded ? 'Show Less' : 'View All Products';
    icon.className = woodenExpanded ? 'fa-solid fa-chevron-up' : 'fa-solid fa-grid-2';
    btn.classList.toggle('active', woodenExpanded);
  }

  // ---- GALLERY VIEW ALL ----
  let galleryExpanded = false;
  function toggleGallery() {
    const extras = document.querySelectorAll('.gallery-extra');
    const btn = document.getElementById('viewAllBtn');
    const icon = document.getElementById('viewAllIcon');
    const text = document.getElementById('viewAllText');
    galleryExpanded = !galleryExpanded;
    extras.forEach((el, i) => {
      if (galleryExpanded) {
        el.classList.add('visible');
        el.style.animationDelay = (i * 0.08) + 's';
      } else {
        el.classList.remove('visible');
      }
    });
    text.textContent = galleryExpanded ? 'Show Less' : 'View All Photos';
    icon.className = galleryExpanded ? 'fa-solid fa-chevron-up' : 'fa-solid fa-grid-2';
    btn.classList.toggle('active', galleryExpanded);
  }

  // ---- HAMBURGER ----
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });
  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  // ---- STICKY HEADER SCROLL ----
  window.addEventListener('scroll', () => {
    document.getElementById('mainHeader').classList.toggle('scrolled', window.scrollY > 40);
  });

  // ---- NEWSLETTER SUCCESS ----
  function showSubscribed(form) {
    form.innerHTML = '<div class="subscribed-msg"><i class="fa-solid fa-circle-check"></i><strong>You\'re in!</strong><p>Thanks for subscribing. Watch your inbox for exclusive drops.</p></div>';
  }