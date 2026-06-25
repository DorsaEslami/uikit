import type { Meta, StoryObj } from "@storybook/react"
import * as React from "react"
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxValue,
  useComboboxAnchor,
} from "../components/combobox"

const meta: Meta<typeof Combobox> = {
  title: "Components/Combobox",
  component: Combobox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

type Fruit = { value: string; label: string }
type City = { value: string; label: string; group: string }

const fruits: Fruit[] = [
  { value: "apple", label: "سیب" },
  { value: "banana", label: "موز" },
  { value: "orange", label: "پرتقال" },
  { value: "grape", label: "انگور" },
  { value: "watermelon", label: "هندوانه" },
  { value: "strawberry", label: "توت فرنگی" },
]

const cities: City[] = [
  { value: "tehran", label: "تهران", group: "مرکزی" },
  { value: "isfahan", label: "اصفهان", group: "مرکزی" },
  { value: "mashhad", label: "مشهد", group: "شمال شرق" },
  { value: "tabriz", label: "تبریز", group: "شمال غرب" },
  { value: "shiraz", label: "شیراز", group: "جنوب" },
  { value: "ahvaz", label: "اهواز", group: "جنوب" },
]

function DefaultExample() {
  return (
    <div className="w-80">
      <Combobox
        items={fruits}
        itemToStringValue={(fruit: Fruit) => fruit.label}
      >
        <ComboboxInput placeholder="یک میوه انتخاب کنید" showTrigger showClear />
        <ComboboxContent>
          <ComboboxEmpty>نتیجه‌ای یافت نشد</ComboboxEmpty>
          <ComboboxList>
            {(fruit: Fruit) => (
              <ComboboxItem key={fruit.value} value={fruit}>
                {fruit.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

export const Default: Story = {
  render: () => <DefaultExample />,
}

function WithSeparatorExample() {
  return (
    <div className="w-80">
      <Combobox
        items={fruits}
        itemToStringValue={(fruit: Fruit) => fruit.label}
      >
        <ComboboxInput placeholder="یک میوه انتخاب کنید" showTrigger />
        <ComboboxContent>
          <ComboboxEmpty>نتیجه‌ای یافت نشد</ComboboxEmpty>
          <ComboboxList>
            {(fruit: Fruit, index: number) => (
              <React.Fragment key={fruit.value}>
                {index === 3 && <ComboboxSeparator />}
                <ComboboxItem value={fruit}>{fruit.label}</ComboboxItem>
              </React.Fragment>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

export const WithSeparator: Story = {
  render: () => <WithSeparatorExample />,
}

function MultipleExample() {
  const anchor = useComboboxAnchor()

  return (
    <div className="w-80">
      <Combobox
        multiple
        autoHighlight
        items={fruits}
        defaultValue={[fruits[0]]}
        itemToStringValue={(fruit: Fruit) => fruit.label}
      >
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(values: Fruit[]) => (
              <>
                {values.map((value) => (
                  <ComboboxChip key={value.value}>{value.label}</ComboboxChip>
                ))}
                <ComboboxChipsInput placeholder="میوه‌ها را انتخاب کنید" />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>نتیجه‌ای یافت نشد</ComboboxEmpty>
          <ComboboxList>
            {(fruit: Fruit) => (
              <ComboboxItem key={fruit.value} value={fruit}>
                {fruit.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

export const Multiple: Story = {
  render: () => <MultipleExample />,
}

function WithGroupLabelsExample() {
  const grouped = [
    { group: "مرکزی", items: cities.filter((c) => c.group === "مرکزی") },
    { group: "شمال شرق", items: cities.filter((c) => c.group === "شمال شرق") },
    { group: "شمال غرب", items: cities.filter((c) => c.group === "شمال غرب") },
    { group: "جنوب", items: cities.filter((c) => c.group === "جنوب") },
  ]

  return (
    <div className="w-80">
      <Combobox
        items={cities}
        itemToStringValue={(city: City) => city.label}
      >
        <ComboboxInput placeholder="شهر مورد نظر را جستجو کنید" showTrigger showClear />
        <ComboboxContent>
          <ComboboxEmpty>شهری یافت نشد</ComboboxEmpty>
          <ComboboxList>
            {grouped.map((g) => (
              <ComboboxGroup key={g.group}>
                <ComboboxLabel>{g.group}</ComboboxLabel>
                {g.items.map((city) => (
                  <ComboboxItem key={city.value} value={city}>
                    {city.label}
                  </ComboboxItem>
                ))}
              </ComboboxGroup>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

export const WithGroupLabels: Story = {
  render: () => <WithGroupLabelsExample />,
}

function DisabledExample() {
  return (
    <div className="w-80">
      <Combobox
        items={fruits}
        itemToStringValue={(fruit: Fruit) => fruit.label}
      >
        <ComboboxInput placeholder="غیرفعال" showTrigger showClear disabled />
        <ComboboxContent>
          <ComboboxEmpty>نتیجه‌ای یافت نشد</ComboboxEmpty>
          <ComboboxList>
            {(fruit: Fruit) => (
              <ComboboxItem key={fruit.value} value={fruit}>
                {fruit.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

export const Disabled: Story = {
  render: () => <DisabledExample />,
}
