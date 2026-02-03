import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head, Link, useForm, usePage } from '@inertiajs/react'
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import InputError from '@/Components/InputError'
import InputLabel from '@/Components/InputLabel'
import { PencilIcon } from 'lucide-react'

declare function route(name: string, id?: number): string

interface Product {
    id: number
    name: string
    price: string
    description: string | null
}

interface ProductFormData {
    name: string
    price: string
    description: string
}

interface EditProductPageProps {
    product: Product
    [key: string]: unknown
}

const EditProduct = () => {
    const { product } = usePage<EditProductPageProps>().props
    const { data, setData, put, processing, errors } = useForm<ProductFormData>({
        name: product.name,
        price: product.price,
        description: product.description ?? '',
    })

    const submit = (e: React.FormEvent) => {
        e.preventDefault()
        put(route('products.update', product.id))
    }

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-3xl font-bold leading-tight text-gray-900 flex items-center gap-2">
                    <PencilIcon className="w-6 h-6" /> Edit Product
                </h2>
            }
        >
            <Head title={`Edit: ${product.name}`} />

            <div className="py-12 bg-muted min-h-screen">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Update product</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
                                <div>
                                    <InputLabel htmlFor="name" value="Name" />
                                    <Input
                                        id="name"
                                        className="mt-1 block w-full"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                        autoFocus
                                    />
                                    <InputError className="mt-1" message={errors.name} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="price" value="Price" />
                                    <Input
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        className="mt-1 block w-full"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        required
                                    />
                                    <InputError className="mt-1" message={errors.price} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="description" value="Description (optional)" />
                                    <textarea
                                        id="description"
                                        rows={3}
                                        className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                    />
                                    <InputError className="mt-1" message={errors.description} />
                                </div>
                                <div className="flex gap-3 pt-2">
                                    <Button type="submit" disabled={processing}>
                                        {processing ? 'Saving…' : 'Save changes'}
                                    </Button>
                                    <Button type="button" variant="outline" asChild>
                                        <Link href={route('products.show', product.id)}>View</Link>
                                    </Button>
                                    <Button type="button" variant="ghost" asChild>
                                        <Link href={route('products.index')}>Back to list</Link>
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    )
}

export default EditProduct
