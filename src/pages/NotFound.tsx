import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useDocumentMeta } from "@/hooks/use-document-meta";

const NotFound = () => {
  useDocumentMeta("Page not found | Achal Sharma", "This page doesn't exist.");

  return (
    <Layout>
      <section className="flex min-h-[70svh] items-center pt-24">
        <div className="container mx-auto">
          <p className="font-mono text-sm text-primary">404</p>
          <h1 className="mt-2 font-heading text-5xl font-bold text-foreground">Page not found</h1>
          <p className="mt-4 text-lead text-muted-foreground">That page doesn't exist, but the work does.</p>
          <Button asChild size="lg" className="mt-8">
            <a href="/#work">View my work</a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
