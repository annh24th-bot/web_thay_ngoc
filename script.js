// script.js - Core interactive engine for Bear Cần Giuộc

// ==================== SEED / INITIAL PRODUCTS DATA ====================
const INITIAL_PRODUCTS = [
  {
    id: 'p1',
    name: 'Cà Phê Sữa Đá Sài Gòn',
    price: 29000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    description: 'Hạt Robusta rang mộc pha phin chậm rãi, tạo ra hương vị đắng đậm đà hòa quyện dòng sữa đặc sánh mịn màng.',
    available: true,
    isFeatured: true,
    rating: 4.8
  },
  {
    id: 'p2',
    name: 'Bạc Sỉu Ba Tầng Thơm Béo',
    price: 35000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    description: 'Sự kết hợp hoàn hảo giữa sữa tươi, sữa đặc béo ngậy và một chút cà phê phin thơm lừng trên cùng.',
    available: true,
    isFeatured: true,
    isPromo: true,
    promoPrice: 29000,
    rating: 5.0
  },
  {
    id: 'p9',
    name: 'Cà Phê Đen Đá Phin Giấy',
    price: 25000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    description: 'Robusta nguyên bản pha phin giấy hiện đại giữ trọn vẹn hương vị mộc mạc, đắng thanh và hậu vị ngọt sâu.',
    available: true,
    rating: 4.6
  },
  {
    id: 'p10',
    name: 'Cà Phê Trứng Hà Nội Phố',
    price: 45000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80',
    description: 'Cà phê phin nóng đậm đà kết hợp lớp kem trứng đánh bông mịn như nhung, thơm ngậy không chút tanh lòng đỏ.',
    available: true,
    isNew: true,
    rating: 4.9
  },
  {
    id: 'p11',
    name: 'Cà Phê Muối Xứ Huế',
    price: 39000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    description: 'Cà phê muối xứ Cố đô nguyên bản với lớp kem mặn béo ngậy, làm nổi bật vị đắng mộc tinh tế của cà phê rang phin.',
    available: true,
    isFeatured: true,
    isPromo: true,
    promoPrice: 32000,
    rating: 4.8
  },
  {
    id: 'p12',
    name: 'Cà Phê Dừa Đá Xay Bến Tre',
    price: 45000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    description: 'Nước cốt dừa Bến Tre béo ngậy đá xay nhuyễn cùng mẻ cà phê Robusta hảo hạng sảng khoái ngày nắng.',
    available: true,
    isNew: true,
    rating: 4.7
  },
  {
    id: 'p3',
    name: 'Trà Đào Sả Hồng Kim',
    price: 39000,
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
    description: 'Trà đen Ceylon dịu nhẹ hòa quyện mật đào thơm mát, điểm xuyết thanh sả tươi dập và đào miếng chín mềm.',
    available: true,
    isFeatured: true,
    rating: 4.7
  },
  {
    id: 'p4',
    name: 'Trà Nhài Đào Thạch Vải',
    price: 42000,
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    description: 'Hương trà nhài thanh khiết kết hợp cùng thạch trái vải giòn sần sật và nước cốt đào ngọt thanh.',
    available: true,
    isNew: true,
    rating: 4.5
  },
  {
    id: 'p13',
    name: 'Trà Sen Tây Hồ Thanh Thản',
    price: 39000,
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=800&q=80',
    description: 'Trà sen ướp mộc hảo hạng của Tây Hồ thơm dịu nhẹ ngất ngây, thanh lọc cơ thể, đem lại sự an lành.',
    available: true,
    isFeatured: true,
    rating: 4.9
  },
  {
    id: 'p14',
    name: 'Trà Dâu Đông Du Chua Ngọt',
    price: 42000,
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=800&q=80',
    description: 'Hạt dâu tây tươi nghiền mịn kết hợp cốt lục trà lài thanh thanh, một chút chua nhẹ kích thích vị giác cực đỉnh.',
    available: true,
    isPromo: true,
    promoPrice: 35000,
    rating: 4.8
  },
  {
    id: 'p15',
    name: 'Trà Ô Long Vải Sen Vàng',
    price: 45000,
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    description: 'Lá ô long nướng cao nguyên quyện cốt vải ngọt thanh dồi dào thạch sen vàng mềm ngọt bùi hạt dầy dặn.',
    available: true,
    rating: 4.6
  },
  {
    id: 'p16',
    name: 'Trà Mãng Cầu Đắk Lắk',
    price: 39000,
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    description: 'Mãng cầu xiêm Đắk Lắk ngọt thanh ngào đường phèn pha cùng trà lài tươi giòn sần sật uống cực cuốn.',
    available: true,
    isNew: true,
    rating: 4.7
  },
  {
    id: 'p5',
    name: 'Nước Ép Cam Cà Rốt Organic',
    price: 45000,
    category: 'juice',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80',
    description: 'Thức uống dồi dào vitamin từ nước cam vắt tươi mọng cùng cà rốt organic ép chậm giữ nguyên lượng dinh dưỡng.',
    available: true,
    isNew: true,
    rating: 4.6
  },
  {
    id: 'p6',
    name: 'Sinh Tố Dâu Tây Tây Bắc',
    price: 48000,
    category: 'juice',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    description: 'Dâu tây chín mọng từ cao nguyên Mộc Châu xay nhuyễn cùng sữa chua Hy Lạp tạo vị chua ngọt thanh mát.',
    available: true,
    isPromo: true,
    promoPrice: 39000,
    rating: 4.9
  },
  {
    id: 'p17',
    name: 'Nước Ép Thơm Dứa Nguyên Chất',
    price: 39000,
    category: 'juice',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    description: 'Dứa chín vàng mật ép lạnh nguyên chất không thêm đường nước, lưu giữ tối đa enzymes có lợi cho tiêu hóa.',
    available: true,
    rating: 4.5
  },
  {
    id: 'p18',
    name: 'Sinh Tố Bơ Sáp Đắk Nông',
    price: 49000,
    category: 'juice',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    description: 'Bơ sáp loại một Đắk Nông béo dẻo ngậy xay mịn cùng sữa tươi và sữa đặc sánh dẻo thơm lừng khó cưỡng.',
    available: true,
    isFeatured: true,
    rating: 4.8
  },
  {
    id: 'p19',
    name: 'Nước Ép Táo Ổi Đất Đỏ',
    price: 42000,
    category: 'juice',
    image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=800&q=80',
    description: 'Táo Gala tươi ngọt mát hòa cùng ổi xá lị hồng thơm ngào ngạt vắt lạnh giữ nguyên dinh dưỡng thanh lọc làn da.',
    available: true,
    isPromo: true,
    promoPrice: 35000,
    rating: 4.7
  },
  {
    id: 'p20',
    name: 'Sinh Tố Xoài Cát Hòa Lộc',
    price: 45000,
    category: 'juice',
    image: 'https://images.unsplash.com/photo-1623065422902-30a2ad4998ac?auto=format&fit=crop&w=800&q=80',
    description: 'Xoài cát Hòa Lộc chín vàng ươm, ngọt đậm lịm bùi bùi xay nhuyễn đá lạnh sảng khoái ngất ngây tâm hồn.',
    available: true,
    isNew: true,
    rating: 4.8
  },
  {
    id: 'p7',
    name: 'Matcha Latte Sữa Tươi Uji',
    price: 49000,
    category: 'milktea',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    description: 'Bột matcha Uji thượng hạng từ Nhật Bản hòa cùng sữa tươi thanh trùng béo ngậy, ngọt dịu tinh tế.',
    available: true,
    isNew: true,
    rating: 4.4
  },
  {
    id: 'p8',
    name: 'Trà Sữa Trân Châu Hoàng Kim',
    price: 45000,
    category: 'milktea',
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80',
    description: 'Hồng trà cổ thụ đậm vị quyện sữa béo ngậy đặc trưng, kết hợp trân châu hoàng kim dai giòn sần sật ngọt ngào.',
    available: true,
    isPromo: true,
    promoPrice: 35000,
    rating: 4.8
  },
  {
    id: 'p21',
    name: 'Trà Sữa Ô Long Nướng Cao Cấp',
    price: 45000,
    category: 'milktea',
    image: 'https://images.unsplash.com/photo-1508737027454-e6454ef45afd?auto=format&fit=crop&w=800&q=80',
    description: 'Trà ô long nướng thơm hương khói đặc trưng cực đậm vị quyện cùng sữa béo ngậy dẻo thơm và thạch sương sáo mướt.',
    available: true,
    isFeatured: true,
    rating: 4.9
  },
  {
    id: 'p22',
    name: 'Matcha Đậu Đỏ Cốt Dừa Uji',
    price: 48000,
    category: 'milktea',
    image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=800&q=80',
    description: 'Lớp matcha Uji đậm vị đắng thanh trải trên phần sữa dừa béo bùi thơm phức và đậu đỏ sên ngọt bùi dẻo.',
    available: true,
    rating: 4.6
  },
  {
    id: 'p23',
    name: 'Trà Sữa Khoai Môn Trân Châu',
    price: 45000,
    category: 'milktea',
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80',
    description: 'Trà sữa vị khoai môn thơm phức, bùi ngậy quyến rũ kết hợp trân châu đen dai giòn sần sật ngọt ngào.',
    available: true,
    isPromo: true,
    promoPrice: 38000,
    rating: 4.7
  },
  {
    id: 'p24',
    name: 'Trà Sữa Matcha Trân Châu Trắng',
    price: 49000,
    category: 'milktea',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    description: 'Sự kết hợp giữa matcha thơm thanh dịu cùng trà sữa truyền thống và trân châu trắng giòn sần sật ngọt ngào.',
    available: true,
    isNew: true,
    rating: 4.8
  }
];

const INITIAL_REVIEWS = [
  { id: 'r1', name: 'Nguyễn Văn Hùng', rating: 5, comment: 'Đồ uống ở Bear Cần Giuộc siêu ngon, đặc biệt là món cà phê muối béo bùi, phục vụ cực nhanh!', date: '02/07/2026' },
  { id: 'r2', name: 'Trần Thị Mai', rating: 5, comment: 'Trà Đào Cam Sả uống thanh mát giải nhiệt mùa hè quá xuất sắc luôn. Giao hàng nhanh lắm ạ!', date: '01/07/2026' },
  { id: 'r3', name: 'Lê Minh Tuấn', rating: 4, comment: 'Cửa hàng thiết kế sạch sẽ, nhân viên thân thiện. Trà sữa béo ngậy ngọt vừa phải, trân châu dai giòn sần sật.', date: '30/06/2026' }
];

// ==================== APP STATE ====================
let products = JSON.parse(localStorage.getItem('bear_products')) || [...INITIAL_PRODUCTS];
let cart = JSON.parse(localStorage.getItem('bear_cart')) || [];
let reviews = JSON.parse(localStorage.getItem('bear_reviews')) || [...INITIAL_REVIEWS];
let orders = JSON.parse(localStorage.getItem('bear_orders')) || [];
let messages = JSON.parse(localStorage.getItem('bear_messages')) || [];

// Customer User Auth States
let users = JSON.parse(localStorage.getItem('bear_users')) || [];
let currentUser = JSON.parse(localStorage.getItem('bear_current_user')) || null;

let activeCategory = 'all';
let searchQuery = '';
let activeRating = 5;

let activeModalProduct = null;
let activeModalQty = 1;

let isPromoApplied = false;
let appliedPromoCode = '';

// Default Admin User Auth
let isAdminLoggedIn = false;

// Save App State to Local Storage
function saveState() {
  localStorage.setItem('bear_products', JSON.stringify(products));
  localStorage.setItem('bear_cart', JSON.stringify(cart));
  localStorage.setItem('bear_reviews', JSON.stringify(reviews));
  localStorage.setItem('bear_orders', JSON.stringify(orders));
  localStorage.setItem('bear_messages', JSON.stringify(messages));
  localStorage.setItem('bear_users', JSON.stringify(users));
  localStorage.setItem('bear_current_user', JSON.stringify(currentUser));
}

// ==================== CUSTOMER AUTH & USER PROFILE LOGIC ====================

function toggleUserAuth() {
  if (currentUser) {
    openCustomerProfileModal();
  } else {
    openCustomerAuthModal();
  }
}

function openCustomerAuthModal() {
  const modal = document.getElementById('customer-auth-modal');
  if (modal) {
    modal.classList.remove('hidden');
    switchAuthTab('login');
  }
}

function closeCustomerAuthModal() {
  const modal = document.getElementById('customer-auth-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

function switchAuthTab(tab) {
  const loginForm = document.getElementById('customer-login-form');
  const registerForm = document.getElementById('customer-register-form');
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');

  if (tab === 'login') {
    if (loginForm) loginForm.classList.remove('hidden');
    if (registerForm) registerForm.classList.add('hidden');
    if (tabLogin) tabLogin.className = "flex-1 pb-3 text-sm font-bold border-b-2 border-amber-500 text-stone-900 cursor-pointer bg-transparent border-t-0 border-l-0 border-r-0 focus:outline-none";
    if (tabRegister) tabRegister.className = "flex-1 pb-3 text-sm font-semibold border-b-2 border-transparent text-stone-400 hover:text-stone-600 cursor-pointer bg-transparent border-t-0 border-l-0 border-r-0 focus:outline-none";
  } else {
    if (loginForm) loginForm.classList.add('hidden');
    if (registerForm) registerForm.classList.remove('hidden');
    if (tabRegister) tabRegister.className = "flex-1 pb-3 text-sm font-bold border-b-2 border-amber-500 text-stone-900 cursor-pointer bg-transparent border-t-0 border-l-0 border-r-0 focus:outline-none";
    if (tabLogin) tabLogin.className = "flex-1 pb-3 text-sm font-semibold border-b-2 border-transparent text-stone-400 hover:text-stone-600 cursor-pointer bg-transparent border-t-0 border-l-0 border-r-0 focus:outline-none";
  }
}

function loginCustomer(event) {
  if (event) event.preventDefault();
  const phone = document.getElementById('login-phone').value.trim();
  const password = document.getElementById('login-password').value;

  if (!phone || !password) {
    showToast("Vui lòng điền đầy đủ thông tin!", "error");
    return;
  }

  const foundUser = users.find(u => u.phone === phone);

  if (foundUser && foundUser.password === password) {
    currentUser = foundUser;
    saveState();
    showToast(`Chào mừng quay trở lại, ${currentUser.name}! 👋`);
    closeCustomerAuthModal();
    updateUserAuthUI();
    
    // Clear forms inputs
    document.getElementById('login-phone').value = '';
    document.getElementById('login-password').value = '';
  } else {
    showToast("Số điện thoại hoặc mật khẩu không chính xác!", "error");
  }
}

function registerCustomer(event) {
  if (event) event.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const address = document.getElementById('reg-address').value.trim();
  const password = document.getElementById('reg-password').value;

  if (!name || !phone || !address || !password) {
    showToast("Vui lòng nhập đầy đủ các trường bắt buộc!", "error");
    return;
  }

  // Validate unique phone
  const exists = users.some(u => u.phone === phone);
  if (exists) {
    showToast("Số điện thoại này đã được đăng ký thành viên!", "error");
    return;
  }

  const newUser = { name, phone, address, password };
  users.push(newUser);
  currentUser = newUser;
  saveState();

  showToast("Đăng ký thành viên thành công! Chào mừng bạn 🎉");
  closeCustomerAuthModal();
  updateUserAuthUI();

  // Clear register form inputs
  document.getElementById('reg-name').value = '';
  document.getElementById('reg-phone').value = '';
  document.getElementById('reg-address').value = '';
  document.getElementById('reg-password').value = '';
}

function updateUserAuthUI() {
  const desktopWrapper = document.getElementById('desktop-user-auth-wrapper');
  const mobileWrapper = document.getElementById('mobile-user-auth-wrapper');

  // Fill in checkout forms if user is logged in
  if (currentUser) {
    const oName = document.getElementById('order-name');
    const oPhone = document.getElementById('order-phone');
    const oAddress = document.getElementById('order-address');
    if (oName && !oName.value) oName.value = currentUser.name;
    if (oPhone && !oPhone.value) oPhone.value = currentUser.phone;
    if (oAddress && !oAddress.value) oAddress.value = currentUser.address;
  }

  if (currentUser) {
    // Logged In Desktop UI
    if (desktopWrapper) {
      desktopWrapper.innerHTML = `
        <button onclick="openCustomerProfileModal()" class="flex items-center gap-1.5 px-3 py-2.5 bg-amber-500 hover:bg-amber-600 text-stone-950 rounded-xl text-xs font-bold transition-all border border-amber-500/10 shadow-sm cursor-pointer focus:outline-none">
          <i data-lucide="user-check" class="w-4 h-4"></i>
          <span class="max-w-[100px] truncate">Chào, ${currentUser.name}</span>
        </button>
      `;
    }
    // Logged In Mobile UI
    if (mobileWrapper) {
      mobileWrapper.innerHTML = `
        <button onclick="openCustomerProfileModal()" class="w-full text-left py-2 px-3 text-sm font-semibold text-amber-600 rounded-xl hover:bg-stone-50 transition-colors bg-transparent border-0 cursor-pointer shadow-none flex items-center gap-2 focus:outline-none">
          👤 Chào, ${currentUser.name}
        </button>
      `;
    }
  } else {
    // Logged Out Desktop UI
    if (desktopWrapper) {
      desktopWrapper.innerHTML = `
        <button onclick="toggleUserAuth()" class="flex items-center gap-1.5 px-3 py-2.5 bg-stone-900 hover:bg-stone-850 text-white rounded-xl text-xs font-bold transition-all border border-stone-100 shadow-sm cursor-pointer focus:outline-none">
          <i data-lucide="user" class="w-4 h-4"></i>
          <span>Đăng nhập</span>
        </button>
      `;
    }
    // Logged Out Mobile UI
    if (mobileWrapper) {
      mobileWrapper.innerHTML = `
        <button onclick="toggleUserAuth()" class="w-full text-left py-2 px-3 text-sm font-semibold text-stone-800 rounded-xl hover:bg-stone-50 transition-colors bg-transparent border-0 cursor-pointer shadow-none flex items-center gap-2 focus:outline-none">
          👤 Đăng nhập / Đăng ký
        </button>
      `;
    }
  }

  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }
}

function openCustomerProfileModal() {
  if (!currentUser) {
    openCustomerAuthModal();
    return;
  }

  const modal = document.getElementById('customer-profile-modal');
  if (modal) {
    modal.classList.remove('hidden');

    // Populate displays
    const dName = document.getElementById('profile-display-name');
    const dPhone = document.getElementById('profile-display-phone');
    if (dName) dName.innerText = currentUser.name;
    if (dPhone) dPhone.innerText = currentUser.phone ? `SĐT: ${currentUser.phone}` : `Email: ${currentUser.email || 'Liên kết Google/FB'}`;

    // Populate inputs
    const pName = document.getElementById('profile-name');
    const pPhone = document.getElementById('profile-phone');
    const pAddress = document.getElementById('profile-address');
    const pPass = document.getElementById('profile-new-password');
    if (pName) pName.value = currentUser.name || '';
    if (pAddress) pAddress.value = currentUser.address || '';
    if (pPass) pPass.value = '';
    
    if (pPhone) {
      pPhone.value = currentUser.phone || '';
      if (currentUser.uid) {
        // Allow adding/editing phone for social accounts
        pPhone.removeAttribute('readonly');
        pPhone.className = "w-full px-3 py-2 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-amber-500 text-stone-800";
      } else {
        // Keep readonly for local accounts (since phone is their username)
        pPhone.setAttribute('readonly', 'true');
        pPhone.className = "w-full px-3 py-2 border border-stone-200 rounded-xl text-xs bg-stone-100 text-stone-400 cursor-not-allowed focus:outline-none";
      }
    }

    renderUserOrders();
  }
}

function closeCustomerProfileModal() {
  const modal = document.getElementById('customer-profile-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

function saveUserProfile(event) {
  if (event) event.preventDefault();
  if (!currentUser) return;

  const name = document.getElementById('profile-name').value.trim();
  const phone = document.getElementById('profile-phone').value.trim();
  const address = document.getElementById('profile-address').value.trim();
  const newPassword = document.getElementById('profile-new-password').value;

  if (!name || !address) {
    showToast("Vui lòng nhập đầy đủ họ tên và địa chỉ mặc định!", "error");
    return;
  }

  currentUser.name = name;
  currentUser.phone = phone;
  currentUser.address = address;
  if (newPassword) {
    currentUser.password = newPassword;
  }

  // Update in list by UID (if social user) or by Phone
  const idx = users.findIndex(u => (currentUser.uid && u.uid === currentUser.uid) || (currentUser.phone && u.phone === currentUser.phone));
  if (idx !== -1) {
    users[idx] = { ...currentUser };
  } else {
    users.push({ ...currentUser });
  }

  saveState();
  showToast("Cập nhật thông tin thành viên thành công! ✨");
  updateUserAuthUI();
  closeCustomerProfileModal();
}

function logoutCustomer() {
  const isFirebaseUser = currentUser && currentUser.uid;
  currentUser = null;
  saveState();
  showToast("Đã đăng xuất tài khoản.");
  
  if (isFirebaseUser && typeof firebase !== 'undefined') {
    firebase.auth().signOut().catch(e => console.error("Firebase SignOut error:", e));
  }
  
  // Clear checkout form autofills
  const oName = document.getElementById('order-name');
  const oPhone = document.getElementById('order-phone');
  const oAddress = document.getElementById('order-address');
  if (oName) oName.value = '';
  if (oPhone) oPhone.value = '';
  if (oAddress) oAddress.value = '';

  closeCustomerProfileModal();
  updateUserAuthUI();
}

// ==================== SOCIAL AUTHENTICATION LOGIC ====================

function initFirebase() {
  if (typeof firebase !== 'undefined') {
    fetch('/api/firebase-config')
      .then(res => res.json())
      .then(config => {
        firebase.initializeApp(config);
        
        // Listen to auth state updates
        firebase.auth().onAuthStateChanged(user => {
          if (user) {
            // Check if we have a matching user record locally
            let localUser = users.find(u => u.uid === user.uid || (user.email && u.email === user.email));
            if (!localUser) {
              localUser = {
                uid: user.uid,
                name: user.displayName || "Thành viên",
                email: user.email || "",
                phone: user.phoneNumber || "",
                address: "",
                provider: user.providerData[0]?.providerId || "google"
              };
              users.push(localUser);
            } else {
              // Ensure fields are not lost if empty
              if (!localUser.uid) localUser.uid = user.uid;
              if (!localUser.email && user.email) localUser.email = user.email;
            }
            
            currentUser = localUser;
            saveState();
            updateUserAuthUI();
          } else {
            // Signed out: if the current user was a Firebase user, log them out locally too
            if (currentUser && currentUser.uid) {
              currentUser = null;
              saveState();
              updateUserAuthUI();
            }
          }
        });
      })
      .catch(err => {
        console.error("Lỗi khi tải cấu hình Firebase:", err);
      });
  }
}

function loginWithGoogle() {
  if (typeof firebase === 'undefined') {
    showToast("Hệ thống xác thực chưa sẵn sàng!", "error");
    return;
  }
  const provider = new firebase.auth.GoogleAuthProvider();
  firebase.auth().signInWithPopup(provider)
    .then((result) => {
      showToast(`Đăng nhập Google thành công! Chào ${result.user.displayName || 'bạn'} 🎉`);
      closeCustomerAuthModal();
    })
    .catch((error) => {
      console.error("Lỗi Google Auth:", error);
      if (error.code === 'auth/popup-closed-by-user') {
        showToast("Bạn đã đóng cửa sổ đăng nhập bằng Google.", "warning");
      } else if (error.code === 'auth/cancelled-popup-request') {
        showToast("Yêu cầu đăng nhập trước đó đã bị hủy.", "warning");
      } else if (error.code === 'auth/popup-blocked') {
        showToast("Trình duyệt đã chặn cửa sổ đăng nhập. Vui lòng cấp quyền mở popup hoặc mở trang web trong tab mới.", "warning");
      } else {
        showToast(`Lỗi đăng nhập Google: ${error.message}`, "error");
      }
    });
}

function loginWithFacebook() {
  if (typeof firebase === 'undefined') {
    showToast("Hệ thống xác thực chưa sẵn sàng!", "error");
    return;
  }
  const provider = new firebase.auth.FacebookAuthProvider();
  firebase.auth().signInWithPopup(provider)
    .then((result) => {
      showToast(`Đăng nhập Facebook thành công! Chào ${result.user.displayName || 'bạn'} 🎉`);
      closeCustomerAuthModal();
    })
    .catch((error) => {
      console.error("Lỗi Facebook Auth:", error);
      if (error.code === 'auth/popup-closed-by-user') {
        showToast("Bạn đã đóng cửa sổ đăng nhập bằng Facebook.", "warning");
      } else if (error.code === 'auth/cancelled-popup-request') {
        showToast("Yêu cầu đăng nhập trước đó đã bị hủy.", "warning");
      } else if (error.code === 'auth/popup-blocked') {
        showToast("Trình duyệt đã chặn cửa sổ đăng nhập. Vui lòng cấp quyền mở popup hoặc mở trang web trong tab mới.", "warning");
      } else if (error.code === 'auth/operation-not-allowed') {
        showToast("Đăng nhập Facebook chưa được cấu hình hoặc chưa được bật trong Firebase Console!", "warning");
      } else {
        showToast(`Lỗi đăng nhập Facebook: ${error.message}`, "error");
      }
    });
}

function renderUserOrders() {
  const container = document.getElementById('user-orders-container');
  if (!container) return;

  if (!currentUser) {
    container.innerHTML = `<div class="text-center py-6 text-stone-400 text-xs">Vui lòng đăng nhập để xem đơn hàng.</div>`;
    return;
  }

  // Filter orders matching logged-in user phone
  const userOrders = orders.filter(o => o.phone === currentUser.phone);

  if (userOrders.length === 0) {
    container.innerHTML = `<div class="text-center py-6 text-stone-400 text-xs">Bạn chưa đặt đơn hàng nào bằng tài khoản này.</div>`;
    return;
  }

  // Sort from newest
  const sortedOrders = [...userOrders].reverse();

  container.innerHTML = sortedOrders.map(order => {
    let statusBadge = '';
    if (order.status === 'pending') {
      statusBadge = `<span class="px-2 py-0.5 bg-yellow-50 text-yellow-600 rounded-md text-[10px] font-bold border border-yellow-100">Chờ duyệt</span>`;
    } else if (order.status === 'cooking') {
      statusBadge = `<span class="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-[10px] font-bold border border-blue-100">Đang chuẩn bị</span>`;
    } else if (order.status === 'completed') {
      statusBadge = `<span class="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-md text-[10px] font-bold border border-emerald-100">Đã giao hàng</span>`;
    } else if (order.status === 'cancelled') {
      statusBadge = `<span class="px-2 py-0.5 bg-red-50 text-red-600 rounded-md text-[10px] font-bold border border-red-100">Đã hủy</span>`;
    }

    const itemsSummary = order.items.map(item => `${item.name} (x${item.qty})`).join(', ');

    return `
      <div class="bg-white rounded-xl border border-stone-100 p-3.5 space-y-2 text-xs shadow-xs">
        <div class="flex items-center justify-between">
          <span class="font-mono font-bold text-stone-850 text-[11px]">${order.id}</span>
          ${statusBadge}
        </div>
        <div class="text-stone-400 font-light text-[10px]">
          Thời gian: <span class="font-medium text-stone-500">${order.date}</span>
        </div>
        <div class="text-stone-700 font-medium leading-relaxed">
          Món đã đặt: <span class="font-normal text-stone-600">${itemsSummary}</span>
        </div>
        <div class="flex justify-between items-center pt-2 border-t border-stone-50 text-[10px] mt-1.5">
          <span class="text-stone-400">Hình thức: ${order.payment === 'cod' ? 'Tiền mặt' : 'Chuyển khoản'}</span>
          <span class="font-bold text-stone-900 font-mono text-xs">Tổng: ${order.total.toLocaleString('vi-VN')} VNĐ</span>
        </div>
      </div>
    `;
  }).join('');
}

// Explicitly attach functions to global scope
window.toggleUserAuth = toggleUserAuth;
window.switchAuthTab = switchAuthTab;
window.closeCustomerAuthModal = closeCustomerAuthModal;
window.loginCustomer = loginCustomer;
window.registerCustomer = registerCustomer;
window.openCustomerProfileModal = openCustomerProfileModal;
window.closeCustomerProfileModal = closeCustomerProfileModal;
window.saveUserProfile = saveUserProfile;
window.logoutCustomer = logoutCustomer;
window.loginWithGoogle = loginWithGoogle;
window.loginWithFacebook = loginWithFacebook;

// ==================== CUSTOM TOAST NOTIFICATIONS ====================
function showToast(text, type = "success") {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast-item pointer-events-auto flex items-center gap-3 px-4 py-3.5 rounded-xl border shadow-lg text-xs font-bold transition-all w-full bg-white text-stone-900 border-stone-100`;

  let icon = '✔️';
  if (type === "error") {
    icon = '❌';
    toast.classList.add('border-red-100', 'bg-red-50/50');
  } else if (type === "warning") {
    icon = '⚠️';
    toast.classList.add('border-amber-100', 'bg-amber-50/50');
  } else {
    toast.classList.add('border-emerald-100', 'bg-emerald-50/50');
  }

  toast.innerHTML = `
    <span class="text-base">${icon}</span>
    <span class="flex-grow">${text}</span>
  `;

  container.appendChild(toast);

  // Automatically destroy after 3s
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Helper to copy Promo Code
function copyPromoCode(code) {
  navigator.clipboard.writeText(code).then(() => {
    showToast(`Đã sao chép mã giảm giá: ${code}`);
  }).catch(() => {
    showToast("Không thể sao chép, vui lòng gõ tay nhé!", "warning");
  });
}

// ==================== PRODUCT CATALOG CONTROLS ====================
function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  const noResults = document.getElementById('no-results');
  if (!grid) return;

  grid.innerHTML = '';

  const filtered = products.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    noResults.classList.remove('hidden');
    noResults.classList.add('flex');
    return;
  } else {
    noResults.classList.remove('flex');
    noResults.classList.add('hidden');
  }

  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = `product-card bg-white rounded-2xl border border-stone-100 overflow-hidden shadow-xs flex flex-col justify-between p-4 ${p.available ? '' : 'opacity-65'}`;
    
    const displayPrice = p.isPromo && p.promoPrice ? p.promoPrice : p.price;
    const originalPriceLine = p.isPromo && p.promoPrice ? `<span class="text-[11px] text-stone-400 line-through ml-1.5 font-mono">${p.price.toLocaleString()}đ</span>` : '';
    
    // Badges array
    let badgesHtml = '';
    if (p.isNew) {
      badgesHtml += `<span class="px-2 py-0.5 bg-amber-500 text-stone-950 text-[9px] font-bold uppercase rounded-md">Mới</span>`;
    }
    if (p.isPromo) {
      badgesHtml += `<span class="px-2 py-0.5 bg-red-500 text-white text-[9px] font-bold uppercase rounded-md">Ưu đãi</span>`;
    }
    if (p.isFeatured) {
      badgesHtml += `<span class="px-2 py-0.5 bg-emerald-500 text-stone-950 text-[9px] font-bold uppercase rounded-md">Bán chạy</span>`;
    }

    card.innerHTML = `
      <div class="space-y-3 cursor-pointer" onclick="openProductModal('${p.id}')">
        <div class="relative rounded-xl overflow-hidden aspect-video bg-stone-100">
          <img src="${p.image || 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80'}" alt="${p.name}" class="w-full h-full object-cover">
          <div class="absolute top-2 left-2 flex flex-wrap gap-1">
            ${badgesHtml}
          </div>
          ${p.available ? '' : `<div class="absolute inset-0 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center text-xs font-bold text-white uppercase">Hết hàng</div>`}
        </div>

        <div class="space-y-1.5">
          <h4 class="font-display font-bold text-stone-900 text-sm leading-snug line-clamp-1 hover:text-amber-600 transition-colors">${p.name}</h4>
          <p class="text-[11px] text-stone-400 font-medium flex items-center gap-1">
            ⭐️ <span>${p.rating || '4.8'}</span>
          </p>
          <p class="text-[11px] text-stone-400 line-clamp-2 leading-relaxed">${p.description}</p>
        </div>
      </div>

      <div class="flex items-center justify-between mt-4 pt-3 border-t border-stone-50">
        <div>
          <span class="text-xs text-stone-400 font-medium block">Giá bán</span>
          <span class="text-sm font-bold text-amber-600 font-mono">${displayPrice.toLocaleString()}đ</span>
          ${originalPriceLine}
        </div>
        
        ${p.available ? `
          <button onclick="quickAddToCart('${p.id}')" class="p-2 bg-stone-900 hover:bg-amber-500 hover:text-stone-950 text-white rounded-xl transition-all cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          </button>
        ` : `
          <span class="text-[10px] font-bold text-stone-400 uppercase">Hết hàng</span>
        `}
      </div>
    `;

    grid.appendChild(card);
  });
}

// Category filter clicks
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    // Clear active classes from all buttons
    document.querySelectorAll('.filter-btn').forEach(b => {
      b.className = "filter-btn px-4 py-2 bg-white text-stone-600 hover:text-stone-900 hover:bg-stone-50 font-semibold rounded-xl text-xs sm:text-sm shadow-xs transition-all border border-stone-200 cursor-pointer shrink-0";
    });

    // Make current active
    btn.className = "filter-btn px-4 py-2 bg-amber-500 text-stone-950 font-bold rounded-xl text-xs sm:text-sm shadow-sm transition-all border border-amber-500/10 cursor-pointer shrink-0";

    activeCategory = btn.getAttribute('data-category');
    renderCatalog();
  });
});

// Real-time Search Input
const searchInput = document.getElementById('catalog-search');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });
}

// ==================== PRODUCT DETAIL MODAL CONTROLS ====================
function openProductModal(prodId) {
  const p = products.find(prod => prod.id === prodId);
  if (!p) return;

  activeModalProduct = p;
  activeModalQty = 1;

  // Set values
  document.getElementById('detail-image').src = p.image || '';
  document.getElementById('detail-name').textContent = p.name;
  document.getElementById('detail-desc').textContent = p.description;
  document.getElementById('detail-rating').querySelector('span').textContent = `${p.rating || '4.8'} / 5`;
  
  const displayPrice = p.isPromo && p.promoPrice ? p.promoPrice : p.price;
  document.getElementById('detail-price-regular').textContent = `${displayPrice.toLocaleString()}đ`;
  
  const originalPriceEl = document.getElementById('detail-price-old');
  if (p.isPromo && p.promoPrice) {
    originalPriceEl.textContent = `${p.price.toLocaleString()}đ`;
    originalPriceEl.classList.remove('hidden');
  } else {
    originalPriceEl.classList.add('hidden');
  }

  // Set Badges
  const badgesBox = document.getElementById('detail-badges');
  badgesBox.innerHTML = '';
  if (p.isNew) {
    badgesBox.innerHTML += `<span class="px-2 py-0.5 bg-amber-500 text-stone-950 text-[10px] font-bold uppercase rounded-md">Mới</span>`;
  }
  if (p.isPromo) {
    badgesBox.innerHTML += `<span class="px-2 py-0.5 bg-red-500 text-white text-[10px] font-bold uppercase rounded-md">Ưu đãi</span>`;
  }
  if (p.isFeatured) {
    badgesBox.innerHTML += `<span class="px-2 py-0.5 bg-emerald-500 text-stone-950 text-[10px] font-bold uppercase rounded-md">Bán chạy</span>`;
  }

  // Reset Form inputs
  document.querySelector('input[name="size"][value="M"]').checked = true;
  document.querySelectorAll('input[name="topping"]').forEach(cb => cb.checked = false);
  document.getElementById('modal-qty').textContent = '1';

  // Open Dialog
  const modal = document.getElementById('product-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex', 'active');
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex', 'active');
  activeModalProduct = null;
}

function changeModalQty(change) {
  activeModalQty = Math.max(1, activeModalQty + change);
  document.getElementById('modal-qty').textContent = activeModalQty;
}

// Trigger "Add to Cart" inside Modal
const btnModalAdd = document.getElementById('btn-modal-add');
if (btnModalAdd) {
  btnModalAdd.addEventListener('click', () => {
    if (!activeModalProduct) return;

    const size = document.querySelector('input[name="size"]:checked').value;
    
    // Get Toppings
    const toppings = [];
    document.querySelectorAll('input[name="topping"]:checked').forEach(cb => {
      const val = cb.value;
      if (val === 'boba') toppings.push({ name: 'Trân châu trắng', price: 5000 });
      if (val === 'aloe') toppings.push({ name: 'Thạch nha đam', price: 5000 });
      if (val === 'cheese') toppings.push({ name: 'Kem Cheese béo', price: 8000 });
    });

    const basePrice = activeModalProduct.isPromo && activeModalProduct.promoPrice ? activeModalProduct.promoPrice : activeModalProduct.price;
    const sizePrice = size === 'L' ? 6000 : 0;
    const toppingsPrice = toppings.reduce((acc, t) => acc + t.price, 0);

    const unitPrice = basePrice + sizePrice + toppingsPrice;

    // Create custom item
    const cartItem = {
      id: `${activeModalProduct.id}-${size}-${toppings.map(t => t.name.charAt(0)).join('')}`,
      productId: activeModalProduct.id,
      name: activeModalProduct.name,
      image: activeModalProduct.image,
      size: size,
      toppings: toppings,
      price: unitPrice,
      qty: activeModalQty
    };

    addToCart(cartItem);
    closeProductModal();
  });
}

// Quick add from card (No customization, defaults to Size M, no topping)
function quickAddToCart(prodId) {
  const p = products.find(prod => prod.id === prodId);
  if (!p) return;

  const basePrice = p.isPromo && p.promoPrice ? p.promoPrice : p.price;

  const cartItem = {
    id: `${p.id}-M-`,
    productId: p.id,
    name: p.name,
    image: p.image,
    size: 'M',
    toppings: [],
    price: basePrice,
    qty: 1
  };

  addToCart(cartItem);
}

// ==================== CART OPERATIONS ====================
function addToCart(newItem) {
  const existing = cart.find(item => item.id === newItem.id);
  if (existing) {
    existing.qty += newItem.qty;
  } else {
    cart.push(newItem);
  }

  saveState();
  updateCartUI();
  showToast(`Đã thêm ${newItem.qty} món "${newItem.name}" vào giỏ hàng thành công!`);
}

function updateCartQty(itemId, change) {
  const item = cart.find(i => i.id === itemId);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== itemId);
  }

  saveState();
  updateCartUI();
}

function removeFromCart(itemId) {
  const item = cart.find(i => i.id === itemId);
  if (!item) return;

  cart = cart.filter(i => i.id !== itemId);
  saveState();
  updateCartUI();
  showToast(`Đã xóa món "${item.name}" khỏi giỏ hàng.`);
}

function updateCartUI() {
  const badge = document.getElementById('cart-badge');
  const itemsContainer = document.getElementById('cart-items-container');
  const emptyState = document.getElementById('cart-empty-state');
  const checkoutSection = document.getElementById('cart-checkout-section');

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);

  // Update badge count
  if (totalItems > 0) {
    badge.textContent = totalItems;
    badge.classList.remove('scale-0');
    badge.classList.add('scale-100');
    emptyState.classList.add('hidden');
    checkoutSection.classList.remove('hidden');
  } else {
    badge.classList.remove('scale-100');
    badge.classList.add('scale-0');
    emptyState.classList.remove('hidden');
    emptyState.classList.add('flex');
    checkoutSection.classList.add('hidden');
  }

  // Draw cart items list
  itemsContainer.innerHTML = '';
  cart.forEach(item => {
    const toppingsLine = item.toppings.length > 0 ? `<p class="text-[10px] text-stone-400 font-medium">+ Topping: ${item.toppings.map(t => t.name).join(', ')}</p>` : '';
    
    const row = document.createElement('div');
    row.className = 'flex items-center gap-3 bg-white p-3 border border-stone-100 rounded-xl shadow-xs';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="w-12 h-12 rounded-lg object-cover">
      <div class="flex-grow space-y-0.5">
        <h4 class="text-xs font-bold text-stone-900 line-clamp-1 leading-snug">${item.name}</h4>
        <div class="flex items-center gap-1.5 text-[10px]">
          <span class="px-1.5 py-0.5 bg-stone-100 text-stone-600 rounded-md font-bold uppercase">Size ${item.size}</span>
          <span class="text-amber-600 font-bold font-mono">${(item.price * item.qty).toLocaleString()}đ</span>
        </div>
        ${toppingsLine}
      </div>

      <div class="flex items-center border border-stone-200 rounded-lg overflow-hidden bg-stone-50">
        <button onclick="updateCartQty('${item.id}', -1)" class="px-2 py-1 hover:bg-stone-100 text-stone-500 font-bold text-xs bg-transparent border-0 cursor-pointer shadow-none">-</button>
        <span class="px-2 py-1 text-xs font-mono font-bold text-stone-800">${item.qty}</span>
        <button onclick="updateCartQty('${item.id}', 1)" class="px-2 py-1 hover:bg-stone-100 text-stone-500 font-bold text-xs bg-transparent border-0 cursor-pointer shadow-none">+</button>
      </div>

      <button onclick="removeFromCart('${item.id}')" class="p-1.5 hover:bg-red-50 text-stone-400 hover:text-red-500 rounded-lg transition-colors bg-transparent border-0 cursor-pointer shadow-none">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
      </button>
    `;
    itemsContainer.appendChild(row);
  });

  // Calculate pricing
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const discount = isPromoApplied ? subtotal * 0.10 : 0;
  const shippingFee = (subtotal >= 150000 || subtotal === 0) ? 0 : 15000;
  const total = subtotal - discount + shippingFee;

  document.getElementById('summary-subtotal').textContent = `${subtotal.toLocaleString()}đ`;
  document.getElementById('summary-discount').textContent = `-${discount.toLocaleString()}đ`;
  document.getElementById('summary-shipping').textContent = `${shippingFee.toLocaleString()}đ`;
  document.getElementById('summary-total').textContent = `${total.toLocaleString()}đ`;

  // Free shipping progress bar update
  const barText = document.getElementById('free-shipping-text');
  const barBox = document.getElementById('free-shipping-bar');
  if (subtotal === 0) {
    barBox.classList.add('hidden');
  } else if (subtotal >= 150000) {
    barBox.classList.remove('hidden');
    barBox.className = "text-[10px] text-emerald-600 bg-emerald-50 rounded-lg p-2 flex items-center gap-1 font-semibold";
    barText.textContent = "Chúc mừng! Đơn hàng của bạn đã đủ điều kiện MIỄN PHÍ vận chuyển!";
  } else {
    barBox.classList.remove('hidden');
    barBox.className = "text-[10px] text-amber-600 bg-amber-50 rounded-lg p-2 flex items-center gap-1 font-semibold";
    const remaining = 150000 - subtotal;
    barText.textContent = `Đặt thêm ${remaining.toLocaleString()}đ để nhận được ưu đãi MIỄN PHÍ giao hàng!`;
  }
}

// Apply Promo Code
function applyPromoCode() {
  const code = document.getElementById('promo-input').value.toUpperCase().trim();
  const feedback = document.getElementById('promo-feedback');

  if (code === 'BISTRO10') {
    isPromoApplied = true;
    appliedPromoCode = 'BISTRO10';
    feedback.textContent = 'Áp dụng thành công mã BISTRO10 (giảm 10% tổng tiền món)! 🎉';
    feedback.className = "text-[11px] text-emerald-600 font-semibold";
    feedback.classList.remove('hidden');
    showToast("Đã áp dụng mã giảm giá BISTRO10 giảm 10%!");
  } else if (code === '') {
    isPromoApplied = false;
    appliedPromoCode = '';
    feedback.classList.add('hidden');
  } else {
    isPromoApplied = false;
    appliedPromoCode = '';
    feedback.textContent = 'Mã giảm giá không hợp lệ hoặc đã hết hạn sử dụng!';
    feedback.className = "text-[11px] text-red-500 font-semibold";
    feedback.classList.remove('hidden');
  }

  updateCartUI();
}

// Drawer visibility toggles
const btnCartToggle = document.getElementById('btn-cart-toggle');
if (btnCartToggle) {
  btnCartToggle.addEventListener('click', () => {
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.remove('hidden');
    drawer.classList.add('active');
  });
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.add('hidden');
  drawer.classList.remove('active');
}

// Checkout Form Submission
const checkoutForm = document.getElementById('checkout-form');
if (checkoutForm) {
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      showToast("Giỏ hàng của bạn rỗng. Hãy thêm sản phẩm trước!", "warning");
      return;
    }

    const name = document.getElementById('order-name').value;
    const phone = document.getElementById('order-phone').value;
    const address = document.getElementById('order-address').value;
    const payment = document.getElementById('order-payment').value;
    const note = document.getElementById('order-note').value;

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const discount = isPromoApplied ? subtotal * 0.10 : 0;
    const shippingFee = subtotal >= 150000 ? 0 : 15000;
    const total = subtotal - discount + shippingFee;

    const newOrder = {
      id: `OD-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      phone,
      address,
      payment,
      note,
      items: [...cart],
      total,
      discount,
      shippingFee,
      status: 'pending', // pending, cooking, completed, cancelled
      date: new Date().toLocaleString('vi-VN')
    };

    orders.push(newOrder);
    saveState();

    // Clear cart
    cart = [];
    isPromoApplied = false;
    appliedPromoCode = '';
    document.getElementById('promo-input').value = '';
    document.getElementById('promo-feedback').classList.add('hidden');
    
    // Reset fields
    document.getElementById('order-name').value = currentUser ? currentUser.name : '';
    document.getElementById('order-phone').value = currentUser ? currentUser.phone : '';
    document.getElementById('order-address').value = currentUser ? currentUser.address : '';
    document.getElementById('order-note').value = '';

    saveState();
    updateCartUI();
    closeCartDrawer();
    
    showToast("Đặt hàng thành công! Đơn hàng của bạn đang được xử lý và nấu nướng! 🚀");
    
    // Refresh user order history dynamically if logged in
    renderUserOrders();
    
    // Render Admin order lists if workspace open
    renderAdminOrders();
  });
}

// ==================== REVIEWS AND RATING LOGIC ====================
function renderReviews() {
  const list = document.getElementById('reviews-list');
  if (!list) return;

  list.innerHTML = '';
  // Show last 5 reviews
  const displayedReviews = [...reviews].reverse().slice(0, 5);

  displayedReviews.forEach(r => {
    const starsHtml = '⭐️'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
    const box = document.createElement('div');
    box.className = 'bg-white border border-stone-100 p-4 rounded-xl shadow-xs space-y-1.5';
    box.innerHTML = `
      <div class="flex items-center justify-between">
        <h5 class="font-bold text-xs text-stone-800">${r.name}</h5>
        <span class="text-[10px] text-stone-400 font-mono">${r.date}</span>
      </div>
      <div class="text-[10px] text-amber-500 font-bold">${starsHtml}</div>
      <p class="text-xs text-stone-600 leading-relaxed font-light italic">"${r.comment}"</p>
    `;
    list.appendChild(box);
  });
}

// Rating Select Stars Control
document.querySelectorAll('.star-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    activeRating = parseInt(btn.getAttribute('data-rating'));
    updateStarUI();
  });
});

function updateStarUI() {
  document.querySelectorAll('.star-btn').forEach(btn => {
    const rating = parseInt(btn.getAttribute('data-rating'));
    const icon = btn.querySelector('svg');
    if (rating <= activeRating) {
      btn.className = "star-btn cursor-pointer transition-colors text-amber-400 bg-transparent border-0 shadow-none p-0";
    } else {
      btn.className = "star-btn cursor-pointer transition-colors text-stone-300 bg-transparent border-0 shadow-none p-0";
    }
  });
}

// Submit Review Form
const reviewForm = document.getElementById('review-form');
if (reviewForm) {
  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('review-name').value;
    const comment = document.getElementById('review-comment').value;

    const newReview = {
      id: `R-${Date.now()}`,
      name,
      rating: activeRating,
      comment,
      date: new Date().toLocaleDateString('vi-VN')
    };

    reviews.push(newReview);
    saveState();
    renderReviews();

    // Reset Form
    document.getElementById('review-name').value = '';
    document.getElementById('review-comment').value = '';
    activeRating = 5;
    updateStarUI();

    showToast("Đã gửi đánh giá của bạn thành công! Cảm ơn bạn rất nhiều! 🥰");
  });
}

// ==================== CONTACT FORM SUBMISSION ====================
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value;
    const phone = document.getElementById('contact-phone').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;

    const newMsg = {
      id: `MSG-${Date.now()}`,
      name,
      phone,
      email,
      message,
      date: new Date().toLocaleString('vi-VN')
    };

    messages.push(newMsg);
    saveState();

    // Reset Form
    document.getElementById('contact-name').value = '';
    document.getElementById('contact-phone').value = '';
    document.getElementById('contact-email').value = '';
    document.getElementById('contact-message').value = '';

    showToast("Gửi lời góp ý thành công! Chúng tôi đã tiếp nhận và sẽ sớm phản hồi! 💌");
    
    // Update admin view
    renderAdminMessages();
  });
}

// ==================== ADMIN PANEL LOGIN & ACTIONS ====================
const btnAdmin = document.getElementById('btn-admin-panel');
if (btnAdmin) {
  btnAdmin.addEventListener('click', () => {
    if (isAdminLoggedIn) {
      openAdminWorkspace();
    } else {
      document.getElementById('admin-login-modal').classList.remove('hidden');
      document.getElementById('admin-login-modal').classList.add('flex', 'active');
    }
  });
}

const btnMobileAdmin = document.getElementById('btn-mobile-admin');
if (btnMobileAdmin) {
  btnMobileAdmin.addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.add('hidden');
    if (isAdminLoggedIn) {
      openAdminWorkspace();
    } else {
      document.getElementById('admin-login-modal').classList.remove('hidden');
      document.getElementById('admin-login-modal').classList.add('flex', 'active');
    }
  });
}

function closeAdminLogin() {
  document.getElementById('admin-login-modal').classList.add('hidden');
  document.getElementById('admin-login-modal').classList.remove('flex', 'active');
}

// Submit Admin login
const adminLoginForm = document.getElementById('admin-login-form');
if (adminLoginForm) {
  adminLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('admin-user').value.trim();
    const pass = document.getElementById('admin-pass').value.trim();

    if (user === 'admin' && pass === '123456') {
      isAdminLoggedIn = true;
      closeAdminLogin();
      openAdminWorkspace();
      showToast("Chào mừng bạn quay lại hệ thống quản trị! 🛡️");
    } else {
      showToast("Tên đăng nhập hoặc mật khẩu quản trị không chính xác!", "error");
    }
    
    // Reset Form
    document.getElementById('admin-user').value = '';
    document.getElementById('admin-pass').value = '';
  });
}

// Open Workspace Dashboard
function openAdminWorkspace() {
  document.getElementById('admin-workspace-modal').classList.remove('hidden');
  document.getElementById('admin-workspace-modal').classList.add('flex', 'active');

  // Trigger content loading
  renderAdminOrders();
  renderAdminProducts();
  renderAdminMessages();
}

function closeAdminWorkspace() {
  document.getElementById('admin-workspace-modal').classList.add('hidden');
  document.getElementById('admin-workspace-modal').classList.remove('flex', 'active');
}

// Admin Tab Buttons Control
document.querySelectorAll('.admin-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Clear styles
    document.querySelectorAll('.admin-tab-btn').forEach(b => {
      b.className = "admin-tab-btn px-4 py-2 bg-stone-50 hover:bg-stone-100 text-stone-600 font-semibold rounded-xl text-xs transition-all cursor-pointer";
    });
    // Set style
    btn.className = "admin-tab-btn px-4 py-2 bg-stone-900 text-white font-bold rounded-xl text-xs shadow-sm transition-all cursor-pointer";

    const tabName = btn.getAttribute('data-tab');

    // Hide all contents
    document.querySelectorAll('.admin-tab-pane').forEach(pane => pane.classList.add('hidden'));
    
    // Show active pane
    document.getElementById(`admin-tab-${tabName}`).classList.remove('hidden');

    // Toggle Add Product button
    const btnAddProd = document.getElementById('btn-admin-add-prod');
    if (tabName === 'products') {
      btnAddProd.classList.remove('hidden');
    } else {
      btnAddProd.classList.add('hidden');
    }
  });
});

// Admin Panel Lists Rendering
function renderAdminOrders() {
  const rows = document.getElementById('admin-orders-rows');
  const emptyState = document.getElementById('admin-orders-empty');
  const countBadge = document.getElementById('admin-orders-count');
  
  if (!rows) return;
  countBadge.textContent = orders.length;

  if (orders.length === 0) {
    rows.innerHTML = '';
    emptyState.classList.remove('hidden');
    emptyState.classList.add('flex');
    return;
  } else {
    emptyState.classList.add('hidden');
    emptyState.classList.remove('flex');
  }

  rows.innerHTML = '';
  // Show orders sorted by newest
  const sortedOrders = [...orders].reverse();

  sortedOrders.forEach(o => {
    const itemsListHtml = o.items.map(item => `
      <div class="leading-relaxed">
        • <span class="font-bold text-stone-800">${item.qty}x</span> ${item.name} 
        <span class="text-[9px] text-stone-400">(${item.size})</span>
        ${item.toppings.length > 0 ? `<span class="text-[9px] text-stone-400 block pl-3">+ ${item.toppings.map(t => t.name).join(', ')}</span>` : ''}
      </div>
    `).join('');

    const tr = document.createElement('tr');
    tr.className = 'hover:bg-stone-50/50 transition-colors border-b border-stone-100 text-[11px]';
    
    // Status badges options
    const statusSelect = `
      <select onchange="updateOrderStatus('${o.id}', this.value)" class="px-2 py-1 bg-white border border-stone-200 rounded-lg text-[10px] font-bold focus:outline-none">
        <option value="pending" ${o.status === 'pending' ? 'selected' : ''}>Chờ xử lý</option>
        <option value="cooking" ${o.status === 'cooking' ? 'selected' : ''}>Đang nấu</option>
        <option value="completed" ${o.status === 'completed' ? 'selected' : ''}>Đã giao</option>
        <option value="cancelled" ${o.status === 'cancelled' ? 'selected' : ''}>Đã hủy</option>
      </select>
    `;

    const paymentText = o.payment === 'cash' ? '💵 Tiền mặt' : '💳 Quét QR';

    tr.innerHTML = `
      <td class="px-4 py-3 font-bold text-stone-800 font-mono">${o.id}</td>
      <td class="px-4 py-3">
        <span class="font-bold text-stone-800 block">${o.name}</span>
        <span class="text-stone-400 block">${o.phone}</span>
        <span class="text-stone-400 block truncate max-w-[150px]" title="${o.address}">${o.address}</span>
      </td>
      <td class="px-4 py-3 text-stone-600 max-w-[200px]">${itemsListHtml}</td>
      <td class="px-4 py-3 font-bold font-mono text-stone-900">${o.total.toLocaleString()}đ</td>
      <td class="px-4 py-3 text-stone-500">${paymentText}</td>
      <td class="px-4 py-3">${statusSelect}</td>
      <td class="px-4 py-3 text-right">
        <button onclick="deleteOrder('${o.id}')" class="p-1 hover:bg-red-50 text-stone-400 hover:text-red-500 rounded-lg transition-colors bg-transparent border-0 cursor-pointer shadow-none">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
        </button>
      </td>
    `;
    rows.appendChild(tr);
  });
}

function updateOrderStatus(orderId, newStatus) {
  const order = orders.find(o => o.id === orderId);
  if (!order) return;

  order.status = newStatus;
  saveState();
  showToast(`Đã cập nhật trạng thái đơn ${orderId} thành công!`);
  renderAdminOrders();
}

function deleteOrder(orderId) {
  orders = orders.filter(o => o.id !== orderId);
  saveState();
  showToast(`Đã xóa đơn ${orderId}`);
  renderAdminOrders();
}

function renderAdminProducts() {
  const box = document.getElementById('admin-products-list');
  const countBadge = document.getElementById('admin-products-count');
  
  if (!box) return;
  countBadge.textContent = products.length;

  box.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'flex items-center gap-4 bg-white p-3 border border-stone-100 rounded-2xl shadow-xs justify-between';
    
    const categoryName = p.category === 'coffee' ? 'Cà phê' : p.category === 'tea' ? 'Trà hoa quả' : p.category === 'juice' ? 'Nước ép' : 'Trà sữa';

    card.innerHTML = `
      <div class="flex items-center gap-3">
        <img src="${p.image}" alt="${p.name}" class="w-12 h-12 rounded-xl object-cover">
        <div>
          <h4 class="text-xs font-bold text-stone-900 leading-tight">${p.name}</h4>
          <span class="text-[9px] text-amber-600 font-bold uppercase block">${categoryName} • ${p.price.toLocaleString()}đ</span>
          <span class="text-[10px] ${p.available ? 'text-emerald-500 font-semibold' : 'text-stone-400'}">${p.available ? 'Còn hàng' : 'Tạm hết'}</span>
        </div>
      </div>

      <div class="flex items-center gap-1.5">
        <button onclick="openProductFormModal('${p.id}')" class="p-1.5 bg-stone-50 hover:bg-stone-100 text-stone-600 rounded-lg text-[10px] font-bold cursor-pointer transition-all">Sửa</button>
        <button onclick="deleteProduct('${p.id}')" class="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-[10px] font-bold cursor-pointer transition-all">Xóa</button>
      </div>
    `;
    box.appendChild(card);
  });
}

function deleteProduct(prodId) {
  products = products.filter(p => p.id !== prodId);
  saveState();
  showToast("Đã xóa sản phẩm thành công!");
  renderAdminProducts();
  renderCatalog();
}

function renderAdminMessages() {
  const box = document.getElementById('admin-messages-list');
  const emptyState = document.getElementById('admin-messages-empty');
  const countBadge = document.getElementById('admin-messages-count');

  if (!box) return;
  countBadge.textContent = messages.length;

  if (messages.length === 0) {
    box.innerHTML = '';
    emptyState.classList.remove('hidden');
    emptyState.classList.add('flex');
    return;
  } else {
    emptyState.classList.add('hidden');
    emptyState.classList.remove('flex');
  }

  box.innerHTML = '';
  const sortedMessages = [...messages].reverse();

  sortedMessages.forEach(m => {
    const card = document.createElement('div');
    card.className = 'bg-stone-50 border border-stone-100 p-4 rounded-xl space-y-1.5 text-xs text-stone-600';
    card.innerHTML = `
      <div class="flex items-center justify-between">
        <h5 class="font-bold text-stone-800">${m.name}</h5>
        <span class="text-[10px] text-stone-400 font-mono">${m.date}</span>
      </div>
      <div class="text-[10px] font-semibold text-stone-500">📞 SĐT: ${m.phone} | ✉️ Email: ${m.email || 'không có'}</div>
      <p class="text-stone-700 pt-1 border-t border-stone-200/50 leading-relaxed italic font-light">"${m.message}"</p>
    `;
    box.appendChild(card);
  });
}

// Add/Edit Product Modal triggers
const btnAddProd = document.getElementById('btn-admin-add-prod');
if (btnAddProd) {
  btnAddProd.addEventListener('click', () => {
    openProductFormModal(null);
  });
}

function openProductFormModal(prodId) {
  const title = document.getElementById('product-form-title');
  const idInput = document.getElementById('edit-prod-id');
  
  const form = document.getElementById('product-admin-form');

  if (prodId === null) {
    title.textContent = 'Thêm Thức Uống Mới';
    idInput.value = '';
    form.reset();
    document.getElementById('prod-available').checked = true;
  } else {
    const p = products.find(prod => prod.id === prodId);
    if (!p) return;

    title.textContent = 'Sửa Thông Tin Thức Uống';
    idInput.value = p.id;
    
    document.getElementById('prod-name').value = p.name;
    document.getElementById('prod-category').value = p.category;
    document.getElementById('prod-price').value = p.price;
    document.getElementById('prod-is-promo').checked = p.isPromo || false;
    document.getElementById('prod-promo-price').value = p.promoPrice || '';
    document.getElementById('prod-is-new').checked = p.isNew || false;
    document.getElementById('prod-is-featured').checked = p.isFeatured || false;
    document.getElementById('prod-image').value = p.image || '';
    document.getElementById('prod-desc').value = p.description;
    document.getElementById('prod-available').checked = p.available !== false;
  }

  document.getElementById('product-form-modal').classList.remove('hidden');
  document.getElementById('product-form-modal').classList.add('flex', 'active');
}

function closeProductFormModal() {
  document.getElementById('product-form-modal').classList.add('hidden');
  document.getElementById('product-form-modal').classList.remove('flex', 'active');
}

// Submit Product Form
const productAdminForm = document.getElementById('product-admin-form');
if (productAdminForm) {
  productAdminForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = document.getElementById('edit-prod-id').value;
    const name = document.getElementById('prod-name').value;
    const category = document.getElementById('prod-category').value;
    const price = parseInt(document.getElementById('prod-price').value);
    const isPromo = document.getElementById('prod-is-promo').checked;
    const promoPrice = document.getElementById('prod-promo-price').value ? parseInt(document.getElementById('prod-promo-price').value) : null;
    const isNew = document.getElementById('prod-is-new').checked;
    const isFeatured = document.getElementById('prod-is-featured').checked;
    const image = document.getElementById('prod-image').value || 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80';
    const description = document.getElementById('prod-desc').value;
    const available = document.getElementById('prod-available').checked;

    if (id === '') {
      // Create new
      const newProd = {
        id: `p-${Date.now()}`,
        name,
        category,
        price,
        isPromo,
        promoPrice,
        isNew,
        isFeatured,
        image,
        description,
        available,
        rating: 4.8
      };
      products.push(newProd);
      showToast("Đã thêm sản phẩm mới thành công!");
    } else {
      // Edit
      const pIndex = products.findIndex(p => p.id === id);
      if (pIndex !== -1) {
        products[pIndex] = {
          ...products[pIndex],
          name,
          category,
          price,
          isPromo,
          promoPrice,
          isNew,
          isFeatured,
          image,
          description,
          available
        };
        showToast("Đã cập nhật sản phẩm thành công!");
      }
    }

    saveState();
    closeProductFormModal();
    renderAdminProducts();
    renderCatalog();
  });
}

// ==================== CHATBOT LOGIC (AI ASSISTANT) ====================
let chatHistory = [];

const btnChatLaunch = document.getElementById('btn-chatbot-launch');
if (btnChatLaunch) {
  btnChatLaunch.addEventListener('click', () => {
    const chatWin = document.getElementById('chatbot-window');
    chatWin.classList.toggle('hidden');
    
    // Auto-scroll to bottom
    const messagesBox = document.getElementById('chatbot-messages');
    messagesBox.scrollTop = messagesBox.scrollHeight;
  });
}

function closeChatbot() {
  document.getElementById('chatbot-window').classList.add('hidden');
}

function renderChatHistory() {
  const box = document.getElementById('chatbot-messages');
  if (!box) return;

  box.innerHTML = '';

  // Add Initial Greeting
  const greetingBubble = document.createElement('div');
  greetingBubble.className = 'flex gap-2.5 items-start max-w-[85%]';
  greetingBubble.innerHTML = `
    <div class="w-7 h-7 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-xs flex-shrink-0">🐻</div>
    <div class="bg-white border border-stone-100 p-3 rounded-2xl rounded-tl-none text-xs leading-relaxed shadow-xs text-stone-700">
      Xin chào! Tôi là Trợ lý ảo AI của **Bear Cần Giuộc**. 🐻🌸 Tôi có thể tư vấn cho bạn các món nước ngon, giá tốt, khuyến mãi hôm nay, hay nguyên liệu sạch hữu cơ của quán. Bạn cần tư vấn gì ạ?
    </div>
  `;
  box.appendChild(greetingBubble);

  chatHistory.forEach(msg => {
    const row = document.createElement('div');
    if (msg.role === 'user') {
      row.className = 'flex gap-2.5 items-start justify-end max-w-[85%] ml-auto';
      row.innerHTML = `
        <div class="bg-stone-900 text-white p-3 rounded-2xl rounded-tr-none text-xs leading-relaxed shadow-xs">
          ${msg.text}
        </div>
      `;
    } else {
      row.className = 'flex gap-2.5 items-start max-w-[85%]';
      row.innerHTML = `
        <div class="w-7 h-7 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-xs flex-shrink-0">🐻</div>
        <div class="bg-white border border-stone-100 p-3 rounded-2xl rounded-tl-none text-xs leading-relaxed shadow-xs text-stone-700">
          ${formatMarkdown(msg.text)}
        </div>
      `;
    }
    box.appendChild(row);
  });

  box.scrollTop = box.scrollHeight;
}

// Simple bold/list markdown formatter helper
function formatMarkdown(text) {
  // Bold **text**
  let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  // Lists
  formatted = formatted.replace(/- (.*?)\n/g, '• $1<br>');
  // Newlines
  formatted = formatted.replace(/\n/g, '<br>');
  return formatted;
}

// Quick Preset Prompts Handler
function sendQuickPrompt(promptText) {
  sendUserMessage(promptText);
}

// Main Submit Text
const chatbotInputForm = document.getElementById('chatbot-input-form');
if (chatbotInputForm) {
  chatbotInputForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chatbot-input');
    const val = input.value.trim();
    if (val === '') return;

    sendUserMessage(val);
    input.value = '';
  });
}

function sendUserMessage(text) {
  chatHistory.push({ role: 'user', text });
  renderChatHistory();

  // Draw typing bubble
  const box = document.getElementById('chatbot-messages');
  const typingBubble = document.createElement('div');
  typingBubble.id = 'chat-typing-bubble';
  typingBubble.className = 'flex gap-2.5 items-start max-w-[85%]';
  typingBubble.innerHTML = `
    <div class="w-7 h-7 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-xs flex-shrink-0">🐻</div>
    <div class="bg-white border border-stone-100 p-3 rounded-2xl rounded-tl-none text-xs leading-relaxed shadow-xs text-stone-400 flex items-center gap-1">
      <span class="animate-bounce font-extrabold">•</span>
      <span class="animate-bounce delay-100 font-extrabold">•</span>
      <span class="animate-bounce delay-200 font-extrabold">•</span>
    </div>
  `;
  box.appendChild(typingBubble);
  box.scrollTop = box.scrollHeight;

  // Make API post or Offline Preset Reply fallback
  fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: text,
      history: chatHistory.slice(0, -1), // skip last message which was just pushed
      products: products
    })
  })
  .then(res => res.json())
  .then(data => {
    typingBubble.remove();
    chatHistory.push({ role: 'model', text: data.reply });
    renderChatHistory();
  })
  .catch(err => {
    // Graceful offline local fallback when running in simple VS Code Live Server
    console.log("Using smart offline preset fallback:", err);
    typingBubble.remove();
    
    const reply = getLocalPresetAnswer(text);
    chatHistory.push({ role: 'model', text: reply });
    renderChatHistory();
  });
}

// Local Answer generator for Offline Mode in VS Code
function getLocalPresetAnswer(text) {
  const norm = text.toLowerCase().trim();
  
  if (norm.includes("bán chạy") || norm.includes("best seller") || norm.includes("bán chạy nhất") || norm.includes("ban chay")) {
    return `🌟 **Các món nước bán chạy nhất (Best Seller) tại Bear Cần Giuộc:**\n\n1. **Cà Phê Muối Bear**: Vị đậm đà của cà phê Robusta rang mộc kết hợp với lớp kem muối béo ngậy, mặn mặn béo béo đặc trưng cực gây nghiện. ☕\n2. **Trà Đào Cam Sả**: Vị đào ngọt lịm kết hợp cùng vị chua nhẹ của cam tươi và hương sả thơm nồng thanh lọc cơ thể. 🍑\n3. **Trà Sữa Matcha Trân Châu**: Bột Matcha Nhật Bản nguyên chất thơm dịu hòa cùng sữa béo thơm bùi, kèm trân châu đen kinh điển. 🍵\n4. **Nước Ép Thơm Dưa Hấu**: Sự kết hợp tuyệt vời từ dưa hấu ngọt mát và thơm giải nhiệt cực nhanh.\n\n*👉 Mời bạn nhấn chọn các món này trên thực đơn bên cạnh và thêm vào giỏ hàng ngay nhé!*`;
  }
  
  if (norm.includes("nguyên liệu") || norm.includes("sạch không") || norm.includes("sach khong") || norm.includes("nguyen lieu") || norm.includes("an toàn")) {
    return `🌿 **Bear Cần Giuộc cam kết sử dụng nguyên liệu sạch 100%:**\n\n- **Trái cây**: 100% organic, nhập mới từ nông trại đạt chuẩn VietGAP mỗi sáng và vắt ép tươi mới ngay khi khách gọi món. 🍓\n- **Cà phê**: Hạt Robusta tuyển chọn từ Đắk Lắk, rang mộc mạc nguyên bản, pha phin truyền thống hảo hạng. ☕\n- **Trà & Sữa**: Sử dụng lá trà khô chọn lọc kết hợp bột matcha nguyên chất nhập khẩu Nhật Bản và sữa đặc chất lượng cao. 🍵\n- **Hệ thống nước & đá**: Đá viên tinh khiết lọc qua công nghệ RO khép kín, đạt chuẩn an toàn vệ sinh thực phẩm tuyệt đối.\n\n*Sức khỏe và sự an tâm của quý khách luôn là sứ mệnh hàng đầu của quán! 🌸*`;
  }
  
  if (norm.includes("khuyến mãi") || norm.includes("khuyen mai") || norm.includes("giảm giá") || norm.includes("mã giảm") || norm.includes("bistro10") || norm.includes("ưu đãi")) {
    return `🎉 **Chương trình khuyến mãi cực hot hôm nay:**\n\n- **Mã giảm giá đặc biệt**: Nhập mã **BISTRO10** khi thanh toán để nhận ngay ưu đãi giảm **10%** tổng hóa đơn đơn hàng. 🎁\n- **Giờ vàng đồng giá**: Đồng giá từ 25,000đ cho một số món trà sữa thơm ngon từ **14:00 - 16:00** từ Thứ Hai đến Thứ Sáu.\n- **Ưu đãi Free Ship**: Miễn phí giao hàng cho hóa đơn từ 150,000đ trở lên trong phạm vi bán kính 2km.\n\n*👉 Hãy nhập mã **BISTRO10** trong giỏ hàng để đặt món giá hời nhé!*`;
  }
  
  if (norm.includes("trà hoa quả") || norm.includes("tra hoa qua") || norm.includes("thanh mát") || norm.includes("tư vấn trà") || norm.includes("giải nhiệt")) {
    return `🍹 **Các món Trà hoa quả tươi mát thanh nhiệt thích hợp nhất dành cho bạn:**\n\n- **Trà Đào Sả Hồng Kim**: Hương vị sả nồng nàn quyện cùng những lát đào giòn ngọt sần sật mang lại cảm giác cực sảng khoái. 🍑\n- **Trà Ô Long Vải Sen Vàng**: Vị thanh tao ngọt thanh dịu của quả vải thiều mọng nước kết hợp hạt sen bùi ngậy dầy dặn. 🌸\n- **Trà Dâu Đông Du**: Cốt lục trà lài thanh thanh, dâu tây tươi chua ngọt sảng khoái ngày nắng nóng. 🍓\n\n*💡 Bạn hoàn toàn có thể điều chỉnh lượng đá/đường theo sở thích của mình. Mời bạn chọn món trà ưa thích ngay trên thực đơn nhé!*`;
  }

  return `Chào bạn! Tôi có thể giúp gì cho bạn? Bạn có thể hỏi tôi về các thông tin sau:\n1. **Khuyến mãi hôm nay**: Mã ưu đãi và chính sách ship.\n2. **Danh sách bán chạy nhất**: Best Seller của quán.\n3. **Nguyên liệu sản xuất**: Cam kết organic, sạch của quán.\n4. **Gợi ý món trà/cà phê**: Tư vấn theo sở thích.\n\nChúc bạn có một ngày ngọt lành! 🐻☕`;
}

// ==================== APP INITIALIZATION ====================
window.addEventListener('DOMContentLoaded', () => {
  // Initialize Firebase Social Authentication
  initFirebase();

  // Render views
  renderCatalog();
  renderReviews();
  updateCartUI();
  updateUserAuthUI();

  // Mobile navigation hamburger toggle
  const btnMob = document.getElementById('btn-mobile-toggle');
  if (btnMob) {
    btnMob.addEventListener('click', () => {
      const menu = document.getElementById('mobile-menu');
      menu.classList.toggle('hidden');
    });
  }

  // Draw initial star indicators
  updateStarUI();
});
