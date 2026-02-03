<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    // Mass assignable fields
    protected $fillable = [
        'name',
        'price',
        'description',
        'active',
    ];

    // Optional: Casts for clean data
    protected $casts = [
        'price' => 'decimal:2',
        'active' => 'boolean',
    ];

    // Optional: relationships
    // Example: a product may belong to a category
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
