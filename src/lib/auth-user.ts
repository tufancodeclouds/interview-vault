import { auth }
    from "@/auth";

export async function getAuthUserEmail() {
    const session = await auth();

    return session?.user?.email || null;
}
