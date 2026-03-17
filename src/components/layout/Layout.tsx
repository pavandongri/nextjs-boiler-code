import AuthProvider from "../SessionProvider"

export default function Layout({ children }: any) {
  return (
    <html>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}