import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { DatePicker, DateRangePicker } from "../components/date-picker";
import type { DatePickerProps } from "../components/date-picker";

const meta: Meta<DatePickerProps> = {
  title: "Components/DatePicker",
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    placeholder: {
      control: "text",
      description: "متن پیش‌فرض هنگامی که تاریخی انتخاب نشده",
    },
    disabled: {
      control: "boolean",
      description: "غیرفعال کردن انتخابگر تاریخ",
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

function SinglePickerWrapper(args: DatePickerProps) {
  const [date, setDate] = React.useState<Date>();
  return (
    <DatePicker
      {...args}
      value={date}
      onChange={setDate}
    />
  );
}

function RangePickerWrapper({ disabled }: { disabled?: boolean }) {
  const [range, setRange] = React.useState<{ from: Date | undefined; to?: Date | undefined }>();
  return (
    <DateRangePicker
      value={range}
      onChange={setRange}
      disabled={disabled}
    />
  );
}

export const Default: Story = {
  args: {
    placeholder: "یک تاریخ انتخاب کنید",
    disabled: false,
  },
  render: (args) => <SinglePickerWrapper {...args} />,
};

export const RangePicker: Story = {
  args: {
    disabled: false,
  },
  render: (args) => <RangePickerWrapper disabled={args.disabled} />,
};
