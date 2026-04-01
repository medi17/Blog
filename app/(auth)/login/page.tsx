"use client"

import { login } from '@/app/actions/auth';
import { BookHeart } from 'lucide-react';
import { Nunito } from 'next/font/google';
import Link from 'next/link';

const logoFont = Nunito({
  subsets: ['latin'],
})


export default function LoginPage() {


    return (
        <div className="bg-gray-900 min-h-screen flex items-center justify-center">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <Link href="/" className="text-xl font-bold text-colorOne flex justify-center items-center">
                        <BookHeart size={16}/> <span className={logoFont.className}>Blogie</span>
                    </Link>
                    <h2 className="mt-6 text-3xl text-gray-400">
                        Sign in to your account
                    </h2>
                </div>
                
                <form className="mt-8 space-y-6" action={login}>
                    <div className="rounded-md shadow-sm space-y-4">
                        <div>
                            <label htmlFor="email" className="sr-only">
                                Email address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="w-full px-4 py-2 border rounded-lg focus:ring-colorOne focus:border-colorOne"
                                placeholder="Email address"
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-colorOne focus:border-colorOne"
                                placeholder="Password"
                            />
                        </div>
                    </div>
                    
                <div>
                    <button
                        type="submit"
                        className="relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-colorOne hover:bg-forHover cursor-pointer"
                    >
                    Sign in
                    </button>
                </div>
                
                <div className="text-sm text-center text-gray-400">
                    <p>Demo credentials:</p>
                    <p>User: user@example.com / password123</p>
                    <p>Admin: admin@example.com / admin123</p>
                </div>
                </form>
            </div>
        </div>
    );
}