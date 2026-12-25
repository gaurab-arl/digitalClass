import { ButtonLink, Empty } from '@/components/ui'

export default function NotFound() {
  return (
    <Empty title="This page isn’t here" action={<ButtonLink to="/app">Go to home</ButtonLink>}>
      The link may be old, or your account may not have access to it.
    </Empty>
  )
}
