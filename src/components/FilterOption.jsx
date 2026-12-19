import filterPhoto from '../assets/filter-photo.jpg'

function FilterOption({ label, filter, selected, onSelect }) {
  return (
    <button
      className={`button filter-option${selected ? ' filter-option--selected' : ''}`}
      type="button"
      aria-label={label}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <img
        className={`filter-option__image filter-option__image--${filter}`}
        src={filterPhoto}
        alt=""
      />
      <span className="filter-option__label">{label}</span>
    </button>
  )
}

export default FilterOption
