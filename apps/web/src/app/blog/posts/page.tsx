import React from 'react';
import ReactMarkdown from 'react-markdown';
import axios from 'axios';
import {PostCard} from "@/components/PostCard";
import {Post} from "@/types";

async function getPosts() {
  try {
    const res = await axios.get(`http://localhost:3000/api/posts`);
    return res.data.data;
  } catch (err: any) {
    console.error(err.response?.data || err.message);
    return [];
  }
}

export default async function HomePage() {
  const posts: Post[] = await getPosts();
  
  return (
    <main className="container mx-auto py-4">
      <h1 className="text-4xl font-bold mb-6">All Posts</h1>
      
      {posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post}/>
          ))}
        </div>
      )}
    </main>
  );
}
