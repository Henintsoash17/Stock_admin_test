<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Product;
use App\Models\StockMouvement;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $stats = [
            'products_total' => Product::count(),
            'products_active' => Product::where('is_active', true)->count(),
            'clients_total' => Client::count(),
            'stock_mouvements_total' => StockMouvement::count(),
            'low_stock_count' => Product::whereColumn('stock_actuel', '<=', 'stock_bas')->count(),
        ];

        $lowStockProducts = Product::query()
            ->select(['id', 'code', 'name', 'stock_actuel', 'stock_bas', 'is_active'])
            ->whereColumn('stock_actuel', '<=', 'stock_bas')
            ->orderBy('stock_actuel')
            ->limit(10)
            ->get();

        $latestMouvements = StockMouvement::query()
            ->with([
                'product:id,code,name',
                'user:id,name',
            ])
            ->latest()
            ->limit(10)
            ->get();

        return Inertia::render('Dashboard', [
            'stats' => $stats,
            'lowStockProducts' => $lowStockProducts,
            'latestMouvements' => $latestMouvements,
        ]);
    }
}
