import { NextResponse } from 'next/server';
import axios from 'axios';

const POSTS_BY_TAG_URL = `${process.env.STRAPI_API_URL}api/posts?filters[tag][$eq]=tutorial`

export async function GET() {
  try {
    const res = await axios.get(POSTS_BY_TAG_URL, {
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
