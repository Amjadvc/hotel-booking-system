function RenderGuestOption({ option }) {
  // console.log(option);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <img
        src={option.countryFlag}
        width="20"
        height="15"
        style={{ borderRadius: '3px' }}
        alt={`${option.nationality} Flag`}
      />
      <span>{option.fullName}</span>
    </div>
  );
}

export default RenderGuestOption;
