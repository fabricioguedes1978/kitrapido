import { useState } from "react";
import { Input } from "@/components/ui/input";

type AthleteOptionSelectProps = {
  id: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder: string;
  newValuePlaceholder: string;
  disabled?: boolean;
  required?: boolean;
  uppercase?: boolean;
};

const OTHER_VALUE = "__other__";
const selectClassName =
  "border-input bg-background ring-offset-background focus-visible:ring-ring flex h-9 w-full rounded-md border px-3 py-1 text-sm shadow-sm focus-visible:ring-1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50";

export function AthleteOptionSelect({
  id,
  value,
  options,
  onChange,
  placeholder,
  newValuePlaceholder,
  disabled = false,
  required = false,
  uppercase = false,
}: AthleteOptionSelectProps) {
  const [otherSelected, setOtherSelected] = useState(false);
  const knownValue = options.includes(value);
  const showOtherInput = otherSelected || (!!value && !knownValue);
  const selectValue = showOtherInput ? OTHER_VALUE : value;

  return (
    <div className="space-y-2">
      <select
        id={id}
        disabled={disabled}
        required={required && !showOtherInput}
        value={selectValue}
        onChange={(event) => {
          const next = event.target.value;
          if (next === OTHER_VALUE) {
            setOtherSelected(true);
            onChange("");
            return;
          }
          setOtherSelected(false);
          onChange(next);
        }}
        className={selectClassName}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
        <option value={OTHER_VALUE}>+ Digitar novo</option>
      </select>
      {showOtherInput && (
        <Input
          aria-label={newValuePlaceholder}
          disabled={disabled}
          required={required}
          maxLength={500}
          placeholder={newValuePlaceholder}
          value={value}
          onChange={(event) => onChange(uppercase ? event.target.value.toUpperCase() : event.target.value)}
        />
      )}
    </div>
  );
}
