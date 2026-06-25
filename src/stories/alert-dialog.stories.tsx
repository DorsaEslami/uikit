import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import { Button } from '../components/button'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../components/alert-dialog'
import { AlertTriangle, CheckCircle, Info, } from 'lucide-react'

type AlertDialogProps = ComponentProps<typeof AlertDialog>

const meta: Meta<AlertDialogProps> = {
  title: 'Components/AlertDialog',
  component: AlertDialog,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl p-6">
        <Story />
      </div>
    ),
  ],
}

export default meta

type Story = StoryObj<AlertDialogProps>

export const Default: Story = {
  args: {},
  render: (_args) => (
    <div className="space-y-8">
      {/* Basic AlertDialog */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">کادر هشدار پایه</h3>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="default">نمایش کادر هشدار</Button>} />
          <AlertDialogContent size="default">
            <AlertDialogHeader>
              <AlertDialogTitle>آیا مطمئن هستید؟</AlertDialogTitle>
              <AlertDialogDescription>
                این عملیات قابل بازگشت نیست. این اقدام به طور دائمی داده‌های شما را از سرورهای ما حذف خواهد کرد.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>لغو</AlertDialogCancel>
              <AlertDialogAction>ادامه</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* AlertDialog with Media */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">کادر هشدار با مدیا</h3>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive">حذف حساب کاربری</Button>} />
          <AlertDialogContent size="default">
            <AlertDialogHeader>
              <AlertDialogMedia>
                <AlertTriangle className="size-6 text-destructive" />
              </AlertDialogMedia>
              <AlertDialogTitle>حذف حساب کاربری</AlertDialogTitle>
              <AlertDialogDescription>
                آیا واقعاً می‌خواهید حساب کاربری خود را حذف کنید؟ تمام داده‌های شما به طور دائمی حذف خواهد شد و این عملیات قابل بازگشت نیست.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel variant="outline">انصراف</AlertDialogCancel>
              <AlertDialogAction variant="destructive">حذف حساب</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Small AlertDialog */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">کادر هشدار کوچک</h3>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="outline">تایید خروج</Button>} />
          <AlertDialogContent size="sm">
            <AlertDialogHeader>
              <AlertDialogTitle>خروج از سیستم</AlertDialogTitle>
              <AlertDialogDescription>
                آیا می‌خواهید از سیستم خارج شوید؟
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel variant="ghost">خیر</AlertDialogCancel>
              <AlertDialogAction>بله، خارج شو</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Success AlertDialog */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">کادر هشدار موفقیت</h3>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="secondary">ذخیره تغییرات</Button>} />
          <AlertDialogContent size="default">
            <AlertDialogHeader>
              <AlertDialogMedia>
                <CheckCircle className="size-6 text-green-600" />
              </AlertDialogMedia>
              <AlertDialogTitle>تغییرات ذخیره شد</AlertDialogTitle>
              <AlertDialogDescription>
                تغییرات شما با موفقیت ذخیره شد و اکنون در سیستم اعمال می‌باشد.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogAction>باشه</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Warning AlertDialog */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">کادر هشدار اخطار</h3>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="outline">ویرایش حساس</Button>} />
          <AlertDialogContent size="default">
            <AlertDialogHeader>
              <AlertDialogMedia>
                <AlertTriangle className="size-6 text-yellow-600" />
              </AlertDialogMedia>
              <AlertDialogTitle>ویرایش حساس</AlertDialogTitle>
              <AlertDialogDescription>
                شما در حال ویرایش یک بخش حساس هستید. لطفاً از صحت اطلاعات وارد شده مطمئن شوید، زیرا تغییرات ممکن است بر سایر بخش‌های سیستم تأثیر بگذارد.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel variant="ghost">لغو</AlertDialogCancel>
              <AlertDialogAction>ادامه ویرایش</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Info AlertDialog */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">کادر هشدار اطلاعاتی</h3>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="ghost">راهنما</Button>} />
          <AlertDialogContent size="default">
            <AlertDialogHeader>
              <AlertDialogMedia>
                <Info className="size-6 text-blue-600" />
              </AlertDialogMedia>
              <AlertDialogTitle>راهنمای استفاده</AlertDialogTitle>
              <AlertDialogDescription>
                این سیستم به شما امکان مدیریت کامل داده‌های خود را می‌دهد. می‌توانید اطلاعات شخصی، تنظیمات و ترجیحات خود را به راحتی ویرایش کنید. برای اطلاعات بیشتر، به بخش راهنما مراجعه نمایید.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogAction>متوجه شدم</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Custom Actions */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">عملیات سفارشی</h3>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="outline">ارسال گزارش</Button>} />
          <AlertDialogContent size="default">
            <AlertDialogHeader>
              <AlertDialogTitle>ارسال گزارش خطا</AlertDialogTitle>
              <AlertDialogDescription>
                آیا می‌خواهید گزارش خطای فعلی را به تیم پشتیبانی ارسال کنید؟ این کار به ما در بهبود خدمات کمک می‌کند.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel variant="ghost">بعداً</AlertDialogCancel>
              <AlertDialogCancel variant="outline">ذخیره به صورت پیش‌نویس</AlertDialogCancel>
              <AlertDialogAction>ارسال گزارش</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  ),
}
