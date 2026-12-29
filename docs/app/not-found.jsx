import { NotFoundPage } from 'nextra-theme-docs'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <NotFoundPage content="Report a broken link" labels="broken-link">
      <h1>This lane doesn’t go anywhere</h1>
      <p>The page you were looking for doesn’t exist or has moved.</p>
    </NotFoundPage>
  )
}
