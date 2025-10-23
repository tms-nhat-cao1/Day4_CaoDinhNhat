import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'CaoNhat - Create form login.',
  description: 'Sign in to your account'
}

export default function NewLoginLayout({ children }: { children: React.ReactNode }) {
  return <div className="w-full min-h-screen overflow-hidden">{children}</div>
}
