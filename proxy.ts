import { NextResponse } from "next/server";
import type { NextRequest} from 'next/server';

import { createServerClient } from "@supabase/ssr";

export async function proxy( request: NextRequest ) {

    const response = NextResponse.next({
        request,
    });

    request.cookies

}