import type { Meta, StoryObj } from '@storybook/react'
import { Input } from '../components/input'

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search'],
      description: 'The type of input',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
    },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: 'نام خود را وارد کنید',
    type: 'text',
    disabled: false,
  },
}

export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Input type="text" placeholder="Text Input" />
      <Input type="email" placeholder="Email Input" />
      <Input type="password" placeholder="Password Input" />
      <Input type="number" placeholder="Number Input" />
      <Input type="search" placeholder="Search Input" />
      <Input type="tel" placeholder="Tel Input" />
      <Input type="url" placeholder="URL Input" />
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Input placeholder="Normal Input" />
      <Input placeholder="Disabled Input" disabled />
      <Input placeholder="Invalid Input" aria-invalid />
      <Input placeholder="With Value" defaultValue="Some text" />
    </div>
  ),
}
