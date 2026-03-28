export const MyInput = ({ value, onChange, placeholder, error }) => {
  return (
    <div style={{ marginBottom: '15px' }}>
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          padding: '10px',
          width: '100%',
          border: error ? '2px solid red' : '1px solid #ccc',
          borderRadius: '4px'
        }}
      />
      {error && <p style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{error}</p>}
    </div>
  );
};