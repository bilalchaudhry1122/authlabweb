import React from 'react'
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function BlogPostPage({ params }) {
    const session = await auth()
    
    if (!session) {
        redirect("/signin")
    }

    const { id } = await params;
    
    let post = null
    try {
      const data = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
          cache: "no-store"
      })
      
      if (!data.ok) {
        throw new Error("Failed to fetch post")
      }
      
      post = await data.json()
    } catch (error) {
      console.error("Error fetching post:", error)
      return (
        <div className='flex flex-col items-center justify-center min-h-screen py-6 px-4'>
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            <p className="font-bold">Error loading post</p>
            <p>Failed to fetch the post. Please try again later.</p>
          </div>
        </div>
      )
    }

    return (
        <div className='flex flex-col items-center justify-center min-h-screen py-6 px-4'>
            <div className="max-w-3xl w-full">
              <h2 className='text-3xl mb-4 font-bold'>{post.title}</h2>
              <p className='text-lg text-gray-700'>{post.body}</p>
            </div>
        </div>
    )
}

