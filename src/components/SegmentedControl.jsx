// Reusable two-button toggle used for both the temperature unit and the theme.
// Props: legend (group label), options ([{ value, label }]), value (selected), onChange (callback).
export default function SegmentedControl({ legend, options, value, onChange }) {
  return (
    // fieldset + legend groups the buttons and gives the group an accessible name.
    <fieldset className="segmented">
      <legend>{legend}</legend>
      <div className="segmented__buttons">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={option.value === value ? 'segmented__button is-selected' : 'segmented__button'}
            // aria-pressed tells assistive technology which option is currently on.
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
