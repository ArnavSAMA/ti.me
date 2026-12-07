import clientPromise from '@/app/lib/mongodb';
import { ObjectId } from 'mongodb';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { groupID, userId } = await request.json();

    if (!groupID || !userId) {
      return NextResponse.json({ error: 'groupID and userId are required' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('timeCapsuleDB');

    const query = ObjectId.isValid(groupID)
      ? { $or: [{ groupID }, { _id: new ObjectId(groupID) }] }
      : { groupID };

    const group = await db.collection('groups').findOne(query);

    if (!group) {
      return NextResponse.json({ error: 'Group not found' }, { status: 404 });
    }

    const result = await db.collection('groups').updateOne(
      { _id: group._id },
      { $addToSet: { members: userId } }
    );

    if (result.modifiedCount === 0) {
      return NextResponse.json({ error: 'User already added' }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Failed to share group' }, { status: 500 });
  }
}