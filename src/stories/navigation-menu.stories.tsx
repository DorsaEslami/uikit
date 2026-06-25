import type { Meta, StoryObj } from "@storybook/react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../components/navigation-menu"
import { Button } from "../components/button"
import {
  FileTextIcon,
  EditIcon,
  CopyIcon,
  UploadIcon,
  SettingsIcon,
  KeyboardIcon,
  CalendarIcon,
  UsersIcon,
  CreditCardIcon,
  PackageIcon,
  ShoppingCartIcon,
} from "lucide-react"

const meta: Meta<typeof NavigationMenu> = {
  title: "Components/NavigationMenu",
  component: NavigationMenu,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>File</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-3 p-4 w-[400px]">
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <FileTextIcon className="size-4" />
                <div>
                  <div className="font-medium">New File</div>
                  <div className="text-sm text-muted-foreground">Create new file</div>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <EditIcon className="size-4" />
                <div>
                  <div className="font-medium">Edit</div>
                  <div className="text-sm text-muted-foreground">Edit current file</div>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <CopyIcon className="size-4" />
                <div>
                  <div className="font-medium">Copy</div>
                  <div className="text-sm text-muted-foreground">Copy file</div>
                </div>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Tools</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-3 p-4 w-[400px]">
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <SettingsIcon className="size-4" />
                <div>
                  <div className="font-medium">Settings</div>
                  <div className="text-sm text-muted-foreground">App settings</div>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <KeyboardIcon className="size-4" />
                <div>
                  <div className="font-medium">Shortcuts</div>
                  <div className="text-sm text-muted-foreground">Keyboard shortcuts</div>
                </div>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-active:bg-accent/50">
            About Us
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-active:bg-accent/50">
            Contact
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="flex items-center gap-2">
            <PackageIcon className="size-4" />
            Products
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-3 p-4 w-[400px]">
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <ShoppingCartIcon className="size-4" />
                <div>
                  <div className="font-medium">Shopping Cart</div>
                  <div className="text-sm text-muted-foreground">View cart</div>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <CreditCardIcon className="size-4" />
                <div>
                  <div className="font-medium">Payment</div>
                  <div className="text-sm text-muted-foreground">Complete purchase</div>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <PackageIcon className="size-4" />
                <div>
                  <div className="font-medium">Orders</div>
                  <div className="text-sm text-muted-foreground">Order history</div>
                </div>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="flex items-center gap-2">
            <UsersIcon className="size-4" />
            Customers
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-3 p-4 w-[400px]">
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <UsersIcon className="size-4" />
                <div>
                  <div className="font-medium">Customer List</div>
                  <div className="text-sm text-muted-foreground">View all customers</div>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <CalendarIcon className="size-4" />
                <div>
                  <div className="font-medium">Appointments</div>
                  <div className="text-sm text-muted-foreground">Manage appointments</div>
                </div>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
}

export const CenterAligned: Story = {
  render: () => (
    <NavigationMenu align="center">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Home</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-3 p-4 w-[400px]">
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <FileTextIcon className="size-4" />
                <div>
                  <div className="font-medium">Dashboard</div>
                  <div className="text-sm text-muted-foreground">Overview</div>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <CalendarIcon className="size-4" />
                <div>
                  <div className="font-medium">Calendar</div>
                  <div className="text-sm text-muted-foreground">Events</div>
                </div>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-3 p-4 w-[400px]">
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <PackageIcon className="size-4" />
                <div>
                  <div className="font-medium">All Products</div>
                  <div className="text-sm text-muted-foreground">View all</div>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                <ShoppingCartIcon className="size-4" />
                <div>
                  <div className="font-medium">Best Sellers</div>
                  <div className="text-sm text-muted-foreground">Popular products</div>
                </div>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-active:bg-accent/50">
            About Us
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
}

export const WithActions: Story = {
  render: () => (
    <div className="flex items-center justify-between w-full max-w-4xl">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>File</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-3 p-4 w-[400px]">
                <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                  <FileTextIcon className="size-4" />
                  <div>
                    <div className="font-medium">New File</div>
                    <div className="text-sm text-muted-foreground">Create new file</div>
                  </div>
                </NavigationMenuLink>
                <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                  <UploadIcon className="size-4" />
                  <div>
                    <div className="font-medium">Upload</div>
                    <div className="text-sm text-muted-foreground">Upload file</div>
                  </div>
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Edit</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-3 p-4 w-[400px]">
                <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                  <EditIcon className="size-4" />
                  <div>
                    <div className="font-medium">Edit</div>
                    <div className="text-sm text-muted-foreground">Edit file</div>
                  </div>
                </NavigationMenuLink>
                <NavigationMenuLink className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
                  <CopyIcon className="size-4" />
                  <div>
                    <div className="font-medium">Copy</div>
                    <div className="text-sm text-muted-foreground">Copy file</div>
                  </div>
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          Login
        </Button>
        <Button size="sm">
          Sign Up
        </Button>
      </div>
    </div>
  ),
}
