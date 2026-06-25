import type { Meta, StoryObj } from "@storybook/react"
import { useState } from "react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/sheet"
import { Button } from "../components/button"
import { Input } from "../components/input"
import { Separator } from "../components/separator"
import {
  MenuIcon,
  PlusIcon,
  EditIcon,
  TrashIcon,
  SaveIcon,
  XIcon,
  UserIcon,
  SettingsIcon,
  LogOutIcon,
  DownloadIcon,
  UploadIcon,
} from "lucide-react"

const meta: Meta<typeof Sheet> = {
  title: "Components/Sheet",
  component: Sheet,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger>
        <Button variant="outline">
          <MenuIcon className="mr-2 size-4" />
          Open Sheet
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit Profile</SheetTitle>
          <SheetDescription>
            Edit your profile information here. Click save to apply changes.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="name" className="text-right">
              Name
            </label>
            <Input id="name" value="Ali Rezaei" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="username" className="text-right">
              Username
            </label>
            <Input id="username" value="@alirezaei" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="email" className="text-right">
              Email
            </label>
            <Input id="email" value="ali@example.com" className="col-span-3" />
          </div>
        </div>
        <SheetHeader>
          <Button type="submit">
            <SaveIcon className="mr-2 size-4" />
            Save Changes
          </Button>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
}

export const Side: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      <Sheet>
        <SheetTrigger>
          <Button variant="outline">Right Side</Button>
        </SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Right Side Sheet</SheetTitle>
            <SheetDescription>
              This sheet opens from the right side of the page.
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6">
            <p className="text-muted-foreground">
              Sheet content goes here.
            </p>
          </div>
        </SheetContent>
      </Sheet>
      <Sheet>
        <SheetTrigger>
          <Button variant="outline">Left Side</Button>
        </SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Left Side Sheet</SheetTitle>
            <SheetDescription>
              This sheet opens from the left side of the page.
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6">
            <p className="text-muted-foreground">
              Sheet content goes here.
            </p>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  ),
}

export const Top: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger>
        <Button variant="outline">Open from Top</Button>
      </SheetTrigger>
      <SheetContent side="top">
        <SheetHeader>
          <SheetTitle>Sheet from Top</SheetTitle>
          <SheetDescription>
            This sheet opens from the top of the page.
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6">
          <p className="text-muted-foreground">
            محتوای شیت در اینجا قرار می‌گیرد.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  ),
}

export const Bottom: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger>
        <Button variant="outline">Open from Bottom</Button>
      </SheetTrigger>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Sheet from Bottom</SheetTitle>
          <SheetDescription>
            This sheet opens from the bottom of the page.
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6">
          <p className="text-muted-foreground">
            محتوای شیت در اینجا قرار می‌گیرد.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  ),
}

export const WithForm: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger>
        <Button>
          <PlusIcon className="mr-2 size-4" />
          Add Product
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>New Product</SheetTitle>
          <SheetDescription>
            Enter new product information here.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="product-name" className="text-right">
              Product Name
            </label>
            <Input id="product-name" placeholder="Product name" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="price" className="text-right">
              Price
            </label>
            <Input id="price" type="number" placeholder="0" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="category" className="text-right">
              Category
            </label>
            <Input id="category" placeholder="Category" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="description" className="text-right">
              Description
            </label>
            <Input id="description" placeholder="Product description" className="col-span-3" />
          </div>
        </div>
        <div className="flex justify-between">
          <Button variant="outline">
            <XIcon className="mr-2 size-4" />
            Cancel
          </Button>
          <Button>
            <SaveIcon className="mr-2 size-4" />
            Save Product
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  ),
}

export const WithActions: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger>
        <Button variant="outline">
          <SettingsIcon className="mr-2 size-4" />
          Settings
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>App Settings</SheetTitle>
          <SheetDescription>
            Manage your app settings here.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <h4 className="font-medium">Account</h4>
            <div className="space-y-2 pl-4">
              <Button variant="ghost" className="w-full justify-start">
                <UserIcon className="mr-2 size-4" />
                Profile
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <EditIcon className="mr-2 size-4" />
                Edit Info
              </Button>
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <h4 className="font-medium">Data</h4>
            <div className="space-y-2 pl-4">
              <Button variant="ghost" className="w-full justify-start">
                <DownloadIcon className="mr-2 size-4" />
                Download Data
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <UploadIcon className="mr-2 size-4" />
                Upload Data
              </Button>
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <h4 className="font-medium">Dangerous</h4>
            <div className="space-y-2 pl-4">
              <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
                <TrashIcon className="mr-2 size-4" />
                Delete Account
              </Button>
              <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
                <LogOutIcon className="mr-2 size-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  ),
}

function ControlledSheetExample() {
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-4">
      <Button onClick={() => setOpen(true)}>Open Controlled Sheet</Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Controlled Sheet</SheetTitle>
            <SheetDescription>
              This sheet is controlled using state.
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4">
            <p className="text-muted-foreground">
              Current state: {open ? "Open" : "Closed"}
            </p>
            <Button onClick={() => setOpen(false)}>
              Close Sheet
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export const Controlled: Story = {
  render: () => <ControlledSheetExample />,
}

export const CustomSize: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger>
        <Button variant="outline">Custom Sheet</Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px]">
        <SheetHeader>
          <SheetTitle>Sheet with Custom Size</SheetTitle>
          <SheetDescription>
            This sheet has a custom size.
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6">
          <div className="grid gap-4">
            <div className="h-20 bg-muted rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground">Larger content</span>
            </div>
            <div className="h-20 bg-muted rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground">More space for content</span>
            </div>
            <div className="h-20 bg-muted rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground">Suitable for large forms</span>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  ),
}
