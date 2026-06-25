import type { Meta, StoryObj } from '@storybook/react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '../components/input-group'
import Icon from '../components/icon'

const meta = {
  title: 'Components/InputGroup',
  component: InputGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof InputGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <InputGroup className="w-80">
      <InputGroupAddon align="inline-start">
        <Icon iconName="search_24_regular" />
      </InputGroupAddon>
      <InputGroupInput placeholder="جستجو کنید..." />
    </InputGroup>
  ),
}

export const WithButton: Story = {
  render: () => (
    <InputGroup className="w-80">
      <InputGroupInput placeholder="ایمیل خود را وارد کنید" type="email" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="xs">ارسال</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
}

export const WithText: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="example.com" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="قیمت" type="number" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>تومان</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <Icon iconName="search_24_regular" />
        </InputGroupAddon>
        <InputGroupInput placeholder="جستجو" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <Icon iconName="person_24_regular" />
        </InputGroupAddon>
        <InputGroupInput placeholder="نام کاربری" type="text" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="رمز عبور" type="password" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" variant="ghost">
            <Icon iconName="copy_24_regular" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
}

export const BlockAlign: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <InputGroup>
        <InputGroupAddon align="block-start">
          <InputGroupText>نام کامل</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="نام خود را وارد کنید" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="توضیحات" />
        <InputGroupAddon align="block-end">
          <InputGroupText>حداکثر 500 کاراکتر</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <Icon iconName="search_24_regular" />
        </InputGroupAddon>
        <InputGroupInput placeholder="Normal" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <Icon iconName="search_24_regular" />
        </InputGroupAddon>
        <InputGroupInput placeholder="Disabled" disabled />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <Icon iconName="search_24_regular" />
        </InputGroupAddon>
        <InputGroupInput placeholder="Invalid" aria-invalid />
      </InputGroup>
    </div>
  ),
}
