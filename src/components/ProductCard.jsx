export default function ProductCard({ title, price, category, image }) {
  return (
    <div>
      <img src={image} alt={title} width="300" />
      <p>{category}</p>
      <h3>{title}</h3>
      <p>
        {price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
      </p>
    </div>
  );
}