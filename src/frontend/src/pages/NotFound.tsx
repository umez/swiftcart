import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Home } from "lucide-react";
import { Layout } from "../components/Layout";

export default function NotFound() {
  return (
    <Layout>
      <div
        data-ocid="not_found.page"
        className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-6 text-center"
      >
        <span className="text-8xl select-none">🛒</span>
        <div>
          <h1 className="text-3xl font-black text-foreground tracking-tight mb-2">
            Page Not Found
          </h1>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto">
            Looks like this aisle doesn't exist. Let's get you back to the
            shopping floor.
          </p>
        </div>
        <Link to="/">
          <Button
            data-ocid="not_found.home_button"
            className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90 font-bold"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    </Layout>
  );
}
