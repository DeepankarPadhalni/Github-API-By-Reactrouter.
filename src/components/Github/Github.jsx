import React, { useEffect, useState } from 'react'
import {  } from 'react-router-dom'

function Github() {
    // const data = useLoaderData()
    const [data, setData] = useState([])
    useEffect(() => {
     fetch('https://api.github.com/users/deepankarpadhalni')
     .then(response => response.json())
     .then(data => {
        console.log(data);
        setData(data)
     })
    }, [])
  return (
    <div className='text-center m-4 bg-amber-600 text-white p-4 text-3xl'>Github following: {data.following}
    <img src={data.avatar_url} alt="Git picture" width={50} />
    <div>
      <h1> GITHUB name: {data.name}</h1>
      <h1> GITHUB repos: {data.repos_url}</h1>
      <h1> GITHUB public_repos: {data.public_repos}</h1>
      </div>
    </div>
  )
}

export default Github

// export const githubInfoLoader = async () => {
//     const response = await fetch('https://api.github.com/users/hiteshchoudhary')
//     return response.json()
// }