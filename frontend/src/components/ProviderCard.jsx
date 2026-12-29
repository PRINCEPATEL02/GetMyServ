export default function ProviderCard({ provider }) {
  const { name, category, city, description } = provider;
  return (
    <article className="card">
      <h2>{name}</h2>
      <p className="meta"><span className="category">{category}</span><span>{city}</span></p>
      <p>{description}</p>
    </article>
  );
}
