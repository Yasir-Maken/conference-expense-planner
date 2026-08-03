function GoTo({ to, onClick, linkText }) {
  return (
    <a href={to} onClick={onClick}>
      {linkText}
    </a>
  );
}

export default GoTo;
