export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <h1>Look, a Needs Assessment site!</h1>
        <div>{children}</div>
      </body>
    </html>
  ); 
}
