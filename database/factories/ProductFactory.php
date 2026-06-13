<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    protected $model = Product::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'code' => strtoupper(fake()->unique()->bothify('PRD-#####')),
            'name' => Str::title(fake()->words(3, true)),
            'description' => fake()->optional()->sentence(10),
            'prix_unitaire' => fake()->randomFloat(2, 5, 2500),
            'stock_actuel' => fake()->numberBetween(0, 250),
            'stock_bas' => fake()->numberBetween(5, 40),
            'is_active' => fake()->boolean(90),
        ];
    }
}