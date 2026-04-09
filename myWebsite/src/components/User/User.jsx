import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const {UserId} = useParams()
  return (
   <div className=" text-center text-3xl font-bold">
    User: {UserId}
    </div>
  )
}

export default User