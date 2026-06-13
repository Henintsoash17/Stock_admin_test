<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'name',
        'description',
        'prix_unitaire',
        'stock_actuel',
        'stock_bas',
        'is_active',
    ];

    protected $casts = [
        'prix_unitaire' => 'decimal:2',
        'stock_actuel' => 'integer',
        'stock_bas' => 'integer',
        'is_active' => 'boolean',
    ];

    public function stockMouvements(): HasMany
    {
        return $this->hasMany(StockMouvement::class)->latest();
    }
}
