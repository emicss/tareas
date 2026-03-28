export const MyButton = ({ onClick, children, type = "button", color = "blue" }) => {
  const style = {
    backgroundColor: color,
    color: 'white',
    padding: '8px 16px',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    margin: '5px'
  };

  return (
    <button type={type} onClick={onClick} style={style}>
      {children}
    </button>
  );
};