import { useState } from 'react'
import BreadCrumb from '@/components/BreadCrumb/BreadCrumb'
import { ProfileCard } from '@/components/ProfileCard/ProfileCard'
import Tablist from '@/components/Tablist'
import { UserCheck } from 'lucide-react'
import EditProfile from '@/components/EditProfile/EditProfile'
import useFetch from '@/hooks/useFetch'
import Loading from '@/components/Loading'



interface Profile {
  id: number
  full_name: string
  email: string
  phone: string
  gender: string
}

const Profile =  () => {

  const [activeTab, setActiveTab] = useState('profile')
  const { data: profile, loading } =  useFetch<Profile>("/dashboard/admin/profile")
  if (loading) return <Loading />

  return (
    <div className='flex flex-col gap-5'>
      {/* Breadcrumb */}
      <BreadCrumb path='Profile' icon={UserCheck} />

      {/* TabList */}


      <div className='grid md:grid-cols-2 justify-center items-start md:mx-8 gap-6 '>


        <Tablist
          tabs={[
            { name: 'Edit Profile', value: 'profile', content: <EditProfile /> },
            { name: 'Change Password', value: 'change' },
          ]}
          value={activeTab}
          onValueChange={setActiveTab}
        />
        <ProfileCard
          name={profile?.full_name ?? ''}
          email={profile?.email ?? ''}
          phone={profile?.phone ?? ''}
          gender={profile?.gender?? ''}
          initials="SA"
        />
      </div>
    </div>
  )
}

export default Profile