import MyProfile from '@/components/dashboard/profile/Profile'
import { getMe } from '@/services/auth/user.service'
import React from 'react'

export default async function ProfilePage() {
    const user=await getMe()
  return (
    <MyProfile user={user} />
  )
}
