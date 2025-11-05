/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
// Pastikan path impor ini benar
import PagesController from '../app/controllers/pages_controller.js' 

router.get('/', [PagesController, 'index']).as('home')

// Rute Game Detail yang memuat data dinamis
router.get('/mobile-legends', [PagesController, 'showGameDetail']).as('mobile_legends')
router.get('/pubg', [PagesController, 'showGameDetail']).as('pubg')
router.get('/roblox', [PagesController, 'showGameDetail']).as('roblox')


// ==========================================================
// --- Rute (User/Public) ---
// ==========================================================

// 1. Search
router.get('/search', [PagesController, 'search']).as('search')

// 2. Transaction (Halaman Konfirmasi)
router.get('/transaction/:gameSlug/:itemId/:name/:userId', [PagesController, 'transaction']).as('transaction')

// 3. Contact us
router.on('/contact').render('pages/contact').as('contact')

// 4. Wishlist Action (POST - Menerima form 'Beli Sekarang')
router.post('/add-to-wishlist', [PagesController, 'addToWishlist']).as('add_to_wishlist')


// ==========================================================
// --- Rute (Seller Group & Auth) ---
// ==========================================================

// 1. Rute GET untuk menampilkan halaman login
router.get('/seller/login', [PagesController, 'sellerLogin']).as('seller.login') 

// 2. Rute POST untuk memproses login (INI YANG AKAN LANGSUNG MENGARAHKAN KE DASHBOARD)
router.post('/seller/login', [PagesController, 'handleSellerLogin']).as('seller.handle_login') 

// Route Group untuk fitur di dalam dashboard (URL /seller/...)
router.group(() => {
    // Dashboard: URL menjadi /seller/dashboard (Tujuan Redirect setelah login sukses)
    router.get('/dashboard', [PagesController, 'sellerDashboard']).as('dashboard') 

    // Add Item
    router.get('/add-item', [PagesController, 'addItemView']).as('add_item')
    router.post('/add-item', [PagesController, 'saveNewItem']).as('add_item.post')

    // View Wishlists
    router.get('/wishlists', [PagesController, 'viewWishlists']).as('wishlists') 

}).prefix('/seller').as('seller')