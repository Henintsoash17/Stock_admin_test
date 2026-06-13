<?php

namespace App\Support\Validation;

class CommonRules
{
    /**
     * Règles de validation réutilisables pour Product.
     */
    public static function product(?int $productId = null): array
    {
        $codeUniqueRule = 'required|string|max:255|unique:products,code';

        if ($productId !== null) {
            $codeUniqueRule .= ',' . $productId;
        }

        return [
            'code' => $codeUniqueRule,
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'prix_unitaire' => 'required|numeric|min:0|max:9999999999.99',
            'stock_actuel' => 'required|integer|min:0',
            'stock_bas' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
        ];
    }

    /**
     * Règles de validation réutilisables pour Client.
     */
    public static function client(?int $clientId = null): array
    {
        $emailUniqueRule = 'nullable|email|max:255|unique:clients,email';

        if ($clientId !== null) {
            $emailUniqueRule .= ',' . $clientId;
        }

        return [
            'name' => 'required|string|max:255',
            'email' => $emailUniqueRule,
            'phone' => 'required|string|max:50',
            'company' => 'required|string|max:255',
            'address' => 'required|string|max:255',
            'notes' => 'nullable|string',
            'is_active' => 'required|boolean',
        ];
    }

    /**
     * Règles de validation réutilisables pour StockMouvement.
     */
    public static function stockMouvement(): array
    {
        return [
            'product_id' => 'required|integer|exists:products,id',
            'performed_by' => 'nullable|integer|exists:users,id',
            'type' => 'required|in:entrée,sortie',
            'quantite' => 'required|integer|min:0',
            'balance_after' => 'required|integer|min:0',
            'note' => 'nullable|string',
        ];
    }

    /**
     * Règles de validation réutilisables pour User admin-only.
     */
    public static function user(?int $userId = null): array
    {
        $emailUniqueRule = 'required|email|max:255|unique:users,email';

        if ($userId !== null) {
            $emailUniqueRule .= ',' . $userId;
        }

        return [
            'name' => 'required|string|max:255',
            'email' => $emailUniqueRule,
            'password' => $userId === null
                ? 'required|string|min:8|confirmed'
                : 'nullable|string|min:8|confirmed',
            'is_admin' => 'required|boolean',
        ];
    }
}
