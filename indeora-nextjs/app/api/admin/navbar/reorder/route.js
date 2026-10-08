import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import db from '../../../../../backend/config/database.js';

export async function PUT(request) {
  try {
    const { items } = await request.json();

    if (!Array.isArray(items)) {
      return NextResponse.json({ success: false, message: 'Invalid payload format' }, { status: 400 });
    }

    const connection = await db.getConnection();
    await connection.beginTransaction();

    try {
      for (const item of items) {
        if (item.id && item.order_index !== undefined) {
          await connection.query(
            'UPDATE navbar_links SET order_index = ? WHERE id = ?',
            [item.order_index, item.id]
          );
        }
      }
      await connection.commit();
      
      // Revalidate frontend cache to update public navbar immediately
      try {
        revalidatePath('/', 'layout');
      } catch (e) {
        console.error('Revalidation failed:', e);
      }

      return NextResponse.json({ success: true, message: 'Links reordered successfully' });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }

  } catch (error) {
    console.error('Navbar Reorder PUT Error:', error);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
