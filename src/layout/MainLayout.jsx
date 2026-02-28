export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen px-4 py-8 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md items-center justify-center">
        {children}
      </div>
    </div>
  )
}
