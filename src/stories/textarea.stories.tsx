import type { Meta, StoryObj } from '@storybook/react'
import { Textarea } from '../components/textarea'

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the textarea is disabled',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
    },
    rows: {
      control: 'number',
      description: 'Number of visible text lines',
    },
  },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: 'پیام خود را وارد کنید',
    disabled: false,
  },
}

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Textarea placeholder="Normal Textarea" />
      <Textarea placeholder="Disabled Textarea" disabled />
      <Textarea placeholder="Invalid Textarea" aria-invalid />
      <Textarea placeholder="With Value" defaultValue="متن نمونه برای نمایش" />
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Textarea placeholder="Auto-sizing (default)" />
      <Textarea placeholder="Fixed rows" rows={3} />
      <Textarea placeholder="Large textarea" rows={8} />
    </div>
  ),
}
