import Link from "next/link"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome</h1>
        <p className="text-muted-foreground mb-8 text-lg">Sign in or create an account to get started</p>
        <div className="flex gap-4 justify-center">
          <Link href="/login" className="rounded-md bg-primary px-6 py-2 font-medium text-primary-foreground hover:bg-primary/90">
            Login
          </Link>
          <Link href="/signup" className="rounded-md border px-6 py-2 font-medium hover:bg-accent">
            Sign Up
          </Link>
        </div>
      </div>
    </main>
  )
}
