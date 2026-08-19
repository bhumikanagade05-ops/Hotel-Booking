import EmptyState from "../components/EmptyState";

function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <EmptyState
          icon="404"
          title="Page not found"
          message="The page you are looking for does not exist."
          buttonText="Back to Home"
          buttonLink="/"
        />
      </div>
    </section>
  );
}

export default NotFound;