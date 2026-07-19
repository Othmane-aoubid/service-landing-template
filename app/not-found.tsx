import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function NotFound() {
  return (
    <html>
      <body className="bg-background">
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
            <h2 className="text-3xl font-bold text-foreground mb-2">Page Not Found</h2>
            <p className="text-muted-foreground mb-8">The page you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                Go Home
              </Button>
            </Link>
          </div>
        </div>
      </body>
    </html>
  )
}
