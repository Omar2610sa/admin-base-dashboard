import CardBanner from "@/components/card-04"
import Tablist from "@/components/Tablist"
import AnalysisCard from "@/components/ui/AnalysisCard"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbPage,
    BreadcrumbList,

} from "@/components/ui/breadcrumb"
import { useState } from "react"
import { GiftIcon, Home, Layout, User } from "lucide-react"
import { useTranslation } from "react-i18next"

// className='grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4'

const HomePage = () => {
    const [activeTab, setActiveTab] = useState<'all' | 'users' | 'layouts'>('all')

    const {t} = useTranslation()

// Tabs
const tabs = [
    {
        name: 'All',
        value: 'all',
        icon: Layout,
        iconBg: "bg-red-500/30",
        iconColor: "text-red-500",

    },

    {
        name: 'Layouts',
        value: 'layouts',
        icon: GiftIcon,

    },
    {
        name: 'Users',
        value: 'users',
        icon: User,

    },
]
    return (

        <div className="flex flex-col gap-5">

            {/* Breadcrump */}
            <Breadcrumb >
                <BreadcrumbList>
                    <BreadcrumbItem className="flex justify-between gap-2 items-center">
                        <Home className="text-foreground w-5 h-5" />
                        <BreadcrumbPage className="text-lg font-normal" >{t('breadcrumb.home')}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            {/* Welcome Back card */}
            <CardBanner title={t('home.welcome')} description={t('home.description')} totalRevenue={t('home.totalRevenue')} />

            {/* Tablist */}
            <Tablist value={activeTab} tabs={tabs} onValueChange={(v) => setActiveTab(v as 'all' | 'users' | 'layouts')} />


            {/* Cards */}

            <AnalysisCard activeTab={activeTab} />


        </div>
    )
}

export default HomePage