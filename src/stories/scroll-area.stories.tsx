import type { Meta, StoryObj } from "@storybook/react"
import { ScrollArea } from "../components/scroll-area"
import { Card } from "../components/card"
import { Button } from "../components/button"
import { Separator } from "../components/separator"

const meta: Meta<typeof ScrollArea> = {
  title: "Components/ScrollArea",
  component: ScrollArea,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-[350px] h-[200px]">
      <ScrollArea className="h-[200px] w-[350px] rounded-md border p-4">
        <div className="space-y-4">
          <h4 className="font-medium leading-none">اطلاعات کاربر</h4>
          <p className="text-sm text-muted-foreground">
            این یک نمونه از محتوای قابل اسکرول است. می‌توانید از این کامپوننت برای نمایش محتوای طولانی در فضای محدود استفاده کنید.
          </p>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                دکمه ۱
              </Button>
              <Button variant="outline" size="sm">
                دکمه ۲
              </Button>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                دکمه ۳
              </Button>
              <Button variant="outline" size="sm">
                دکمه ۴
              </Button>
            </div>
          </div>
          <Separator />
          <div className="space-y-4">
            {Array.from({ length: 50 }).map((_, i) => (
              <div key={i} className="text-sm">
                <span className="font-medium">مورد {i + 1}:</span> این یک متن نمونه برای نمایش محتوای طولانی است.
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>
    </Card>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <Card className="w-[350px]">
      <ScrollArea className="h-[100px] w-[350px] rounded-md border p-4">
        <div className="flex w-max space-x-4 pb-4">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="w-[150px] h-[80px] rounded-md bg-muted flex items-center justify-center text-sm">
              کارت {i + 1}
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  ),
}

export const BothDirections: Story = {
  render: () => (
    <Card className="w-[400px]">
      <ScrollArea className="h-[300px] w-[400px] rounded-md border p-4">
        <div className="space-y-4">
          <h4 className="font-medium leading-none">اسکرول در هر دو جهت</h4>
          <p className="text-sm text-muted-foreground">
            این نمونه اسکرول هم افقی و هم عمودی دارد.
          </p>
          <div className="grid grid-cols-3 gap-2 min-w-[500px]">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="w-[150px] h-[60px] rounded-md bg-muted flex items-center justify-center text-xs">
                آیتم {i + 1}
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>
    </Card>
  ),
}

export const CustomScrollbar: Story = {
  render: () => (
    <Card className="w-[350px]">
      <ScrollArea className="h-[200px] w-[350px] rounded-md border p-4">
        <div className="space-y-4">
          <h4 className="font-medium leading-none">اسکرول‌بار سفارشی</h4>
          <p className="text-sm text-muted-foreground">
            این نمونه با اسکرول‌بار سفارشی نمایش داده می‌شود.
          </p>
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="text-sm p-2 rounded border">
              <span className="font-medium">مورد {i + 1}:</span> محتوای نمونه برای نمایش اسکرول‌بار سفارشی.
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  ),
}

export const WithImages: Story = {
  render: () => (
    <Card className="w-[350px]">
      <ScrollArea className="h-[300px] w-[350px] rounded-md border p-4">
        <div className="space-y-4">
          <h4 className="font-medium leading-none">گالری تصاویر</h4>
          <p className="text-sm text-muted-foreground">
            گالری تصاویر با قابلیت اسکرول عمودی
          </p>
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-md bg-muted flex items-center justify-center text-sm">
                تصویر {i + 1}
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>
    </Card>
  ),
}

export const CodeExample: Story = {
  render: () => (
    <Card className="w-[500px]">
      <ScrollArea className="h-[250px] w-[500px] rounded-md border p-4">
        <pre className="text-sm">
          <code>{`// نمونه کد طولانی
function exampleFunction() {
  const data = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: \`آیتم \${i + 1}\`,
    value: Math.random() * 100,
    timestamp: new Date().toISOString()
  }));
  
  return data.map(item => ({
    ...item,
    processed: true,
    category: item.value > 50 ? 'بالا' : 'پایین'
  }));
}

// کامنت‌های بیشتر
const config = {
  apiUrl: 'https://api.example.com',
  timeout: 5000,
  retries: 3,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer token'
  }
};

// حلقه‌های تکرار
for (let i = 0; i < 50; i++) {
  console.log(\`تکرار \${i + 1}\`);
  // محاسبات پیچیده
  const result = Math.pow(i, 2) + Math.sqrt(i);
  console.log(\`نتیجه: \${result}\`);
}`}</code>
        </pre>
      </ScrollArea>
    </Card>
  ),
}

export const NestedScrollAreas: Story = {
  render: () => (
    <Card className="w-[400px]">
      <ScrollArea className="h-[300px] w-[400px] rounded-md border p-4">
        <div className="space-y-4">
          <h4 className="font-medium leading-none">اسکرول‌آرایه‌های تودرتو</h4>
          <p className="text-sm text-muted-foreground">
            اسکرول‌آرایه‌های تودرتو برای نمایش ساختارهای پیچیده
          </p>

          {Array.from({ length: 5 }).map((_, outerIndex) => (
            <div key={outerIndex} className="space-y-2">
              <h5 className="font-medium text-sm">بخش {outerIndex + 1}</h5>
              <ScrollArea className="h-[100px] w-full rounded-md border p-2">
                <div className="space-y-1">
                  {Array.from({ length: 20 }).map((_, innerIndex) => (
                    <div key={innerIndex} className="text-xs p-1 rounded bg-muted">
                      آیتم داخلی {innerIndex + 1} از بخش {outerIndex + 1}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  ),
}
