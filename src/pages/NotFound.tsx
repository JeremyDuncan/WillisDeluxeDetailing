import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | Willis Deluxe Detailing" />
      <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="eyebrow">404</span>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
          We could not find that page
        </h1>
        <p className="mt-5 max-w-md text-slate-400">
          The page you are looking for has moved or no longer exists.
        </p>
        <Link to="/" className="btn-primary mt-9">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back home
        </Link>
      </section>
    </>
  );
}
