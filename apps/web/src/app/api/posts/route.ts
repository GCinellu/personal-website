import { NextResponse } from 'next/server';
import axios from 'axios';

const POSTS_URL = `${process.env.STRAPI_API_URL}/api/posts`

export async function GET() {
  try {
    console.log(`[INFO] POSTS_URL`, POSTS_URL);
    const res = await axios.get(POSTS_URL, {
      headers: {
        Authorization: `Bearer ${process.env.STRAPI_READ_TOKEN}`,
      },
    });
    
    console.log(`[INFO] res.data`, res.data);
    
    return NextResponse.json(res.data);
  } catch (error: any) {
    console.error(error.response?.data || error.message);
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}
