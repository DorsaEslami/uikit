import type { Meta, StoryObj } from "@storybook/react"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "../components/pagination"

const meta: Meta<typeof Pagination> = {
  title: "Components/Pagination",
  component: Pagination,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" size="default" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive size="default">۱</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۲</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۳</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۴</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۵</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" size="default" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
}

export const WithEllipsis: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" size="default" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default" isActive>۱</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۲</PaginationLink>
        </PaginationItem>
        <PaginationEllipsis />
        <PaginationItem>
          <PaginationLink href="#" size="default">۹۹</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۱۰۰</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" size="default" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
}

export const MiddlePage: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" size="default" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۱</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۲</PaginationLink>
        </PaginationItem>
        <PaginationEllipsis />
        <PaginationItem>
          <PaginationLink href="#" size="default" isActive>۵۰</PaginationLink>
        </PaginationItem>
        <PaginationEllipsis />
        <PaginationItem>
          <PaginationLink href="#" size="default">۹۹</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۱۰۰</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" size="default" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="opacity-50">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" size="default" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" size="default" isActive>۱</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" size="default">۲</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" size="default">۳</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" size="default" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  ),
}

export const Compact: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" size="default" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default" isActive>۱</PaginationLink>
        </PaginationItem>
        <PaginationEllipsis />
        <PaginationItem>
          <PaginationLink href="#" size="default">۱۰</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" size="default" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
}

export const CustomStyling: Story = {
  render: () => (
    <div className="space-y-4">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" size="default" className="rounded-full" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" size="default" isActive className="rounded-full bg-primary text-primary-foreground">۱</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" size="default" className="rounded-full">۲</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" size="default" className="rounded-full">۳</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" size="default" className="rounded-full" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>

      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" size="default" className="px-4 py-2" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" size="default" isActive className="px-4 py-2">۱</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" size="default" className="px-4 py-2">۲</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" size="default" className="px-4 py-2">۳</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" size="default" className="px-4 py-2">۴</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" size="default" className="px-4 py-2">۵</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" size="default" className="px-4 py-2" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  ),
}

export const WithPersianNumbers: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" size="default" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۱</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default" isActive>۲</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۳</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۴</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۵</PaginationLink>
        </PaginationItem>
        <PaginationEllipsis />
        <PaginationItem>
          <PaginationLink href="#" size="default">۹۹</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="default">۱۰۰</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" size="default" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
}
