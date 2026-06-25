import type { Meta, StoryObj } from "@storybook/react"
import { Icon } from "../components/icon"

const meta: Meta<typeof Icon> = {
  title: "Components/Icon",
  component: Icon,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <Icon iconName="home_24_regular" />,
}

export const DifferentIcons: Story = {
  render: () => (
    <div className="flex gap-4">
      <Icon iconName="home_24_regular" />
      <Icon iconName="person_24_regular" />
      <Icon iconName="options_24_filled" />
      <Icon iconName="search_24_regular" />
      <Icon iconName="heart_24_regular" />
    </div>
  ),
}

export const DifferentSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Icon iconName="home_24_regular" size="16" />
      <Icon iconName="home_24_regular" size="20" />
      <Icon iconName="home_24_regular" size="24" />
      <Icon iconName="home_24_regular" size="32" />
      <Icon iconName="home_24_regular" size="48" />
    </div>
  ),
}

export const WithRotations: Story = {
  render: () => (
    <div className="flex gap-4">
      <Icon iconName="arrow_right_24_regular" rotation={0} />
      <Icon iconName="arrow_right_24_regular" rotation={45} />
      <Icon iconName="arrow_right_24_regular" rotation={90} />
      <Icon iconName="arrow_right_24_regular" rotation={180} />
    </div>
  ),
}

export const WithClasses: Story = {
  render: () => (
    <div className="flex gap-4">
      <Icon iconName="heart_24_regular" className="text-red-500" />
      <Icon iconName="star_24_filled" className="text-yellow-500" />
      <Icon iconName="checkmark_24_filled" className="text-green-500" />
      <Icon iconName="warning_24_filled" className="text-orange-500" />
    </div>
  ),
}

export const Clickable: Story = {
  render: () => (
    <div className="flex gap-4">
      <Icon
        iconName="arrow_download_24_regular"
        className="text-blue-500 cursor-pointer hover:text-blue-700"
        onClick={() => console.log('Download clicked')}
      />
      <Icon
        iconName="send_24_filled"
        className="text-green-500 cursor-pointer hover:text-green-700"
        onClick={() => console.log('Share clicked')}
      />
      <Icon
        iconName="delete_24_regular"
        className="text-red-500 cursor-pointer hover:text-red-700"
        onClick={() => console.log('Delete clicked')}
      />
    </div>
  ),
}

export const WithId: Story = {
  render: () => <Icon iconName="options_24_filled" id="settings-icon" />,
}
