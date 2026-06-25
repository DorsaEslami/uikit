import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import { Checkbox } from '../components/checkbox'

type CheckboxProps = ComponentProps<typeof Checkbox>

const meta: Meta<CheckboxProps> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'Checked state of the checkbox',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable interaction',
    },
    defaultChecked: {
      control: 'boolean',
      description: 'Initial checked state',
    },
  },
}

export default meta

type Story = StoryObj<CheckboxProps>

export const Default: Story = {
  args: {
    defaultChecked: false,
    disabled: false,
  },
  render: (args: CheckboxProps) => (
    <div className="flex items-center gap-3">
      <Checkbox {...args} />
      <span className="text-sm">Accept terms and conditions</span>
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Checkbox defaultChecked />
        <span className="text-sm">Checked</span>
      </div>

      <div className="flex items-center gap-3">
        <Checkbox />
        <span className="text-sm">Unchecked</span>
      </div>

      <div className="flex items-center gap-3">
        <Checkbox disabled />
        <span className="text-sm">Disabled</span>
      </div>

      <div className="flex items-center gap-3">
        <Checkbox defaultChecked disabled />
        <span className="text-sm">Checked + Disabled</span>
      </div>
    </div>
  ),
}
