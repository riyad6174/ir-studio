import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="bg-charcoal text-paper">
      <Container className="flex min-h-[80vh] flex-col items-center justify-center py-section text-center">
        <p className="font-sans text-label uppercase font-semibold text-lime">Error 404</p>
        <h1 className="mt-5 font-display uppercase text-h1">This room doesn’t exist.</h1>
        <p className="mt-5 max-w-md font-sans text-body text-paper/65">
          The page you are looking for has been moved, renamed, or was never drawn in the first
          place.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row md:gap-4">
          <Button href="/" variant="accent">
            Back to home
          </Button>
          <Button href="/projects" variant="outlineLight">
            View projects
          </Button>
        </div>
      </Container>
    </section>
  );
}
