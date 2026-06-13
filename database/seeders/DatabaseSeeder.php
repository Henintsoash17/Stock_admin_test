<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\Product;
use App\Models\StockMouvement;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $admin = User::query()->updateOrCreate(
            ['email' => 'admin@stock.local'],
            [
                'name' => 'Administrateur',
                'password' => Hash::make('admin12345'),
                'email_verified_at' => now(),
                'is_admin' => true,
            ]
        );

        $testUser = User::query()->updateOrCreate(
            ['email' => 'test@stock.local'],
            [
                'name' => 'Utilisateur Test',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
                'is_admin' => false,
            ]
        );

        $users = User::factory()
            ->nonAdmin()
            ->count(12)
            ->create();

        $products = Product::factory()
            ->count(35)
            ->create();

        Client::factory()
            ->count(40)
            ->create();

        $actors = User::query()
            ->where('is_admin', false)
            ->pluck('id')
            ->all();

        if (empty($actors)) {
            $actors = [$testUser->id, $admin->id];
        }

        foreach ($products as $product) {
            $runningStock = fake()->numberBetween(10, 120);
            $movementCount = fake()->numberBetween(5, 14);

            for ($i = 0; $i < $movementCount; $i++) {
                $mustEntree = $runningStock <= 3;
                $type = $mustEntree || fake()->boolean(55) ? 'entrée' : 'sortie';

                if ($type === 'entrée') {
                    $quantite = fake()->numberBetween(1, 35);
                    $runningStock += $quantite;
                } else {
                    $maxSortie = max(1, min($runningStock, 20));
                    $quantite = fake()->numberBetween(1, $maxSortie);
                    $runningStock -= $quantite;
                }

                StockMouvement::query()->create([
                    'product_id' => $product->id,
                    'performed_by' => fake()->boolean(90) ? fake()->randomElement($actors) : null,
                    'type' => $type,
                    'quantite' => $quantite,
                    'balance_after' => $runningStock,
                    'note' => fake()->optional(0.7)->sentence(8),
                    'created_at' => Carbon::now()->subDays(fake()->numberBetween(0, 120))->subMinutes(fake()->numberBetween(0, 1440)),
                    'updated_at' => now(),
                ]);
            }

            $product->update([
                'stock_actuel' => $runningStock,
                'stock_bas' => fake()->numberBetween(5, 35),
            ]);
        }
    }
}
