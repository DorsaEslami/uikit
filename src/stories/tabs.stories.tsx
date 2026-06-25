import type { Meta, StoryObj } from "@storybook/react"
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "../components/tabs"

const meta: Meta<typeof Tabs> = {
  title: "Components/Tabs",
  component: Tabs,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="w-[400px]">
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Manage your account information here.
            </p>
            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <div className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <div className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm" />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="password">
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Change your password for better security.
            </p>
            <div className="space-y-2">
              <label className="text-sm font-medium">Current Password</label>
              <input className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm" type="password" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">New Password</label>
              <input className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm" type="password" />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="settings">
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Manage app settings and preferences.
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Notifications</label>
                <div className="h-4 w-8 rounded-full bg-muted" />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Dark Mode</label>
                <div className="h-4 w-8 rounded-full bg-muted" />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Language</label>
                <div className="h-8 w-24 rounded-md border border-input bg-transparent px-3 text-sm" />
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  ),
}

export const LineVariant: Story = {
  render: () => (
    <div className="w-[400px]">
      <Tabs defaultValue="overview">
        <TabsList variant="line">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Overview of performance and current status.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border p-3">
                <p className="text-sm font-medium">Visitors</p>
                <p className="text-2xl font-bold">1,234</p>
              </div>
              <div className="rounded-lg border p-3">
                <p className="text-sm font-medium">Revenue</p>
                <p className="text-2xl font-bold">56,789</p>
              </div>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="analytics">
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Detailed analysis of user behavior and performance.
            </p>
            <div className="h-32 rounded-lg border border-dashed border-muted-foreground/25 flex items-center justify-center">
              <p className="text-sm text-muted-foreground">Analytics Chart</p>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="reports">
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Periodic reports and statistical analysis.
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-lg border p-3">
                <span className="text-sm">Monthly Report</span>
                <span className="text-xs text-muted-foreground">2 days ago</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border p-3">
                <span className="text-sm">Weekly Report</span>
                <span className="text-xs text-muted-foreground">5 days ago</span>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="w-[500px]">
      <Tabs defaultValue="profile" orientation="vertical">
        <div className="flex gap-6">
          <TabsList>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
          </TabsList>
          <div className="flex-1">
            <TabsContent value="profile">
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Manage your personal information and profile.
                </p>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <div className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Bio</label>
                    <div className="h-20 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm resize-none" />
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="security">
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Security and privacy settings for your account.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Two-Factor Authentication</label>
                    <div className="h-4 w-8 rounded-full bg-muted" />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Login Notifications</label>
                    <div className="h-4 w-8 rounded-full bg-muted" />
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="notifications">
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Manage how you receive notifications.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Email</label>
                    <div className="h-4 w-8 rounded-full bg-muted" />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">SMS</label>
                    <div className="h-4 w-8 rounded-full bg-muted" />
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="appearance">
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Customize the app's appearance and theme.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Dark Mode</label>
                    <div className="h-4 w-8 rounded-full bg-muted" />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Large Font</label>
                    <div className="h-4 w-8 rounded-full bg-muted" />
                  </div>
                </div>
              </div>
            </TabsContent>
          </div>
        </div>
      </Tabs>
    </div>
  ),
}
