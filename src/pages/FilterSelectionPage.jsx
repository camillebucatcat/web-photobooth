import FilterOption from '../components/FilterOption.jsx'
import StepNavigation from '../components/StepNavigation.jsx'

const filters = [
  { id: 'none', label: 'none' },
  { id: 'black-and-white', label: 'black & white' },
  { id: 'sepia', label: 'sepia' },
]

function FilterSelectionPage({
  selectedFilter,
  onSelectFilter,
  onBack,
  onNext,
}) {
  return (
    <main
      className="filter-selection-content"
      aria-labelledby="filter-selection-title"
    >
      <h1 className="filter-selection__title" id="filter-selection-title">
        add a touch of magic to your photos
      </h1>
      <div
        className="filter-options"
        role="group"
        aria-label="Choose a photo filter"
      >
        {filters.map((filter) => (
          <FilterOption
            key={filter.id}
            label={filter.label}
            filter={filter.id}
            selected={selectedFilter === filter.id}
            onSelect={() => onSelectFilter(filter.id)}
          />
        ))}
      </div>
      <StepNavigation onBack={onBack} onNext={onNext} />
    </main>
  )
}

export default FilterSelectionPage
