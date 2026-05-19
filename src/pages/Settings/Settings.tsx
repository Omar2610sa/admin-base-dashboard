import BreadCrumb from '@/components/BreadCrumb/BreadCrumb'
import { SettingsIcon } from 'lucide-react'
import React from 'react'
import * as Yup from 'yup';

type SettingsResponse = {
    id: number
    key: string
    value: string | {
        lat: string
        lng: string
    }
}


type CouponEditFormValues = {
    id: number
    key: string
    value: string | {
        lat: string
        lng: string
    }
}

const validationSchema = Yup.object({
    key: Yup.string(),
    value: Yup.string(),
    
})

const Settings = () => {
    return (
        <div className='flex flex-col gap-5'>
            <BreadCrumb path='Settings' icon={SettingsIcon} />
        </div>
    )
}

export default Settings