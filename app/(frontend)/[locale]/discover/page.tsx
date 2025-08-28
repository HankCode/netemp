import Container from "@/components/Container";
import PageHeader from "@/components/page-header";

export default function DiscoverPage() {
  return (
    <main className="min-h-screen">
      <PageHeader title="Discover" />
      <Container section>
        {/* Page content goes here */}
        <p className="text-lg">
          We help your local business rank higher on Google and Google Maps through expert Local
          SEO. By optimizing your Google Business profile, we increase your visibility, attract more
          local customers, and boost sales—making your business the obvious choice in your area.
        </p>
      </Container>
    </main>
  );
}
