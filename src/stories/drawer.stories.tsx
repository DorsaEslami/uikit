import type { Meta, StoryObj } from "@storybook/react"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../components/drawer"
import { Button } from "../components/button"
import { Input } from "../components/input"
import { Textarea } from "../components/textarea"

const meta = {
  title: "Components/Drawer",
  component: Drawer,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">باز کردن کشو</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>ویرایش پروفایل</DrawerTitle>
          <DrawerDescription>
            تغییرات در پروفایل شما در اینجا ذخیره می‌شوند.
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4 pb-4 space-y-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">نام</label>
            <Input id="name" placeholder="نام خود را وارد کنید" />
          </div>
          <div className="space-y-2">
            <label htmlFor="username" className="text-sm font-medium">نام کاربری</label>
            <Input id="username" placeholder="@username" />
          </div>
        </div>
        <DrawerFooter>
          <Button variant="outline">انصراف</Button>
          <Button>ذخیره تغییرات</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

export const Form: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="default">ایجاد وظیفه جدید</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>وظیفه جدید</DrawerTitle>
          <DrawerDescription>
            یک وظیفه جدید برای لیست خود ایجاد کنید.
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4 pb-4 space-y-4">
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium">عنوان وظیفه</label>
            <Input id="title" placeholder="وظیفه خود را وارد کنید" />
          </div>
          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium">توضیحات</label>
            <Textarea
              id="description"
              placeholder="توضیحات وظیفه..."
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="priority" className="text-sm font-medium">اولویت</label>
            <select
              id="priority"
              className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm"
            >
              <option value="low">پایین</option>
              <option value="medium">متوسط</option>
              <option value="high">بالا</option>
            </select>
          </div>
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">انصراف</Button>
          </DrawerClose>
          <Button>ایجاد وظیفه</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

export const WithoutFooter: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="secondary">مشاهده جزئیات</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>جزئیات پروژه</DrawerTitle>
          <DrawerDescription>
            اطلاعات کامل در مورد پروژه انتخاب شده.
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4 pb-4 space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm font-medium">وضعیت:</span>
              <span className="text-sm text-green-600">در حال انجام</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">تاریخ شروع:</span>
              <span className="text-sm">۱۴۰۳/۰۲/۱۵</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">تاریخ پایان:</span>
              <span className="text-sm">۱۴۰۳/۰۴/۲۰</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">تیم:</span>
              <span className="text-sm">توسعه وب</span>
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="notes" className="text-sm font-medium">یادداشت‌ها</label>
            <Textarea
              id="notes"
              placeholder="یادداشت‌های پروژه..."
              defaultValue="پروژه در حال پیشرفت خوبی است. تمام وظایف اصلی تکمیل شده‌اند."
              rows={4}
            />
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  ),
}

