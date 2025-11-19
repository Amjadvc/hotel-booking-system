function RenderCabinOption({ option }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <img
        src={option.image}
        alt={`Cabin-${option.name}`}
        style={{
          width: '24px',
          height: '24px',
          borderRadius: '50%',
        }}
      />
      <span>{option.name}</span>
    </div>
  );
}

export default RenderCabinOption;
