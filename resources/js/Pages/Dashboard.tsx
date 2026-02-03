import { ReactElement } from 'react';
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

import { Card, CardHeader, CardTitle, CardContent } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/Components/ui/table";
import { Button } from "@/components/ui/button";
import { ArrowDownIcon, ArrowUpIcon, BriefcaseIcon } from 'lucide-react';
import MainLayout from '@/Layouts/MainLayout';

const stats = [
    { title: 'Sales', value: '$15,320', change: '+5.2%', positive: true },
    { title: 'Orders', value: '1,203', change: '-1.1%', positive: false },
    { title: 'Customers', value: '942', change: '+3.6%', positive: true },
    { title: 'Revenue', value: '$52,840', change: '+7.4%', positive: true },
];

const recentOrders = [
    { id: '#1024', customer: 'Alice Johnson', date: '2024-04-17', total: '$150.00', status: 'Completed' },
    { id: '#1023', customer: 'Bob Smith', date: '2024-04-16', total: '$75.50', status: 'Pending' },
    { id: '#1022', customer: 'Charlie Lee', date: '2024-04-15', total: '$210.40', status: 'Cancelled' },
];

const statusColor: Record<string, { variant: "secondary" | "default" | "outline" | "destructive" | null, className?: string }> = {
    Completed: { variant: "secondary", className: "bg-green-100 text-green-700" },
    Pending: { variant: "secondary", className: "bg-yellow-100 text-yellow-800" },
    Cancelled: { variant: "destructive", className: "bg-red-100 text-red-600" },
};

export default function Dashboard(): ReactElement {
    return (
        <MainLayout>
            <Head title="Dashboard" />

            <div className="bg-muted min-h-screen">
                <div className="mx-auto max-w-7xl">
                    {/* Overview Cards using shadcn */}
                    <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
                        {stats.map((stat) => (
                            <Card key={stat.title} className="flex flex-col justify-between">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm text-muted-foreground">{stat.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="flex flex-col gap-2">
                                    <span className="text-2xl font-semibold">{stat.value}</span>
                                    <span className={`text-sm flex items-center gap-1 ${stat.positive ? 'text-green-600' : 'text-red-500'}`}>
                                        {stat.positive ? <ArrowUpIcon className="w-4 h-4" /> : <ArrowDownIcon className="w-4 h-4" />} {stat.change}
                                    </span>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Recent orders table using shadcn */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-4">
                            <CardTitle className="text-lg">Recent Orders</CardTitle>
                            <Button variant="link" className="text-sm p-0 h-auto text-blue-500 hover:text-blue-600">View all</Button>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="py-2 px-1">Order ID</TableHead>
                                            <TableHead className="py-2 px-1">Customer</TableHead>
                                            <TableHead className="py-2 px-1">Date</TableHead>
                                            <TableHead className="py-2 px-1">Total</TableHead>
                                            <TableHead className="py-2 px-1">Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {recentOrders.map(order => (
                                            <TableRow key={order.id}>
                                                <TableCell className="py-2 px-1 font-mono text-muted-foreground">{order.id}</TableCell>
                                                <TableCell className="py-2 px-1">{order.customer}</TableCell>
                                                <TableCell className="py-2 px-1">{order.date}</TableCell>
                                                <TableCell className="py-2 px-1">{order.total}</TableCell>
                                                <TableCell className="py-2 px-1">
                                                    <Badge className={`px-2 py-1 text-xs ${statusColor[order.status]?.className || ''}`} variant={statusColor[order.status]?.variant}>
                                                        {order.status}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </MainLayout>
    );
}
