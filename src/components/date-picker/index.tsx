import { Calendar as CalendarIcon } from "lucide-react"
import { format } from "date-fns-jalali"
import { faIR } from "date-fns-jalali/locale"
import type { DateRange } from "react-day-picker"

import { cn } from "@/utils/index"
import { Button } from "../button"
import { Calendar } from "../calendar"
import { Popover, PopoverContent, PopoverTrigger } from "../popover"

type DatePickerProps = {
  /** Selected date value (controlled) */
  value?: Date
  /** Callback when date changes */
  onChange?: (date: Date | undefined) => void
  /** Placeholder text when no date is selected */
  placeholder?: string
  /** Disable the date picker */
  disabled?: boolean
  /** Additional className for the trigger button */
  className?: string
  /** Format string for the displayed date */
  dateFormat?: string
}

type DateRangePickerProps = {
  /** Selected date range value (controlled) */
  value?: DateRange
  /** Callback when date range changes */
  onChange?: (range: DateRange | undefined) => void
  /** Placeholder text when no date is selected */
  placeholder?: string
  /** Disable the date range picker */
  disabled?: boolean
  /** Additional className for the trigger button */
  className?: string
  /** Number of months to display */
  numberOfMonths?: number
  /** Format string for the displayed date */
  dateFormat?: string
}

/** A ready-to-use date picker built on top of Popover and Calendar */
function DatePicker({
  value,
  onChange,
  placeholder = "یک تاریخ انتخاب کنید",
  disabled = false,
  className,
  dateFormat = "PPP",
}: DatePickerProps) {
  return (
    <Popover>
      <PopoverTrigger>
        <Button
          variant="outline"
          disabled={disabled}
          className={cn(
            "w-[280px] justify-start text-start font-normal",
            !value && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="size-4" />
          {value ? (
            format(value, dateFormat, { locale: faIR })
          ) : (
            <span>{placeholder}</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
        />
      </PopoverContent>
    </Popover>
  )
}

/** A ready-to-use date range picker built on top of Popover and Calendar */
function DateRangePicker({
  value,
  onChange,
  placeholder = "یک بازه تاریخ انتخاب کنید",
  disabled = false,
  className,
  numberOfMonths = 2,
  dateFormat = "PPP",
}: DateRangePickerProps) {
  const formatRange = (): string => {
    if (!value) return placeholder
    if (value.from && value.to) {
      return `${format(value.from, dateFormat, { locale: faIR })} - ${format(value.to, dateFormat, { locale: faIR })}`
    }
    if (value.from) {
      return format(value.from, dateFormat, { locale: faIR })
    }
    return placeholder
  }

  return (
    <Popover>
      <PopoverTrigger>
        <Button
          variant="outline"
          disabled={disabled}
          className={cn(
            "w-[360px] justify-start text-start font-normal",
            !value?.from && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="size-4" />
          <span>{formatRange()}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          selected={value}
          onSelect={onChange}
          numberOfMonths={numberOfMonths}
          required={false}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, DateRangePicker }
export type { DatePickerProps, DateRangePickerProps }
