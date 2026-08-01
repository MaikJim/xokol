import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export const createClient = async () => {

    const cookiesStore = await cookies()

    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    //Devuelve todas las cookies actuales 
                    return cookiesStore.getAll()
                },

                setAll(cookiesToSet) {
                    try {
                        // Guarda cada cookie enviada por Supabase
                        cookiesToSet.forEach(({name, value, options}) => {
                            cookiesStore.set(name, value, options)
                        });
                    } catch (error) {
                        // Ignora errores. 
                        // En Server Components normalmente no se pueden modificar cookies. 
                        // El middleware/proxy sera quien refresque la sesion.
                    }
                },
            },
        }
    );
}