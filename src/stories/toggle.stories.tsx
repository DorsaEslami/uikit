import type { Meta, StoryObj } from "@storybook/react"
import { Toggle } from "../components/toggle"
import { Button } from "../components/button"
import { 
  BoldIcon, 
  ItalicIcon, 
  UnderlineIcon, 
  CodeIcon, 
  StrikethroughIcon,
  AlignLeftIcon,
  AlignCenterIcon,
  AlignRightIcon,
  ListIcon,
  ListOrderedIcon,
  QuoteIcon,
  LinkIcon
} from "lucide-react"

const meta: Meta<typeof Toggle> = {
  title: "Components/Toggle",
  component: Toggle,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Toggle variant="outline" aria-label="Toggle bold">
      <BoldIcon className="size-4" />
    </Toggle>
  ),
}

export const WithText: Story = {
  render: () => (
    <Toggle variant="outline" aria-label="Toggle option">
      گزینه
    </Toggle>
  ),
}

export const TextFormatting: Story = {
  render: () => (
    <div className="flex gap-1">
      <Toggle variant="outline" aria-label="Toggle bold">
        <BoldIcon className="size-4" />
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle italic">
        <ItalicIcon className="size-4" />
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle underline">
        <UnderlineIcon className="size-4" />
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle strikethrough">
        <StrikethroughIcon className="size-4" />
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle code">
        <CodeIcon className="size-4" />
      </Toggle>
    </div>
  ),
}

export const TextAlignment: Story = {
  render: () => (
    <div className="flex gap-1">
      <Toggle variant="outline" aria-label="Align left">
        <AlignLeftIcon className="size-4" />
      </Toggle>
      <Toggle variant="outline" aria-label="Align center">
        <AlignCenterIcon className="size-4" />
      </Toggle>
      <Toggle variant="outline" aria-label="Align right">
        <AlignRightIcon className="size-4" />
      </Toggle>
    </div>
  ),
}

export const ListOptions: Story = {
  render: () => (
    <div className="flex gap-1">
      <Toggle variant="outline" aria-label="Toggle list">
        <ListIcon className="size-4" />
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle ordered list">
        <ListOrderedIcon className="size-4" />
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle quote">
        <QuoteIcon className="size-4" />
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle link">
        <LinkIcon className="size-4" />
      </Toggle>
    </div>
  ),
}

export const Variants: Story = {
  render: () => (
    <div className="flex gap-2">
      <Toggle variant="default" aria-label="Default toggle">
        پیش‌فرض
      </Toggle>
      <Toggle variant="outline" aria-label="Outline toggle">
        بیرون‌خطی
      </Toggle>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle size="sm" variant="outline" aria-label="Small toggle">
        <BoldIcon className="size-3" />
      </Toggle>
      <Toggle size="default" variant="outline" aria-label="Default toggle">
        <BoldIcon className="size-4" />
      </Toggle>
      <Toggle size="lg" variant="outline" aria-label="Large toggle">
        <BoldIcon className="size-5" />
      </Toggle>
    </div>
  ),
}

export const Toolbar: Story = {
  render: () => (
    <div className="rounded-lg border p-2">
      <div className="flex gap-1">
        <div className="border-r pr-1 mr-1">
          <Toggle variant="outline" size="sm" aria-label="Toggle bold">
            <BoldIcon className="size-4" />
          </Toggle>
          <Toggle variant="outline" size="sm" aria-label="Toggle italic">
            <ItalicIcon className="size-4" />
          </Toggle>
          <Toggle variant="outline" size="sm" aria-label="Toggle underline">
            <UnderlineIcon className="size-4" />
          </Toggle>
        </div>
        <div className="border-r pr-1 mr-1">
          <Toggle variant="outline" size="sm" aria-label="Align left">
            <AlignLeftIcon className="size-4" />
          </Toggle>
          <Toggle variant="outline" size="sm" aria-label="Align center">
            <AlignCenterIcon className="size-4" />
          </Toggle>
          <Toggle variant="outline" size="sm" aria-label="Align right">
            <AlignRightIcon className="size-4" />
          </Toggle>
        </div>
        <div>
          <Toggle variant="outline" size="sm" aria-label="Toggle list">
            <ListIcon className="size-4" />
          </Toggle>
          <Toggle variant="outline" size="sm" aria-label="Toggle ordered list">
            <ListOrderedIcon className="size-4" />
          </Toggle>
          <Toggle variant="outline" size="sm" aria-label="Toggle quote">
            <QuoteIcon className="size-4" />
          </Toggle>
        </div>
      </div>
    </div>
  ),
}

export const WithButtons: Story = {
  render: () => (
    <div className="flex gap-2">
      <Button variant="outline" size="sm">
        <BoldIcon className="mr-2 size-4" />
        ضخیم
      </Button>
      <Toggle variant="outline" size="sm" aria-label="Toggle italic">
        <ItalicIcon className="size-4" />
      </Toggle>
      <Toggle variant="outline" size="sm" aria-label="Toggle underline">
        <UnderlineIcon className="size-4" />
      </Toggle>
      <Button variant="outline" size="sm">
        <LinkIcon className="mr-2 size-4" />
        لینک
      </Button>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="flex gap-2">
      <Toggle variant="outline" disabled aria-label="Disabled toggle">
        <BoldIcon className="size-4" />
      </Toggle>
      <Toggle variant="outline" disabled aria-label="Disabled toggle">
        غیرفعال
      </Toggle>
      <Toggle variant="default" disabled aria-label="Disabled toggle">
        غیرفعال
      </Toggle>
    </div>
  ),
}

export const Pressed: Story = {
  render: () => (
    <div className="flex gap-2">
      <Toggle variant="outline" pressed aria-label="Pressed toggle">
        <BoldIcon className="size-4" />
      </Toggle>
      <Toggle variant="outline" pressed aria-label="Pressed toggle">
        فعال
      </Toggle>
      <Toggle variant="default" pressed aria-label="Pressed toggle">
        فعال
      </Toggle>
    </div>
  ),
}

export const CustomStyling: Story = {
  render: () => (
    <div className="flex gap-2">
      <Toggle 
        variant="outline" 
        className="data-[state=on]:bg-blue-500 data-[state=on]:text-white"
        aria-label="Custom toggle"
      >
        آبی
      </Toggle>
      <Toggle 
        variant="outline" 
        className="data-[state=on]:bg-green-500 data-[state=on]:text-white"
        aria-label="Custom toggle"
      >
        سبز
      </Toggle>
      <Toggle 
        variant="outline" 
        className="data-[state=on]:bg-red-500 data-[state=on]:text-white"
        aria-label="Custom toggle"
      >
        قرمز
      </Toggle>
    </div>
  ),
}
