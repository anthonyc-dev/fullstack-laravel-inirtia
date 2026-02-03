import React, { useState } from 'react'
import MainLayout from '@/Layouts/MainLayout'
import { Head } from '@inertiajs/react'
import { Card } from '@/Components/ui/card'
import DashboardCard from '@/shared/DashboardCard'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/Components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Edit, MoreVertical, Trash, View } from 'lucide-react'
import { Checkbox } from '@/Components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/Components/ui/table'

// sahdcn pagination
import { Pagination, PaginationContent, PaginationItem, PaginationPrevious, PaginationNext, PaginationLink, PaginationEllipsis } from '@/Components/ui/pagination'

const tableData = [
    {
        id: 1,
        name: 'Galaxy Watch 7',
        img: 'https://www.kimstore.com/cdn/shop/files/samsung-galaxy-watch-7-40mm-l300-green.png?v=1758606961',
        description: 'Comprehensive health tracking',
        price: 19.99,
        stock: 32,
        sold: 1440,
        volume: 400,
        volumeUnit: 'ml',
        type: 'Computer',
        rating: 4.7,
        reviewCount: 41,
    },
    {
        id: 2,
        name: 'Apple Watch Series 9',
        img: 'https://cdn.shopify.com/s/files/1/2303/2711/files/2_e822dae0-14df-4cb8-b145-ea4dc0966b34.jpg?v=1617059123',
        description: 'Powerful performance and wellness monitoring in a sleek design',
        price: 29.99,
        stock: 12,
        sold: 910,
        volume: 410,
        volumeUnit: 'ml',
        type: 'Watch',
        rating: 4.8,
        reviewCount: 57,
    },
    {
        id: 3,
        name: 'Fitbit Versa 4',
        img: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=400&q=80',
        description: 'All-day activity tracking and sleep monitoring',
        price: 15.50,
        stock: 55,
        sold: 2000,
        volume: 390,
        volumeUnit: 'ml',
        type: 'Wearable',
        rating: 4.5,
        reviewCount: 23,
    },
    {
        id: 4,
        name: 'Garmin Venu 2 Plus',
        img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
        description: 'Advanced GPS smartwatch with AMOLED display',
        price: 23.49,
        stock: 18,
        sold: 1150,
        volume: 450,
        volumeUnit: 'ml',
        type: 'Sports',
        rating: 4.9,
        reviewCount: 77,
    },
    {
        id: 5,
        name: 'Xiaomi Mi Smart Band 6',
        img: 'https://www.kimstore.com/cdn/shop/products/xiaomi-mi-smart-band-6-black.png?v=1675672024',
        description: 'Affordable fitness tracker with full-screen AMOLED display',
        price: 13.99,
        stock: 65,
        sold: 2600,
        volume: 350,
        volumeUnit: 'ml',
        type: 'Fitness Tracker',
        rating: 4.6,
        reviewCount: 34,
    },
    {
        id: 6,
        name: 'Amazfit GTR 4',
        img: 'https://static-01.daraz.com.bd/p/ee638c2fa206e1c256a0aea1b9c3e547.jpg',
        description: 'Classic design with advanced fitness and health features',
        price: 21.00,
        stock: 20,
        sold: 875,
        volume: 420,
        volumeUnit: 'ml',
        type: 'Watch',
        rating: 4.4,
        reviewCount: 46,
    },
    {
        id: 7,
        name: 'Huawei Watch Fit 2',
        img: 'https://images.philips.com/is/image/PhilipsConsumer/TAA7306BK_00-IMS-en_PH?$jpglarge$&wid=1250',
        description: 'Rectangular display with animated fitness courses',
        price: 18.00,
        stock: 30,
        sold: 1210,
        volume: 380,
        volumeUnit: 'ml',
        type: 'Wearable',
        rating: 4.3,
        reviewCount: 29,
    },
    {
        id: 8,
        name: 'Samsung Galaxy Fit 3',
        img: 'https://images.samsung.com/is/image/samsung/p6pim/ph/sm-r390nlbgtph/gallery/ph-galaxy-fit3-r390-sm-r390nlbgtph-thumb-539773481?$344_344_PNG$',
        description: 'Lightweight fitness band with long battery life',
        price: 11.99,
        stock: 43,
        sold: 900,
        volume: 300,
        volumeUnit: 'ml',
        type: 'Fitness Band',
        rating: 4.2,
        reviewCount: 21,
    },
    {
        id: 9,
        name: 'Withings ScanWatch',
        img: 'https://www.withings.com/us/en/assets/img/products/scanwatch/scanwatch-banner.png',
        description: 'Hybrid smartwatch with medical-grade ECG',
        price: 32.00,
        stock: 10,
        sold: 610,
        volume: 370,
        volumeUnit: 'ml',
        type: 'Hybrid',
        rating: 4.7,
        reviewCount: 33,
    },
    {
        id: 10,
        name: 'Google Pixel Watch',
        img: 'https://store.google.com/product/images/google_pixel_watch.png',
        description: 'Elegant smartwatch with Google Assistant and Fitbit integration',
        price: 27.99,
        stock: 17,
        sold: 1090,
        volume: 390,
        volumeUnit: 'ml',
        type: 'Smartwatch',
        rating: 4.6,
        reviewCount: 38,
    },
]

const PAGE_SIZE = 5

const DashboardV2 = () => {
    // State for current page
    const [page, setPage] = useState(1);

    // Calculate table data slice for pagination
    const startIdx = (page - 1) * PAGE_SIZE;
    const endIdx = Math.min(startIdx + PAGE_SIZE, tableData.length);
    const pagedData = tableData.slice(startIdx, endIdx);
    const total = tableData.length
    const lastPage = Math.ceil(tableData.length / PAGE_SIZE);

    // Helper for determining ellipsis
    const getPageNumbers = () => {
        if (lastPage <= 5) {
            return Array.from({ length: lastPage }, (_, i) => i + 1)
        }
        if (page <= 3) {
            return [1, 2, 3, 4, -1, lastPage]
        }
        if (page >= lastPage - 2) {
            return [1, -1, lastPage - 3, lastPage - 2, lastPage - 1, lastPage]
        }
        return [1, -1, page - 1, page, page + 1, -1, lastPage]
    }

    return (
        <MainLayout>
            <div className='bg-muted min-h-screen'>
                <Head title="Dashboard V2" />
                <div className="mx-auto max-w-7xl">
                    <DashboardCard />

                    <Card className='mt-6'>
                        <div className="overflow-x-auto m-1">
                            <Table className="min-w-full text-left table-auto">
                                <TableHeader>
                                    <TableRow className="bg-gray-100 rounded-md">
                                        <TableHead className="px-4 py-2 font-semibold text-sm text-gray-700 rounded-tl-md rounded-bl-md"></TableHead>
                                        <TableHead className="px-4 py-2 font-semibold text-sm text-gray-700">ITEM NAME</TableHead>
                                        <TableHead className="px-4 py-2 font-semibold text-sm text-gray-700">PRICE</TableHead>
                                        <TableHead className="px-4 py-2 font-semibold text-sm text-gray-700">STOCK</TableHead>
                                        <TableHead className="px-4 py-2 font-semibold text-sm text-gray-700">VOLUME</TableHead>
                                        <TableHead className="px-4 py-2 font-semibold text-sm text-gray-700">TYPE</TableHead>
                                        <TableHead className="px-4 py-2 font-semibold text-sm text-gray-700">RATING</TableHead>
                                        <TableHead className="px-4 py-2 font-semibold text-sm text-gray-700 rounded-tr-md rounded-br-md"></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {pagedData.map((item, index) =>
                                        <TableRow className="" key={index}>
                                            <TableCell className='px-4 py-2'>
                                                <Checkbox
                                                    id={`terms-checkbox-${item.id}`}
                                                    name={`terms-checkbox-${item.id}`}
                                                    className="data-[state=checked]:bg-green-900 data-[state=checked]:border-green-900"
                                                />
                                            </TableCell>
                                            <TableCell className="px-4 py-2">
                                                <div className='flex items-center gap-2'>
                                                    <img src={item.img} className='w-12 h-12' />
                                                    <div className='flex flex-col'>
                                                        <p className='font-semibold'>
                                                            {item.name}
                                                        </p>
                                                        <span className='text-sm text-gray-500'>{item.description}</span>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="px-4 py-2"><span className='text-gray-500'>$</span>{item.price}</TableCell>
                                            <TableCell className="px-4 py-2">
                                                <div className='flex flex-col'>
                                                    <p className='font-semibold'>
                                                        {item.stock} item <span className='text-gray-500'>left</span>
                                                    </p>
                                                    <span className='text-sm text-gray-500'>{item.sold} Sold</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="px-4 py-2 font-semibold">{item.volume} <span className='text-gray-500'>{item.volumeUnit}</span></TableCell>
                                            <TableCell className="px-4 py-2 font-semibold">{item.type}</TableCell>
                                            <TableCell className="px-4 py-2 font-semibold">⭐ {item.rating} <span className='text-gray-500'>{item.reviewCount} reviews</span></TableCell>
                                            <TableCell className='px-4 py-2'>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                                            <MoreVertical className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem>
                                                            <View className="h-4 w-4 mr-2" />
                                                            View
                                                        </DropdownMenuItem>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem >
                                                            <Edit className="h-4 w-4 mr-2" />
                                                            Edit
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem>
                                                            <Trash className="h-4 w-4 mr-2" />
                                                            Remove
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </Card>

                    {/* Pagination and info */}
                    <div className="flex justify-between items-center gap-2 px-4 py-3 border-t w-full">
                        <div className="text-sm text-gray-600">
                            Showing <span className='text-black'>{endIdx}</span> from {total}
                        </div>
                        <div className="flex items-center">
                            <Pagination>
                                <PaginationContent>
                                    <PaginationItem>
                                        <PaginationPrevious
                                            onClick={() => setPage(Math.max(1, page - 1))}
                                            aria-disabled={page === 1}
                                            className={page === 1 ? "pointer-events-none opacity-50" : ""}
                                        />
                                    </PaginationItem>
                                    {getPageNumbers().map((num, idx) =>
                                        num === -1 ? (
                                            <PaginationItem key={`ellipsis-${idx}`}>
                                                <PaginationEllipsis />
                                            </PaginationItem>
                                        ) : (
                                            <PaginationItem key={num} >
                                                <PaginationLink
                                                    isActive={num === page}
                                                    onClick={() => setPage(num)}
                                                    className={num === page ? 'bg-green-900 text-white' : ''}
                                                >
                                                    {num}
                                                </PaginationLink>
                                            </PaginationItem>
                                        )
                                    )}
                                    <PaginationItem>
                                        <PaginationNext
                                            onClick={() => setPage(Math.min(lastPage, page + 1))}
                                            aria-disabled={page === lastPage}
                                            className={page === lastPage ? "pointer-events-none opacity-50" : ""}
                                        />
                                    </PaginationItem>
                                </PaginationContent>
                            </Pagination>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    )
}

export default DashboardV2