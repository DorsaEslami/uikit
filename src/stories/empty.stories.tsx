import type { Meta, StoryObj } from "@storybook/react"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "../components/empty"
import { FileIcon, SearchIcon, InboxIcon } from "lucide-react"

const meta: Meta<typeof Empty> = {
  title: "Components/Empty",
  component: Empty,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="w-[400px] h-[300px] border-2 border-dashed border-muted-foreground/25 rounded-lg flex items-center justify-center">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <InboxIcon className="size-4" />
          </EmptyMedia>
        </EmptyHeader>
        <EmptyContent>
          <EmptyTitle>هیچ موردی یافت نشد</EmptyTitle>
          <EmptyDescription>
            در حال حاضر هیچ آیتمی برای نمایش وجود ندارد.
          </EmptyDescription>
        </EmptyContent>
      </Empty>
    </div>
  ),
}

export const WithAction: Story = {
  render: () => (
    <div className="w-[400px] h-[300px] border-2 border-dashed border-muted-foreground/25 rounded-lg flex items-center justify-center">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FileIcon className="size-4" />
          </EmptyMedia>
        </EmptyHeader>
        <EmptyContent>
          <EmptyTitle>فایلی وجود ندارد</EmptyTitle>
          <EmptyDescription>
            هنوز هیچ فایلی آپلود نشده است. اولین فایل خود را آپلود کنید.
          </EmptyDescription>
          <button className="mt-4 px-4 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
            آپلود فایل
          </button>
        </EmptyContent>
      </Empty>
    </div>
  ),
}

export const Search: Story = {
  render: () => (
    <div className="w-[400px] h-[300px] border-2 border-dashed border-muted-foreground/25 rounded-lg flex items-center justify-center">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <SearchIcon className="size-4" />
          </EmptyMedia>
        </EmptyHeader>
        <EmptyContent>
          <EmptyTitle>نتیجه‌ای یافت نشد</EmptyTitle>
          <EmptyDescription>
            هیچ نتیجه‌ای برای جستجوی شما یافت نشد. کلمات کلیدی دیگری را امتحان کنید.
          </EmptyDescription>
        </EmptyContent>
      </Empty>
    </div>
  ),
}

export const Minimal: Story = {
  render: () => (
    <div className="w-[350px] h-[200px] border-2 border-dashed border-muted-foreground/25 rounded-lg flex items-center justify-center">
      <Empty>
        <EmptyHeader>
          <EmptyMedia>
            <InboxIcon className="size-8 text-muted-foreground" />
          </EmptyMedia>
        </EmptyHeader>
        <EmptyContent>
          <EmptyDescription className="text-sm">
            لیست خالی است
          </EmptyDescription>
        </EmptyContent>
      </Empty>
    </div>
  ),
}

export const CustomIcon: Story = {
  render: () => (
    <div className="w-[400px] h-[300px] border-2 border-dashed border-muted-foreground/25 rounded-lg flex items-center justify-center">
      <Empty>
        <EmptyHeader>
          <EmptyMedia>
            <div className="size-12 flex items-center justify-center rounded-full bg-muted text-muted-foreground">
              <span className="text-2xl">📁</span>
            </div>
          </EmptyMedia>
        </EmptyHeader>
        <EmptyContent>
          <EmptyTitle>پوشه خالی است</EmptyTitle>
          <EmptyDescription>
            این پوشه در حال حاضر حاوی هیچ فایلی نیست.
          </EmptyDescription>
        </EmptyContent>
      </Empty>
    </div>
  ),
}
