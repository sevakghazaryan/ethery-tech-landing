import NotFound from "@/components/NotFound";
import { generateSEOMetadata } from "@/utils/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateSEOMetadata({
  title: "Ethery Tech | Page Not Found",
  description: "The page you're looking for doesn't exist. Return to Ethery Tech's homepage to explore our secure radio communication solutions.",
  canonicalPath: "/404/",
  noIndex: true,
});

// Error page and 404 page. NotFound renders the page's single <h1>.
const ErrorPage = () => {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <NotFound />
    </main>
  );
};

export default ErrorPage;
