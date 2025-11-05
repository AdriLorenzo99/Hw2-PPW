// app/Controllers/Http/PagesController.ts

import { HttpContext } from '@adonisjs/core/http'
import { v4 as uuidv4 } from 'uuid' 

// --- DUMMY DATA ---
const DEFAULT_GAMES = [
    { id: 1, name: 'Mobile Legends', slug: 'mobile-legends', image: 'mobile_legend.png', motto: 'Diamond instan untuk skin dan starlight member' },
    { id: 2, name: 'Roblox', slug: 'roblox', image: 'Robloxx.png', motto: 'Robux untuk item virtual dan game pass' },
    { id: 3, name: 'PUBG Mobile', slug: 'pubg', image: 'PUBG.png', motto: 'UC untuk royale pass dan senjata premium' },
];

const PRODUCTS: any[] = [
    ...DEFAULT_GAMES.map(g => ({ 
        id: g.id, name: g.name, slug: g.slug, image: g.image, motto: g.motto, price: 0, is_base_game: true, is_package: false, base_game_slug: g.slug, description: g.motto
    })),
    // Mobile Legends (5 Item)
    { id: 101, name: '50 Diamond', slug: '50-diamond', price: 'Rp 15.000', description: 'Paket pemula', image: 'diamond_ml.png', is_base_game: false, is_package: true, base_game_slug: 'mobile-legends', motto: 'Paket Diamond ML' },
    { id: 102, name: '200 Diamond', slug: '200-diamond', price: 'Rp 45.000', description: 'Cukup untuk skin standar', image: 'diamond_ml.png', is_base_game: false, is_package: true, base_game_slug: 'mobile-legends', motto: 'Paket Diamond ML' },
    { id: 103, name: '300 Diamond', slug: '300-diamond', price: 'Rp 75.000', description: 'Starlight member', image: 'diamond_ml.png', is_base_game: false, is_package: true, base_game_slug: 'mobile-legends', motto: 'Paket Diamond ML' },
    { id: 104, name: '725 Diamond', slug: '725-diamond', price: 'Rp 150.000', description: 'Paket premium', image: 'diamond_ml.png', is_base_game: false, is_package: true, base_game_slug: 'mobile-legends', motto: 'Paket Diamond ML' },
    { id: 105, name: '1250 Diamond', slug: '1250-diamond', price: 'Rp 250.000', description: 'Ultimate pack', image: 'diamond_ml.png', is_base_game: false, is_package: true, base_game_slug: 'mobile-legends', motto: 'Paket Diamond ML' },
    // PUBG Mobile (5 Item)
    { id: 201, name: '60 UC', slug: '60-uc', price: 'Rp 15.000', description: 'Paket starter', image: 'UC_PUBG.png', is_base_game: false, is_package: true, base_game_slug: 'pubg', motto: 'Paket UC PUBG' },
    { id: 202, name: '325 UC', slug: '325-uc', price: 'Rp 80.000', description: 'Royale pass', image: 'UC_PUBG.png', is_base_game: false, is_package: true, base_game_slug: 'pubg', motto: 'Paket UC PUBG' },
    { id: 203, name: '660 UC', slug: '660-uc', price: 'Rp 160.000', description: 'Upgrade senjata', image: 'UC_PUBG.png', is_base_game: false, is_package: true, base_game_slug: 'pubg', motto: 'Paket UC PUBG' },
    { id: 204, name: '1800 UC', slug: '1800-uc', price: 'Rp 420.000', description: 'Paket pro', image: 'UC_PUBG.png', is_base_game: false, is_package: true, base_game_slug: 'pubg', motto: 'Paket UC PUBG' },
    { id: 205, name: '3875 UC', slug: '3875-uc', price: 'Rp 900.000', description: 'Ultimate pack', image: 'UC_PUBG.png', is_base_game: false, is_package: true, base_game_slug: 'pubg', motto: 'Paket UC PUBG' },
    // Roblox (5 Item)
    { id: 301, name: '400 Robux', slug: '400-robux', price: 'Rp 65.000', description: 'Avatar customization', image: 'Robux.png', is_base_game: false, is_package: true, base_game_slug: 'roblox', motto: 'Paket Robux Roblox' },
    { id: 302, name: '800 Robux', slug: '800-robux', price: 'Rp 125.000', description: 'Game pass populer', image: 'Robux.png', is_base_game: false, is_package: true, base_game_slug: 'roblox', motto: 'Paket Robux Roblox' },
    { id: 303, name: '1700 Robux', slug: '1700-robux', price: 'Rp 250.000', description: 'Creator konten', image: 'Robux.png', is_base_game: false, is_package: true, base_game_slug: 'roblox', motto: 'Paket Robux Roblox' },
    { id: 304, name: '4500 Robux', slug: '4500-robux', price: 'Rp 650.000', description: 'Pengalaman lengkap', image: 'Robux.png', is_base_game: false, is_package: true, base_game_slug: 'roblox', motto: 'Paket Robux Roblox' },
    { id: 305, name: '10000 Robux', slug: '10000-robux', price: 'Rp 1.400.000', description: 'Bonus Robux ekstra', image: 'Robux.png', is_base_game: false, is_package: true, base_game_slug: 'roblox', motto: 'Paket Robux Roblox' },
];

const WISHLISTS: any[] = []; 

export default class PagesController {
    
    // --- USER PAGES ---
    async index({ view }: HttpContext) {
        const baseGames = PRODUCTS.filter(p => p.is_base_game);
        return view.render('pages/home', { products: baseGames });
    }

    async showGameDetail({ view, request, response }: HttpContext) {
        const urlPath = request.url().split('?')[0]; 
        const gameSlug = urlPath.replace(/^\/|\/$/g, ''); 
        
        const baseGame = DEFAULT_GAMES.find(g => g.slug === gameSlug);
        if (!baseGame) {
            return response.redirect().toRoute('home'); 
        }

        const gamePackages = PRODUCTS.filter(p => p.base_game_slug === gameSlug && p.is_package);

        return view.render(`pages/${gameSlug}`, { 
            baseGame, 
            packages: gamePackages, 
        });
    }

    async search({ request, view }: HttpContext) {
        const query = request.input('q', '').toLowerCase();
        const filteredProducts = PRODUCTS.filter(p => 
            p.is_base_game && (
                p.name.toLowerCase().includes(query) || 
                p.motto.toLowerCase().includes(query)
            )
        );
        return view.render('pages/search_results', { query, products: filteredProducts });
    }

    async transaction({ view, params }: HttpContext) {
        const item = {
            game: params.gameSlug.replace(/-/g, ' ').split(' ').map((s: string) => s.charAt(0).toUpperCase() + s.slice(1)).join(' '),
            item: params.itemId.replace(/-/g, ' ').split(' ').map((s: string) => s.charAt(0).toUpperCase() + s.slice(1)).join(' '),
            name: params.name,
            userId: params.userId,
        };
        return view.render('pages/transaction', { item });
    }
    
    async addToWishlist({ request, response }: HttpContext) {
        const { productName, game, name, userId } = request.only(['productName', 'game', 'name', 'userId']);
        
        if (!name || !userId) {
            return response.badRequest('Nama dan ID wajib diisi.')
        }

        WISHLISTS.push({ 
            id: uuidv4(), 
            userName: name,
            userId: userId,
            productName: productName, 
            game: game, 
            date: new Date().toLocaleDateString('id-ID'), 
        });

        return response.redirect().toRoute('transaction', { 
            gameSlug: game.toLowerCase().replace(/\s+/g, '-'), 
            itemId: productName.toLowerCase().replace(/\s+/g, '-'),
            name: name.replace(/\s+/g, '-'),
            userId: userId, 
        });
    }

    async contact({ view }: HttpContext) {
        return view.render('pages/contact');
    }

    // --- SELLER PAGES ---

    // BARU: Menampilkan halaman login seller
    async sellerLogin({ view }: HttpContext) {
        return view.render('seller/login');
    }

    // BARU: Menangani submit login dan redirect ke dashboard
    async handleSellerLogin({ request, response }: HttpContext) {
        const { username } = request.only(['username']);
        
        if (!username || username.trim() === '') {
            return response.badRequest('Username wajib diisi.');
        }

        // Redirect ke dashboard dengan username sebagai query parameter
        return response.redirect().toRoute('seller.dashboard', {}, { qs: { username: username } });
    }


    async sellerDashboard({ view, request }: HttpContext) {
        // PERBAIKAN: Mengambil username dari query parameter yang dikirim setelah login
        const username = request.input('username', 'Seller'); 
        return view.render('seller/dashboard', { 
            products: PRODUCTS.filter(p => p.is_base_game),
            username: username // Variabel ini yang akan digunakan di dashboard.edge
        });
    }
    
    async viewWishlists({ view }: HttpContext) {
        return view.render('seller/wishlists', { wishlists: WISHLISTS });
    }

    async addItemView({ view }: HttpContext) {
        return view.render('seller/add_item', { games: DEFAULT_GAMES });
    }

    async saveNewItem({ request, response }: HttpContext) {
        const { base_game_slug, name, price, description, image_file, motto } = request.only(['base_game_slug', 'name', 'price', 'description', 'image_file', 'motto']);
        
        if (!base_game_slug || !name || !price || !description) {
            return response.badRequest('Semua field wajib diisi.');
        }

        PRODUCTS.push({
            id: uuidv4(),
            name: name,
            slug: name.toLowerCase().replace(/\s+/g, '-'), 
            price: 'Rp ' + Number(price).toLocaleString('id-ID'), 
            description: description, 
            motto: motto || name, 
            image: image_file || 'diamond_ml.png', 
            is_base_game: false,
            is_package: true,
            base_game_slug: base_game_slug,
        });

        return response.redirect().toRoute('seller.dashboard');
    }
}