import { Card } from '@/Components/ui/card'
import { ArrowDownIcon, ArrowUpIcon } from 'lucide-react'

const stats = [
    { label: "Total Success", value: "1,240", change: "+5.2%", positive: true },
    { label: "Total Canceled", value: "1,240", change: "-5.2%", positive: false },
    { label: "Total Customers", value: "1,240", change: "+5.2%", positive: true },
    { label: "Total Orders", value: "1,240", change: "+5.2%", positive: true },
]

const DashboardCard = () => {
    return (
        <div>
            <Card className="rounded-md w-full py-4">
                <div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {stats.map((stat, idx) => (
                            <div key={idx} className={`flex flex-col px-5 ${idx < stats.length - 1 ? "border-r" : ""}`}>
                                <span className="text-sm text-gray-500 font-semibold">{stat.label}</span>
                                <div className='flex items-center gap-2'>
                                    <span className="text-2xl font-semibold ">{stat.value}</span>
                                    <span
                                        className={`text-sm flex items-center gap-1 ${stat.positive ? 'text-green-600' : 'text-red-500'} mt-1 bg-gray-100 rounded-full px-2 py-0.5`}
                                    >
                                        {stat.positive ? <ArrowUpIcon className="w-4 h-4" /> : <ArrowDownIcon className="w-4 h-4" />} {stat.change}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>
        </div>
    )
}

export default DashboardCard