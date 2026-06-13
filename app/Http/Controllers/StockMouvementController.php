<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\StockMouvement;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class StockMouvementController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $payload = $request->validate([
            'product_id' => ['required', 'integer', 'exists:products,id'],
            'type' => ['required', 'in:entrée,sortie'],
            'quantite' => ['required', 'integer', 'min:1'],
            'note' => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($payload, $request): void {
            $product = Product::query()
                ->whereKey($payload['product_id'])
                ->lockForUpdate()
                ->firstOrFail();

            $quantite = (int) $payload['quantite'];
            $stockActuel = (int) $product->stock_actuel;

            if ($payload['type'] === 'sortie' && $stockActuel < $quantite) {
                throw ValidationException::withMessages([
                    'quantite' => 'Stock insuffisant pour cette sortie.',
                ]);
            }

            $newStock = $payload['type'] === 'entrée'
                ? $stockActuel + $quantite
                : $stockActuel - $quantite;

            $product->update([
                'stock_actuel' => $newStock,
            ]);

            StockMouvement::create([
                'product_id' => $product->id,
                'performed_by' => $request->user()->id,
                'type' => $payload['type'],
                'quantite' => $quantite,
                'balance_after' => $newStock,
                'note' => $payload['note'] ?? null,
            ]);
        });

        return back()->with('success', 'Mouvement de stock enregistré.');
    }
}
