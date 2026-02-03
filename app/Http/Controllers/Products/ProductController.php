<?php

namespace App\Http\Controllers\Products;

use App\Http\Controllers\Controller;
use App\Http\Requests\Products\StoreProductRequest;
use App\Http\Requests\Products\UpdateProductRequest;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{

    /**
     * List products and pass them to the Inertia page.
     * Optional ?search= query filters by name/description.
     */
    public function index(Request $request): Response
    {
        $query = Product::query()->where('active', true);

        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $products = $query->orderBy('name')->get();

        return Inertia::render('product/Products', [
            'products' => $products,
            'filters' => $request->only(['search']),
        ]);
    }


    public function create(): Response
    {
        return Inertia::render('product/CreateProduct');
    }

    public function show(Product $product): Response
    {
        return Inertia::render('product/ShowProduct', [
            'product' => $product,
        ]);
    }

    public function edit(Product $product): Response
    {
        return Inertia::render('product/EditProduct', [
            'product' => $product,
        ]);
    }

    // -----------------
    // ACTIONS (no render)
    // -----------------

    public function store(StoreProductRequest $request)
    {
        Product::create($request->validated());

        return redirect()->route('products.index')
            ->with('success', 'Product created');
    }

    public function update(UpdateProductRequest $request, Product $product)
    {
        $product->update($request->validated());

        return redirect()->route('products.index')
            ->with('success', 'Product updated');
    }

    public function destroy(Product $product)
    {
        $product->delete();

        return back()->with('success', 'Product deleted');
    }
}
