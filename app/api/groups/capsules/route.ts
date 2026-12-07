import { NextResponse } from 'next/server';
import clientPromise from '@/app/lib/mongodb';
import { auth } from '@clerk/nextjs/server';

export async function POST(req: Request) {
  try {
    const { userId: authUserId } = await auth();
    const { groupId, description, caption, files, audioFile, endTime, userId, location } = await req.json();
    const resolvedUserId = userId || authUserId;

    if (!resolvedUserId) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    if (!groupId) {
      return NextResponse.json({ success: false, error: 'Group ID is required' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('timeCapsuleDB');
    const capsules = db.collection('timeCapsules');

    const result = await capsules.insertOne({
      groupId,
      description,
      caption,
      files: files || [],
      audioFile: audioFile || null,
      endTime,
      userId: resolvedUserId,
      location,
      createdAt: new Date().toISOString()
    });

    return NextResponse.json({ 
      success: true, 
      capsule: result 
    });

  } catch (error) {
    console.error('Error creating capsule:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create capsule' },
      { status: 500 }
    );
  }
}

// Add GET endpoint to fetch capsules
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const groupId = searchParams.get('groupId');

    if (!groupId) {
      return NextResponse.json({ success: false, error: 'Group ID is required' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('timeCapsuleDB');
    const capsules = db.collection('timeCapsules');

    const results = await capsules.find({ groupId }).toArray();

    return NextResponse.json({ 
      success: true, 
      capsules: results 
    });

  } catch (error) {
    console.error('Error fetching capsules:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch capsules' },
      { status: 500 }
    );
  }
} 