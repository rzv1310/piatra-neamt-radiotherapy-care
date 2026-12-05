import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Radioterapie Piatra Neamț" },
      { name: "description", content: "Radioterapie Piatra Neamț" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <h1 className="text-center text-4xl font-bold text-foreground md:text-6xl">
        Radioterapie Piatra Neamț
      </h1>
    </main>
  );
}
