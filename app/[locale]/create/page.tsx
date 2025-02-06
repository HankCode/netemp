import Container from "@/components/Container";
import PageHeader from "@/components/page-header";

export default function DiscoverPage() {
  return (
    <main className="min-h-screen">
      <PageHeader title="Create" />
      <Container section>
        {/* Page content goes here */}
        <p className="text-lg">
          We help your business make a powerful first impression with a professional logo, branding,
          and website design. By focusing on smooth animations and intuitive user flow, we create a
          positive user experience that drives conversions and keeps customers engaged from the
          moment they land on your site.
        </p>
      </Container>
    </main>
  );
}
