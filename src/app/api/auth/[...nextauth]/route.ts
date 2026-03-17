import NextAuth from "next-auth"
import AzureADProvider from "next-auth/providers/azure-ad"

const handler = NextAuth({
  debug: true,
  providers: [
    AzureADProvider({
      clientId: process.env.AZURE_AD_CLIENT_ID!,
      clientSecret: process.env.AZURE_AD_CLIENT_SECRET!,
      tenantId: process.env.AZURE_AD_TENANT_ID!,
    }),
  ],
  callbacks: {
      async jwt({ token, account }) {
        if (account?.id_token) {
          const decoded = JSON.parse(
            Buffer.from(account.id_token.split(".")[1], "base64").toString()
          )

          token.role = decoded.roles?.[0] || "user"
        }
        return token
      },
      async session({ session, token }) {
        session.user.role = token.role
        return session
      },
    }
  })

export { handler as GET, handler as POST }