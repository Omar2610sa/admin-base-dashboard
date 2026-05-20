import { useState } from 'react'
import BreadCrumb from '@/components/BreadCrumb/BreadCrumb'
import { ProfileCard } from '@/components/ProfileCard/ProfileCard'
import Tablist from '@/components/Tablist'
import { UserCheck } from 'lucide-react'

const Profile = () => {
  const [activeTab, setActiveTab] = useState('profile')

  return (
    <div className='flex flex-col gap-5'>
      {/* Breadcrumb */}
      <BreadCrumb path='Profile' icon={UserCheck} />

      {/* TabList */}
      <Tablist
        tabs={[
          { name: 'Edit Profile', value: 'profile' },
          { name: 'Change Password', value: 'change' },
        ]}
        value={activeTab}
        onValueChange={setActiveTab}
      />
      <div className='grid grid-cols-2'>
        <ProfileCard
          name="Super Admin"
          email="admin@info.com"
          phone="1234567890"
          initials="SA"
        />
        {
          activeTab === "change" && (
            <h1>
            change
            </h1>
          )
        }
      </div>
    </div>
  )
}

export default Profile