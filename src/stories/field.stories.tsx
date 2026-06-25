import type { Meta, StoryObj } from "@storybook/react"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldContent,
} from "../components/field"
import { Input } from "../components/input"
import { Textarea } from "../components/textarea"
import { Checkbox } from "../components/checkbox"

const meta: Meta<typeof Field> = {
  title: "Components/Field",
  component: Field,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Field>
        <FieldLabel>نام کاربری</FieldLabel>
        <FieldContent>
          <Input placeholder="نام کاربری خود را وارد کنید" />
        </FieldContent>
        <FieldDescription>
          این نام برای نمایش در پروفایل شما استفاده می‌شود.
        </FieldDescription>
      </Field>

      <Field>
        <FieldLabel>ایمیل</FieldLabel>
        <FieldContent>
          <Input type="email" placeholder="example@email.com" />
        </FieldContent>
        <FieldError>ایمیل معتبر وارد کنید</FieldError>
      </Field>
    </div>
  ),
}

export const WithTextarea: Story = {
  render: () => (
    <div className="w-[350px]">
      <Field>
        <FieldLabel>توضیحات پروژه</FieldLabel>
        <FieldContent>
          <Textarea
            placeholder="توضیحات پروژه خود را اینجا بنویسید..."
            rows={4}
          />
        </FieldContent>
        <FieldDescription>
          توضیحات دقیق در مورد اهداف و محدوده پروژه.
        </FieldDescription>
      </Field>
    </div>
  ),
}

export const WithCheckbox: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Field>
        <FieldContent>
          <Checkbox />
        </FieldContent>
        <FieldLabel>موافقت با شرایط و ضوابط</FieldLabel>
        <FieldDescription>
          با تیک زدن این گزینه، شما شرایط استفاده را می‌پذیرید.
        </FieldDescription>
      </Field>

      <Field>
        <FieldContent>
          <Checkbox defaultChecked />
        </FieldContent>
        <FieldLabel>دریافت خبرنامه</FieldLabel>
        <FieldDescription>
          آخرین اخبار و به‌روزرسانی‌ها را از طریق ایمیل دریافت کنید.
        </FieldDescription>
      </Field>
    </div>
  ),
}

export const WithError: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Field data-invalid="true">
        <FieldLabel>رمز عبور</FieldLabel>
        <FieldContent>
          <Input type="password" placeholder="رمز عبور" />
        </FieldContent>
        <FieldError>رمز عبور باید حداقل ۸ کاراکتر باشد</FieldError>
        <FieldDescription>
          از ترکیب حروف، اعداد و نمادها استفاده کنید.
        </FieldDescription>
      </Field>

      <Field data-invalid="true">
        <FieldLabel>تکرار رمز عبور</FieldLabel>
        <FieldContent>
          <Input type="password" placeholder="تکرار رمز عبور" />
        </FieldContent>
        <FieldError>رمز عبورها مطابقت ندارند</FieldError>
      </Field>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Field data-disabled="true">
        <FieldLabel>نام شرکت</FieldLabel>
        <FieldContent>
          <Input placeholder="نام شرکت" disabled />
        </FieldContent>
        <FieldDescription>
          این فیلد توسط مدیر سیستم تنظیم شده است.
        </FieldDescription>
      </Field>

      <Field data-disabled="true">
        <FieldLabel>کد ملی</FieldLabel>
        <FieldContent>
          <Input placeholder="۰۰۰۰۰۰۰۰۰۰" disabled />
        </FieldContent>
      </Field>
    </div>
  ),
}

export const Required: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Field>
        <FieldLabel required>نام کامل</FieldLabel>
        <FieldContent>
          <Input placeholder="نام و نام خانوادگی" />
        </FieldContent>
        <FieldDescription>
          نام کامل مطابق با کارت ملی.
        </FieldDescription>
      </Field>

      <Field>
        <FieldLabel required>شماره تلفن</FieldLabel>
        <FieldContent>
          <Input placeholder="۰۹۱۲۳۴۵۶۷۸۹" />
        </FieldContent>
        <FieldError>شماره تلفن الزامی است</FieldError>
      </Field>
    </div>
  ),
}
