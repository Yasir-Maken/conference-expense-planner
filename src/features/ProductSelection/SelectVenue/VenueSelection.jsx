function VenueSelection({
  items,
  removeFromCart,
  addToCart,
  remainingAuditoriumQuantity,
}) {
  return (
    <div className="venue_selection">
      {items.map((item, index) => (
        <div className="venue_main" key={index}>
          <div className="img">
            <img src={item.img} alt={item.name} />
          </div>
          <div className="text">{item.name}</div>
          <div>${item.cost}</div>
          <div className="button_container">
            {items[index].name === "Auditorium Hall (Capacity:200)" ? (
              <>
                <button
                  className={
                    items[index].quantity === 0
                      ? "btn-warning btn-disabled"
                      : "btn-minus btn-warning"
                  }
                  onClick={() => removeFromCart(index)}
                >
                  &#8211;
                </button>
                <span className="selected_count">
                  {items[index].quantity > 0
                    ? ` ${items[index].quantity}`
                    : "0"}
                </span>
                <button
                  className={
                    remainingAuditoriumQuantity === 0
                      ? "btn-success btn-disabled"
                      : "btn-success btn-plus"
                  }
                  onClick={() => addToCart(index)}
                >
                  &#43;
                </button>
              </>
            ) : (
              <div className="button_container">
                <button
                  className={
                    items[index].quantity === 0
                      ? " btn-warning btn-disabled"
                      : "btn-warning btn-plus"
                  }
                  onClick={() => removeFromCart(index)}
                >
                  &#8211;
                </button>
                <span className="selected_count">
                  {items[index].quantity > 0
                    ? ` ${items[index].quantity}`
                    : "0"}
                </span>
                <button
                  className={
                    items[index].quantity === 10
                      ? " btn-success btn-disabled"
                      : "btn-success btn-plus"
                  }
                  onClick={() => addToCart(index)}
                >
                  &#43;
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default VenueSelection;
