'use client'
import Image from 'next/image'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function UsersAdsList() {
  const [adsList, setAdsList] = useState([])

  return (
    <>
      {adsList?.length == 0 && (
        <div className="p-5 border-dashed border-2 rounded-2xl text-center flex flex-col items-center justify-center gap-3">
          <Image
            src={'/signboard.png'}
            alt="empty"
            width={200}
            height={200}
            className="w-20"
          />
          <h2>You don’t have any ads created</h2>
          <Button>Create New Ads</Button>
        </div>
      )}
    </>
  )
}
