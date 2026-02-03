import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head, Link, router, usePage } from '@inertiajs/react'
import { Card, CardHeader, CardTitle, CardContent } from "@/Components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from '@/components/ui/button'
import { useEffect, useRef, useState } from 'react'
import { ShoppingCartIcon } from 'lucide-react'

declare function route(name: string, ...args: (number | string)[]): string

/** Product shape from the backend (ProductController::index) */
interface Product {
    id: number
    name: string
    price: string
    description: string | null
}

interface ProductListPageProps {
    products: Product[]
    filters: { search?: string }
    [key: string]: unknown
}

/** Placeholder image when the product has no image in DB */
const placeholderImage = (id: number) =>
    `https://picsum.photos/seed/product-${id}/400/300`

const SEARCH_DEBOUNCE_MS = 300

const ProductList = () => {
    const { products, filters } = usePage<ProductListPageProps>().props
    const [search, setSearch] = useState(filters.search ?? '')

    const isFirstMount = useRef(true)

    // Debounced server-side search: update URL after user stops typing (skip initial mount)
    useEffect(() => {
        if (isFirstMount.current) {
            isFirstMount.current = false
            return
        }
        const timer = setTimeout(() => {
            router.get(route('products.index'), { search: search || undefined }, {
                preserveState: true,
                replace: true,
            })
        }, SEARCH_DEBOUNCE_MS)
        return () => clearTimeout(timer)
    }, [search, router])

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-3xl font-bold leading-tight text-gray-900 flex items-center gap-2">
                    <ShoppingCartIcon className="w-6 h-6" /> Product List
                </h2>
            }
        >
            <Head title="Products" />

            <div className="py-12 bg-muted min-h-screen">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-8 flex items-center justify-between">
                        <Input
                            className="max-w-xs"
                            placeholder="Search products..."
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <Button variant="default" asChild>
                            <Link href={route('products.create')}>Add Product</Link>
                        </Button>
                    </div>

                    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                        {products.map((product) => (
                            <Card key={product.id} className="hover:shadow-lg transition-shadow">
                                <CardHeader className="p-0">
                                    <img
                                        src={placeholderImage(product.id)}
                                        alt={product.name}
                                        className="w-full h-48 object-cover rounded-t-lg"
                                    />
                                </CardHeader>
                                <CardContent className="p-4">
                                    <CardTitle className="text-lg font-semibold">{product.name}</CardTitle>
                                    <div className="text-muted-foreground mb-2">
                                        {product.description ?? '—'}
                                    </div>
                                    <div className="flex items-center justify-between mt-4">
                                        <span className="text-primary font-bold">
                                            ${Number(product.price).toFixed(2)}
                                        </span>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline" asChild>
                                                <Link href={route('products.show', product.id)}>View</Link>
                                            </Button>
                                            <Button size="sm" variant="default" asChild>
                                                <Link href={route('products.edit', product.id)}>Edit</Link>
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {products.length === 0 && (
                        <p className="text-center text-muted-foreground py-8">
                            No products found. Add one to get started.
                        </p>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    )
}

export default ProductList
