import { Btn } from "@/components/site/ui";

const NotFound = () => (
  <section className="wrap page-head" style={{ minHeight: "70vh" }}>
    <h1 className="h1">404</h1>
    <p style={{ margin: "1.5em 0 2.5em" }}>Oops! Page not found</p>
    <Btn to="/">Return to Home</Btn>
  </section>
);

export default NotFound;
