export default function CartItem({ image, name, price, onIncreaseButtonClick, onDecreaseButtonClick, quantity, onRemoveItemButtonClick }) {

  return (
    <div className="cart-item">
      <img src={image} alt={name} />
      <div className="item-details">
        <h4>{name}</h4>
        <p>${price}</p>
        <div className="quantity-controls">
          <button onClick={onIncreaseButtonClick}>
            -
          </button>
          <span>{quantity}</span>
          <button onClick={onDecreaseButtonClick}>
            +
          </button>
        </div>
      </div>
      <button
        className="remove-btn"
        onClick={onRemoveItemButtonClick}
      >
        Удалить
      </button>
    </div>
  );
}
