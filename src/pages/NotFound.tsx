import { Link } from 'react-router-dom'
import Logo from '../components/ui/Logo'

export default function NotFound() {
  return (
    <main className="wrap grid min-h-svh content-center justify-items-start gap-8">
      <Logo className="h-16" />
      <h1 className="display h2">This page is not on the plan.</h1>
      <p className="max-w-[45ch] text-steel">The address may have been typed incorrectly, or the page has moved.</p>
      <Link to="/" className="btn btn-gold">Back to the home page</Link>
    </main>
  )
}
