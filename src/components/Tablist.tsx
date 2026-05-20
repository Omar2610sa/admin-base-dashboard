import React from 'react'
import type { LucideIcon } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export type TabConfig = {
    name: string
    value: string
    icon?: LucideIcon
    iconBg?: string
    iconColor?: string
    content?: React.ReactNode
}

type TablistProps = {
    tabs: TabConfig[]
    value: string
    onValueChange: (value: string) => void
    maxWidth?: string
}

const Tablist = ({
    tabs,
    value,
    onValueChange,
    maxWidth = "max-w-md"
}: TablistProps) => {
    return (
        <div className={`w-full ${maxWidth}`}>
            <Tabs  value={value} onValueChange={onValueChange} className='gap-6'>
                <TabsList className='w-full p-5'>
                    {tabs.map(({ icon: Icon, name, value: tabValue }) => (
                        <TabsTrigger
                            key={tabValue}
                            value={tabValue}
                            className='flex items-center gap-3 p-3.5 data-[state=active]:bg-sidebar-accent data-[state=active]:dark:bg-sidebar-accent data-[state=active]:text-white sm:px-3 text-sidebar-accent'
                        >
                            {Icon && <Icon size={18} />}
                            {name}
                        </TabsTrigger>
                    ))}
                </TabsList>

                {tabs.map(({ value: tabValue, content }) => (
                    <TabsContent key={tabValue} value={tabValue}>
                        {content}
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    )
}

export default Tablist