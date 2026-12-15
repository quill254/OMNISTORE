export default function ProductCard({ title, price, category, image }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <div className="card-body">
        <p className="category">{category}</p>
        <h3>{title}</h3>
        <p className="price">
          {price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
        </p>
      </div>
    </div>
  );
}