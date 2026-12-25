import type { ReactNode } from 'react'
import { Logo } from '@/components/layout/Logo'
import { cn } from '@/lib/format'

const scenes = {
  city: { src: '/images/person.webp', position: 'object-[88%_50%]' },
  stairs: { src: '/images/stairs.webp', position: 'object-[60%_80%]' },
}

/** The form on a plain panel, with the hero's world beside it on wide screens. */
export default function AuthLayout({ scene = 'city', title, description, children }: { scene?: keyof typeof scenes; title: string; description: ReactNode; children: ReactNode }) {
  const { src, position } = scenes[scene]
  return (
    <main className="brand grid min-h-dvh bg-surface lg:grid-cols-[minmax(480px,38%)_1fr]">
      <div className="flex flex-col px-5 py-6 sm:px-12">
        <div><Logo /></div>
        <div className="mx-auto my-auto w-full max-w-96 py-10">
          <h1 className="text-[32px] leading-tight">{title}</h1>
          <p className="mt-2 mb-7">{description}</p>
          {children}
        </div>
      </div>
      <div className="relative max-lg:hidden"><img src={src} alt="" className={cn('absolute inset-0 size-full object-cover dark:brightness-75', position)} /></div>
    </main>
  )
}
