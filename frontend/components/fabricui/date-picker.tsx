"use client";

import { Calendar, type CalendarPreset } from "./calendar";

export type DatePickerProps = {
  /** The date (controlled); null for none yet. */
  value?: Date | null;
  /** The starting date when uncontrolled (none, if left out). */
  defaultValue?: Date | null;
  /** Called with the picked date. */
  onValueChange?: (value: Date) => void;
  /** What the trigger says while no date is picked. */
  placeholder?: string;
  /** Quick picks above the month. */
  presets?: CalendarPreset[];
  /** The panel's accessible name. */
  panelLabel?: string;
  /** Ids of what names the field (its label): the trigger reads as "<label> <date>". */
  "aria-labelledby"?: string;
  className?: string;
};

const PRESETS: CalendarPreset[] = [
  { label: "Hôm nay", days: 0 },
  { label: "Ngày mai", days: 1 },
  { label: "Tuần sau", days: 7 },
];

/**
 * Date picker. One date, with quick presets (Today, Tomorrow, Next week):
 * the Calendar in single mode. It drops open like fabric; a click picks the
 * date and it closes.
 */
export function DatePicker({ presets = PRESETS, placeholder = "Chọn ngày", ...props }: DatePickerProps) {
  return <Calendar mode="single" presets={presets} placeholder={placeholder} {...props} />;
}
