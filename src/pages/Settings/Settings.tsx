import BreadCrumb from '@/components/BreadCrumb/BreadCrumb'
import { SettingsIcon } from 'lucide-react'



const Settings = () => {
    return (
        <div className='flex flex-col gap-5'>
            <BreadCrumb path='Settings' icon={SettingsIcon} />
        </div>
    )
}

export default Settings