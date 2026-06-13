<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StockMouvement extends Model
{
    use HasFactory;

    protected $fillable = [
        'product_id',
        'performed_by',
        'type',
        'quantite',
        'balance_after',
        'note',
    ];

    protected $casts = [
        'product_id' => 'integer',
        'performed_by' => 'integer',
        'quantite' => 'integer',
        'balance_after' => 'integer',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'performed_by');
    }
}
