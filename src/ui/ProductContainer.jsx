function ProductContainer({ id, children }) {
  return (
    <div id={id} className="venue_container container_main">
      {children}
    </div>
  );
}

export default ProductContainer;
