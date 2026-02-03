import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head, Link, usePage } from '@inertiajs/react'
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/card'
import { Button } from '@/components/ui/button'
import { EyeIcon } from 'lucide-react'

declare function route(name: string, id?: number): string

interface Product {
    id: number
    name: string
    price: string
    description: string | null
}

interface ShowProductPageProps {
    product: Product
    [key: string]: unknown
}

const placeholderImage = (id: number) =>
    `https://picsum.photos/seed/product-${id}/400/300`

const ShowProduct = () => {
    const { product } = usePage<ShowProductPageProps>().props

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-3xl font-bold leading-tight text-gray-900 flex items-center gap-2">
                    <EyeIcon className="w-6 h-6" /> View Product
                </h2>
            }
        >
            <Head title={product.name} />

            <div className="py-12 bg-muted min-h-screen">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                    <Card className="overflow-hidden">
                        <CardHeader className="p-0">
                            <img
                                src={placeholderImage(product.id)}
                                alt={product.name}
                                className="w-full h-56 object-cover border"
                            />

                        </CardHeader>
                        <CardContent className="p-6 space-y-4">
                            <CardTitle className="text-2xl">{product.name}</CardTitle>
                            <p className="text-muted-foreground">
                                {product.description ?? 'No description.'}
                            </p>
                            <p className="text-primary font-bold text-xl">
                                ${Number(product.price).toFixed(2)}
                            </p>
                            <div className="flex gap-3 pt-2">
                                <Button asChild>
                                    <Link href={route('products.edit', product.id)}>Edit</Link>
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href={route('products.index')}>Back to list</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    )
}

export default ShowProduct
