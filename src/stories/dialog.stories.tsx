import type { Meta, StoryObj } from "@storybook/react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/dialog"
import { Button } from "../components/button"

const meta: Meta<typeof Dialog> = {
  title: "Components/Dialog",
  component: Dialog,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        باز کردن دیالوگ
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>آیا مطمئن هستید؟</DialogTitle>
          <DialogDescription>
            این عمل قابل بازگشت نیست. این کار حساب کاربری شما را برای همیشه حذف کرده و داده‌های شما را از سرورهای ما حذف می‌کند.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  ),
}

export const WithFooter: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        دیالوگ با فوتر
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>ذخیره تغییرات</DialogTitle>
          <DialogDescription>
            آیا می‌خواهید تغییرات انجام شده را ذخیره کنید؟
          </DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton>
          <Button>ذخیره تغییرات</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const Confirmation: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive" />}>
        حذف حساب کاربری
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>آیا واقعاً مطمئن هستید؟</DialogTitle>
          <DialogDescription>
            این عمل قابل بازگشت نیست و تمام داده‌های شما برای همیشه حذف خواهد شد.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            انصراف
          </DialogClose>
          <Button variant="destructive">حذف</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const MultipleButtons: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <Dialog>
          <DialogTrigger render={<Button variant="default" />}>
            پیش‌فرض
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>دیالوگ پیش‌فرض</DialogTitle>
              <DialogDescription>این یک دیالوگ ساده است.</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            با فوتر
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>دیالوگ با فوتر</DialogTitle>
              <DialogDescription>این دیالوگ دکمه‌های عملیاتی دارد.</DialogDescription>
            </DialogHeader>
            <DialogFooter showCloseButton>
              <Button>ذخیره تغییرات</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog>
          <DialogTrigger render={<Button variant="destructive" />}>
            خطرناک
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>آیا واقعاً مطمئن هستید؟</DialogTitle>
              <DialogDescription>این عمل قابل بازگشت نیست.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                انصراف
              </DialogClose>
              <Button variant="destructive">حذف</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  ),
}
