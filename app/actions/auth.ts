'use server';

import { createSession, destroySession, getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const VALID_CREDENTIALS = {
  'user@example.com': 'password123',
  'admin@example.com': 'admin123',
};

export async function login(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  
  const result = loginSchema.safeParse({ email, password });
 
  if (!result.success) {
    throw new Error('Invalid email or password format')
  }
  
  if (!VALID_CREDENTIALS[email as keyof typeof VALID_CREDENTIALS] || 
      VALID_CREDENTIALS[email as keyof typeof VALID_CREDENTIALS] !== password) {
    throw new Error('Invalid credentials')
  }
  
  const user = {
    id: email === 'admin@example.com' ? '2' : '1',
    email,
    name: email.split('@')[0],
    role: email === 'admin@example.com' ? 'admin' as const : 'user' as const,
  };
  
  await createSession(user);
  
  redirect('/dashboard');
}

export async function logout() {
  await destroySession();
  redirect('/login');
}

export async function getCurrentUser() {
  return await getSession();
}