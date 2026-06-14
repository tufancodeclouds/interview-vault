import { auth }
    from "@/auth";

import { NextResponse }
    from "next/server";

export const proxy =
    auth((request) => {
        if (!request.auth) {
            return NextResponse.redirect(
                new URL(
                    "/api/auth/signin",
                    request.nextUrl
                )
            );
        }

        return NextResponse.next();
    });

export const config = {
    matcher: [
        "/add/:path*",
        "/questions/:path*",
        "/favorites/:path*",
    ],
};
