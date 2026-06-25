import type { Meta, StoryObj } from "@storybook/react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "../components/select"
import { Button } from "../components/button"
import { Input } from "../components/input"
import { SearchIcon, UserIcon, CalendarIcon, SettingsIcon } from "lucide-react"

const meta: Meta<typeof Select> = {
  title: "Components/Select",
  component: Select,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Select..." />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="orange">Orange</SelectItem>
        <SelectItem value="grape">Grape</SelectItem>
        <SelectItem value="strawberry">Strawberry</SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const WithDefaultValue: Story = {
  render: () => (
    <Select defaultValue="apple">
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Select..." />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="orange">Orange</SelectItem>
        <SelectItem value="grape">Grape</SelectItem>
        <SelectItem value="strawberry">Strawberry</SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const WithGroups: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[250px]">
        <SelectValue placeholder="Select food..." />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="orange">Orange</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          <SelectItem value="carrot">Carrot</SelectItem>
          <SelectItem value="tomato">Tomato</SelectItem>
          <SelectItem value="cucumber">Cucumber</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Proteins</SelectLabel>
          <SelectItem value="chicken">Chicken</SelectItem>
          <SelectItem value="beef">Beef</SelectItem>
          <SelectItem value="fish">Fish</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="space-y-4">
      <Select disabled>
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="Disabled..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="orange">Orange</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="Select..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana" disabled>Banana (disabled)</SelectItem>
          <SelectItem value="orange">Orange</SelectItem>
          <SelectItem value="grape" disabled>Grape (disabled)</SelectItem>
          <SelectItem value="strawberry">Strawberry</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}

export const WithForm: Story = {
  render: () => (
    <div className="space-y-4 w-[300px]">
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium">
          Full Name
        </label>
        <Input id="name" placeholder="Enter your name" />
      </div>
      <div className="space-y-2">
        <label htmlFor="role" className="text-sm font-medium">
          Role
        </label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="user">User</SelectItem>
            <SelectItem value="moderator">Moderator</SelectItem>
            <SelectItem value="guest">Guest</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <label htmlFor="department" className="text-sm font-medium">
          Department
        </label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="engineering">Engineering</SelectItem>
            <SelectItem value="marketing">Marketing</SelectItem>
            <SelectItem value="sales">Sales</SelectItem>
            <SelectItem value="hr">HR</SelectItem>
            <SelectItem value="finance">Finance</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button className="w-full">Submit</Button>
    </div>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[250px]">
        <SelectValue placeholder="Select option..." />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="profile">
          <div className="flex items-center gap-2">
            <UserIcon className="size-4" />
            Profile
          </div>
        </SelectItem>
        <SelectItem value="calendar">
          <div className="flex items-center gap-2">
            <CalendarIcon className="size-4" />
            Calendar
          </div>
        </SelectItem>
        <SelectItem value="settings">
          <div className="flex items-center gap-2">
            <SettingsIcon className="size-4" />
            Settings
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const Searchable: Story = {
  render: () => (
    <div className="space-y-4">
      <Select>
        <SelectTrigger className="w-[300px]">
          <SelectValue placeholder="Search country..." />
        </SelectTrigger>
        <SelectContent>
          <div className="p-2">
            <div className="relative">
              <SearchIcon className="absolute top-2.5 right-2.5 size-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="pr-8"
                type="search"
              />
            </div>
          </div>
          <SelectSeparator />
          <SelectItem value="iran">Iran</SelectItem>
          <SelectItem value="turkey">Turkey</SelectItem>
          <SelectItem value="iraq">Iraq</SelectItem>
          <SelectItem value="afghanistan">Afghanistan</SelectItem>
          <SelectItem value="pakistan">Pakistan</SelectItem>
          <SelectItem value="saudi">Saudi Arabia</SelectItem>
          <SelectItem value="uae">United Arab Emirates</SelectItem>
          <SelectItem value="qatar">Qatar</SelectItem>
          <SelectItem value="kuwait">Kuwait</SelectItem>
          <SelectItem value="oman">Oman</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}

export const MultipleSelects: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Country</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="iran">Iran</SelectItem>
              <SelectItem value="turkey">Turkey</SelectItem>
              <SelectItem value="iraq">Iraq</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">City</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select city" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tehran">Tehran</SelectItem>
              <SelectItem value="istanbul">Istanbul</SelectItem>
              <SelectItem value="baghdad">Baghdad</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Language</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="persian">Persian</SelectItem>
              <SelectItem value="turkish">Turkish</SelectItem>
              <SelectItem value="arabic">Arabic</SelectItem>
              <SelectItem value="english">English</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">Currency</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select currency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="toman">Toman</SelectItem>
              <SelectItem value="lira">Lira</SelectItem>
              <SelectItem value="dinar">Dinar</SelectItem>
              <SelectItem value="dollar">Dollar</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  ),
}

export const LongList: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Select number..." />
      </SelectTrigger>
      <SelectContent className="max-h-60">
        {Array.from({ length: 50 }, (_, i) => (
          <SelectItem key={i + 1} value={String(i + 1)}>
            Option {i + 1}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
}

export const CustomStyling: Story = {
  render: () => (
    <div className="space-y-4">
      <Select>
        <SelectTrigger className="w-[250px] border-primary">
          <SelectValue placeholder="Select with custom style..." />
        </SelectTrigger>
        <SelectContent className="border-primary">
          <SelectItem value="option1">Special Option 1</SelectItem>
          <SelectItem value="option2">Special Option 2</SelectItem>
          <SelectItem value="option3">Special Option 3</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger className="w-[250px] bg-secondary">
          <SelectValue placeholder="Select with background..." />
        </SelectTrigger>
        <SelectContent className="bg-secondary">
          <SelectItem value="option1">Option 1</SelectItem>
          <SelectItem value="option2">Option 2</SelectItem>
          <SelectItem value="option3">Option 3</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}
