import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

const handler = NextAuth(authConfig as any);

export { handler as GET, handler as POST };
