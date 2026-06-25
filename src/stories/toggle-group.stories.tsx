import type { Meta, StoryObj } from "@storybook/react"
import { ToggleGroup, ToggleGroupItem } from "../components/toggle-group"
import {
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  AlignLeftIcon,
  AlignCenterIcon,
  AlignRightIcon,
  AlignJustifyIcon,
  ListIcon,
  ListOrderedIcon,
  IndentDecreaseIcon,
  IndentIncreaseIcon,
  CodeIcon,
  ImageIcon,
  VideoIcon,
  MusicIcon,
  DownloadIcon,
  UploadIcon,
  ShareIcon,
  HeartIcon,
  BookmarkIcon,
  MessageSquareIcon,
  SunIcon,
  MoonIcon,
  MonitorIcon
} from "lucide-react"

const meta: Meta<typeof ToggleGroup> = {
  title: "Components/ToggleGroup",
  component: ToggleGroup,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ToggleGroup type="single" >
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeftIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenterIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRightIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="justify" aria-label="Align justify">
        <AlignJustifyIcon className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const MultipleSelection: Story = {
  render: () => (
    <ToggleGroup type="multiple" defaultValue={["bold", "italic"] as readonly string[]}>
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <BoldIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <ItalicIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Toggle underline">
        <UnderlineIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="code" aria-label="Toggle code">
        <CodeIcon className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const WithText: Story = {
  render: () => (
    <ToggleGroup type="single" >
      <ToggleGroupItem value="small">کوچک</ToggleGroupItem>
      <ToggleGroupItem value="medium">متوسط</ToggleGroupItem>
      <ToggleGroupItem value="large">بزرگ</ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const TextFormatting: Story = {
  render: () => (
    <ToggleGroup type="multiple" defaultValue={["bold"] as readonly string[]}>
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <BoldIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <ItalicIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Toggle underline">
        <UnderlineIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="strikethrough" aria-label="Toggle strikethrough">
        <UnderlineIcon className="size-4 rotate-45" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const Alignment: Story = {
  render: () => (
    <ToggleGroup type="single" >
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeftIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenterIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRightIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="justify" aria-label="Align justify">
        <AlignJustifyIcon className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const ListOptions: Story = {
  render: () => (
    <ToggleGroup type="single" >
      <ToggleGroupItem value="bullets" aria-label="Bulleted list">
        <ListIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="numbered" aria-label="Numbered list">
        <ListOrderedIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="indent-decrease" aria-label="Decrease indent">
        <IndentDecreaseIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="indent-increase" aria-label="Increase indent">
        <IndentIncreaseIcon className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const MediaTypes: Story = {
  render: () => (
    <ToggleGroup type="single" >
      <ToggleGroupItem value="text" aria-label="Text">
        متن
      </ToggleGroupItem>
      <ToggleGroupItem value="image" aria-label="Image">
        <ImageIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="video" aria-label="Video">
        <VideoIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="audio" aria-label="Audio">
        <MusicIcon className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const Variants: Story = {
  render: () => (
    <div className="space-y-4">
      <ToggleGroup type="single" variant="outline">
        <ToggleGroupItem value="outline">بیرون‌خطی</ToggleGroupItem>
        <ToggleGroupItem value="filled">پرشده</ToggleGroupItem>
        <ToggleGroupItem value="ghost">شبح</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" variant="default">
        <ToggleGroupItem value="outline">بیرون‌خطی</ToggleGroupItem>
        <ToggleGroupItem value="filled">پرشده</ToggleGroupItem>
        <ToggleGroupItem value="ghost">شبح</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <ToggleGroup type="single" size="sm">
        <ToggleGroupItem value="small">کوچک</ToggleGroupItem>
        <ToggleGroupItem value="medium">متوسط</ToggleGroupItem>
        <ToggleGroupItem value="large">بزرگ</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" size="default">
        <ToggleGroupItem value="small">کوچک</ToggleGroupItem>
        <ToggleGroupItem value="medium">متوسط</ToggleGroupItem>
        <ToggleGroupItem value="large">بزرگ</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" size="lg">
        <ToggleGroupItem value="small">کوچک</ToggleGroupItem>
        <ToggleGroupItem value="medium">متوسط</ToggleGroupItem>
        <ToggleGroupItem value="large">بزرگ</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <ToggleGroup type="single" orientation="vertical">
      <ToggleGroupItem value="top" aria-label="Align top">
        بالا
      </ToggleGroupItem>
      <ToggleGroupItem value="middle" aria-label="Align middle">
        وسط
      </ToggleGroupItem>
      <ToggleGroupItem value="bottom" aria-label="Align bottom">
        پایین
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const Toolbar: Story = {
  render: () => (
    <div className="rounded-lg border p-2">
      <div className="flex gap-1">
        <div className="border-r pl-2 pr-1">
          <ToggleGroup type="multiple" defaultValue={["bold"] as readonly string[]} size="sm">
            <ToggleGroupItem value="bold" aria-label="Toggle bold">
              <BoldIcon className="size-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Toggle italic">
              <ItalicIcon className="size-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="underline" aria-label="Toggle underline">
              <UnderlineIcon className="size-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div className="border-r pl-2 pr-1">
          <ToggleGroup type="single" size="sm">
            <ToggleGroupItem value="left" aria-label="Align left">
              <AlignLeftIcon className="size-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="center" aria-label="Align center">
              <AlignCenterIcon className="size-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="Align right">
              <AlignRightIcon className="size-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div className="pl-2">
          <ToggleGroup type="single" size="sm">
            <ToggleGroupItem value="bullets" aria-label="Bulleted list">
              <ListIcon className="size-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="numbered" aria-label="Numbered list">
              <ListOrderedIcon className="size-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
    </div>
  ),
}

export const Actions: Story = {
  render: () => (
    <ToggleGroup type="multiple" defaultValue={["download"] as readonly string[]}>
      <ToggleGroupItem value="download" aria-label="Download">
        <DownloadIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="upload" aria-label="Upload">
        <UploadIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="share" aria-label="Share">
        <ShareIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="bookmark" aria-label="Bookmark">
        <BookmarkIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="heart" aria-label="Like">
        <HeartIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="comment" aria-label="Comment">
        <MessageSquareIcon className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const ViewOptions: Story = {
  render: () => (
    <ToggleGroup type="single" >
      <ToggleGroupItem value="grid" aria-label="Grid view">
        <div className="grid grid-cols-2 gap-0.5">
          <div className="size-1 bg-current"></div>
          <div className="size-1 bg-current"></div>
          <div className="size-1 bg-current"></div>
          <div className="size-1 bg-current"></div>
        </div>
      </ToggleGroupItem>
      <ToggleGroupItem value="list" aria-label="List view">
        <div className="space-y-0.5">
          <div className="h-0.5 w-3 bg-current"></div>
          <div className="h-0.5 w-3 bg-current"></div>
          <div className="h-0.5 w-3 bg-current"></div>
        </div>
      </ToggleGroupItem>
      <ToggleGroupItem value="table" aria-label="Table view">
        <div className="grid grid-cols-3 gap-0.5">
          <div className="size-1 bg-current"></div>
          <div className="size-1 bg-current"></div>
          <div className="size-1 bg-current"></div>
          <div className="size-1 bg-current"></div>
          <div className="size-1 bg-current"></div>
          <div className="size-1 bg-current"></div>
        </div>
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const Theme: Story = {
  render: () => (
    <ToggleGroup type="single" >
      <ToggleGroupItem value="light" aria-label="Light theme">
        <SunIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="dark" aria-label="Dark theme">
        <MoonIcon className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="system" aria-label="System theme">
        <MonitorIcon className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const CustomSpacing: Story = {
  render: () => (
    <div className="space-y-4">
      <ToggleGroup type="single" spacing={0}>
        <ToggleGroupItem value="one">۱</ToggleGroupItem>
        <ToggleGroupItem value="two">۲</ToggleGroupItem>
        <ToggleGroupItem value="three">۳</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" spacing={4}>
        <ToggleGroupItem value="one">۱</ToggleGroupItem>
        <ToggleGroupItem value="two">۲</ToggleGroupItem>
        <ToggleGroupItem value="three">۳</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" spacing={8}>
        <ToggleGroupItem value="one">۱</ToggleGroupItem>
        <ToggleGroupItem value="two">۲</ToggleGroupItem>
        <ToggleGroupItem value="three">۳</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
}
