import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <section className="container-x grid min-h-[55vh] place-items-center py-24 text-center">
      <div>
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-3 text-[40px]">We could not find that page</h1>
        <p className="mx-auto mt-4 max-w-md">The link may be out of date. You can return to the home page or get in touch with us directly.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/" className="btn-navy">
            Home page
          </Link>
          <Link to="/contact" className="btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  )
}
