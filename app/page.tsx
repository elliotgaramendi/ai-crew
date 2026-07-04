import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col items-center justify-center px-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
          IAgent Crew
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">
          AI engineering lab foundation.
        </h1>
        <Button className="mt-6">Start Building</Button>
      </section>
    </main>
  );
}
