import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtDecode } from 'jwt-decode';

interface DecodedToken {
    role: string;
}

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const token = request.cookies.get('frontendAccessToken')?.value;

    // Check if accessing any dashboard route
    if (pathname.startsWith('/dashboard')) {

        // If no token, redirect to login
        if (!token) {
            return NextResponse.redirect(new URL('/login', request.url));
        }

        try {
            // Decode JWT to get role
            const decoded = jwtDecode<DecodedToken>(token);
            const role = decoded.role;

            // Check role-based access
            if (pathname.startsWith('/dashboard/admin') && role !== 'ADMIN') {
                return NextResponse.redirect(new URL('/unauthorized', request.url));
            }

            if (pathname.startsWith('/dashboard/guide') && role !== 'GUIDE') {
                return NextResponse.redirect(new URL('/unauthorized', request.url));
            }

            if (pathname.startsWith('/dashboard/tourist') && role !== 'TOURIST') {
                return NextResponse.redirect(new URL('/unauthorized', request.url));
            }
        } catch (error) {
            console.error('Error decoding token:', error);
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*'],
};