import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head, Link, useForm } from '@inertiajs/react'
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import InputError from '@/Components/InputError'
import InputLabel from '@/Components/InputLabel'
import { PlusIcon } from 'lucide-react'

declare function route(name: string): string

interface ProductFormData {
    name: string
    price: string
    description: string
}

const CreateProduct = () => {
    const { data, setData, post, processing, errors } = useForm<ProductFormData>({
        name: '',
        price: '',
        description: '',
    })

    const submit = (e: React.FormEvent) => {
        e.preventDefault()
        post(route('products.store'))
    }

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-3xl font-bold leading-tight text-gray-900 flex items-center gap-2">
                    <PlusIcon className="w-6 h-6" /> Create Product
                </h2>
            }
        >
            <Head title="Create Product" />

            <div className="py-12 bg-muted min-h-screen">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>New product</CardTitle>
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
                                        {processing ? 'Creating…' : 'Create product'}
                                    </Button>
                                    <Button type="button" variant="outline" asChild>
                                        <Link href={route('products.index')}>Cancel</Link>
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

export default CreateProduct
