'use server';

import db from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function bookTestRide(prevState: unknown, formData: FormData) {
  try {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const date = formData.get('date') as string;

    // Basic validation
    if (!name || !email || !phone || !date) {
      return { success: false, error: 'All fields are required.' };
    }

    // Insert into SQLite
    const stmt = db.prepare('INSERT INTO bookings (name, email, phone, date) VALUES (?, ?, ?, ?)');
    stmt.run(name, email, phone, date);

    revalidatePath('/');
    
    return { success: true, message: 'Your test ride has been booked! We will contact you shortly.' };
  } catch (error) {
    console.error('Booking Error:', error);
    return { success: false, error: 'Failed to book test ride. Please try again.' };
  }
}
