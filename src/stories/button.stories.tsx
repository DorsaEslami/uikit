import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import { Button } from '../components/button'
import { Check, X, Trash2 } from 'lucide-react'

type ButtonProps = ComponentProps<typeof Button>

const meta: Meta<ButtonProps> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'radio',
      options: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'success', 'link'],
      description: 'Visual style variant of the button',
    },
    size: {
      control: 'radio',
      options: ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg'],
      description: 'Size of the button',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled',
    },
    isLoading: {
      control: 'boolean',
      description: 'Whether the button is in loading state',
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl p-6">
        <Story />
      </div>
    ),
  ],
}

export default meta

type Story = StoryObj<ButtonProps>

export const Variants: Story = {
  args: {
    variant: 'default',
    size: 'default',
  },
  parameters: {
    docs: {
      description: {
        story: 'All visual style variants of the button component.',
      },
    },
  },
  render: (args) => (
    <div className="flex flex-col flex-wrap gap-4">
      <div>
        <h1>Main Button</h1>
        <Button variant="default" {...args}>
          Default
        </Button>
      </div>
      <div className="flex flex-wrap gap-4">
        <h1>All Button Variants</h1>
        <div className="flex flex-wrap gap-2">
        <Button {...args} variant="default">
          Default
        </Button>
        <Button {...args} variant="outline">
          Outline
        </Button>
        <Button {...args} variant="secondary">
          Secondary
        </Button>
        <Button {...args} variant="ghost">
          Ghost
        </Button>
        <Button {...args} variant="destructive">
          Destructive
        </Button>
        <Button {...args} variant="success">
          Success
        </Button>
        <Button {...args} variant="link">
          Link
        </Button>
        </div> </div>
    </div>
  ),
}

export const Sizes: Story = {
  args: {
    variant: 'default',
    size: 'default',
  },
  parameters: {
    docs: {
      description: {
        story: 'All available sizes for text buttons.',
      },
    },
  },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      <Button {...args} size="xs">
        Extra Small
      </Button>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="default">
        Default
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  ),
}

export const IconButtons: Story = {
  args: {
    variant: 'default',
    size: 'icon',
  },
  parameters: {
    docs: {
      description: {
        story: 'Icon-only buttons in different sizes.',
      },
    },
  },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      <Button {...args} size="icon-xs">
        <Check className="size-3" />
      </Button>
      <Button {...args} size="icon-sm">
        <Check className="size-3.5" />
      </Button>
      <Button {...args} size="icon">
        <Check className="size-4" />
      </Button>
      <Button {...args} size="icon-lg">
        <Check className="size-6" />
      </Button>
    </div>
  ),
}

export const States: Story = {
  args: {
    variant: 'default',
    size: 'default',
  },
  parameters: {
    docs: {
      description: {
        story: 'Different button states including disabled and loading.',
      },
    },
  },
  render: (args) => (
    <div className="flex flex-wrap gap-4">
      <Button {...args}>Active</Button>
      <Button {...args} disabled>
        Disabled
      </Button>
      <Button {...args} isLoading>
        Loading
      </Button>
    </div>
  ),
}

export const WithIcons: Story = {
  args: {
    variant: 'default',
    size: 'default',
  },
  parameters: {
    docs: {
      description: {
        story: 'Buttons with icons in different positions and variants.',
      },
    },
  },
  render: (args) => (
    <div className="flex flex-wrap gap-4">
      <Button {...args} variant="default">
        <Check className="size-4" />
        Confirm
      </Button>
      <Button {...args} variant="outline">
        <X className="size-4" />
        Cancel
      </Button>
      <Button {...args} variant="destructive">
        <Trash2 className="size-4" />
        Delete
      </Button>
      <Button {...args} variant="secondary">
        <Check className="size-4" />
        Save
      </Button>
    </div>
  ),
}

export const AllVariantsWithSizes: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Matrix showing all variants combined with different sizes.',
      },
    },
  },
  render: () => (
    <div className="space-y-6">
      {(['default', 'outline', 'secondary', 'ghost', 'destructive'] as const).map((variant) => (
        <div key={variant} className="space-y-2">
          <h4 className="text-sm font-medium capitalize text-muted-foreground">{variant}</h4>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant={variant} size="xs">
              XS
            </Button>
            <Button variant={variant} size="sm">
              SM
            </Button>
            <Button variant={variant} size="default">
              Default
            </Button>
            <Button variant={variant} size="lg">
              LG
            </Button>
          </div>
        </div>
      ))}
    </div>
  ),
}

export const Playground: Story = {
  args: {
    variant: 'default',
    size: 'default',
    children: 'Default Button',
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive playground to test different button combinations.',
      },
    },
  },
}
