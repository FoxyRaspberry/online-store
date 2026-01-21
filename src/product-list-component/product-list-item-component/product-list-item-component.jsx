export default function ProductListItem({ image, name, description, price, onButtonClick }) {

  return (
    <div className="product-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{description}</p>
      <div className="price">${price}</div>
      <button onClick={onButtonClick}>
        Добавить в корзину
      </button>
    </div>
  );
}
