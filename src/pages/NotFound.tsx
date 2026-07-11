import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-cream px-6 text-center">
      <Logo />
      <div>
        <h1 className="text-3xl font-bold text-deep-green">Page not found</h1>
        <p className="mt-2 text-[#3A5240]">
          Looks like this trail went cold. Let's get you back on track.
        </p>
      </div>
      <Link to="/" className={buttonVariants({ variant: "primary" })}>
        Back to home
      </Link>
    </div>
  );
}
