import React from 'react'
import Link from 'next/link'
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function BlogPage() {
  const session = await auth()
  
  if (!session) {
    redirect("/signin")
  }

  let posts = []
  try {
    const data = await fetch('https://jsonplaceholder.typicode.com/posts', {
      cache: "no-store"
    })
    
    if (!data.ok) {
      throw new Error("Failed to fetch posts")
    }
    
    posts = await data.json()
  } catch (error) {
    console.error("Error fetching posts:", error)
    return (
      <div className='container px-4 py-6'>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">Error loading posts</p>
          <p>Failed to fetch blog posts. Please try again later.</p>
        </div>
      </div>
    )
  }

  return (
    <div className='container px-4 py-6'>
      <h1 className='text-center text-3xl mb-6'> Blog Posts</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
        {
          posts.map(post => (
            <Link href={`/blog/${post.id}`} className='border rounded-2xl p-5 hover:shadow-lg transition-shadow' key={post.id}>
              <h3 className='font-semibold text-lg mb-2'>{post.title}</h3>
              <p className='text-gray-600'>{post.body}</p>
            </Link>
          ))
        }
      </div>
    </div>
  )
}

