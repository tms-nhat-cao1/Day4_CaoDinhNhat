'use client'

import React from 'react'
import { useForm, Controller } from 'react-hook-form'
import ToggleButton from './components/ToggleButton'
import CheckboxButton from './components/CheckboxButton'
import RadioButton from './components/RadioButton'
import { ShieldAlert } from 'lucide-react'
import DropdownList from './components/DropdownList'

type Inputs = {
  email: string
  password: string
  confirmPassword: string
  checkbox: boolean
  toggle: boolean
  radio: string
  option: string
}

const Page = () => {
  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors }
  } = useForm<Inputs>({
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      checkbox: false,
      toggle: false,
      radio: '',
      option: ''
    }
  })
  const onSubmit = (data: Inputs) => {
    console.log('Dữ liệu submit:', data)
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4 overflow-hidden bg-[#e3defe]">
      <div>
        <form onSubmit={handleSubmit(onSubmit)} className="w-[550px] bg-white h-[800px]">
          <div className="px-[70px] py-[80px] flex flex-col space-y-5 text-sm">
            <div className="relative">
              <label htmlFor="email" className="text-xs cursor-pointer">
                Email
              </label>
              <input
                className={`w-full border p-[10px] rounded-md ${errors.email ? 'outline-red-600' : 'outline-[#7A5CFA]'}`}
                id="email"
                {...register('email', {
                  required: 'Vui lòng nhập Email',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Email không đúng định dạng'
                  }
                })}
                placeholder="Enter username"
              />
              {errors.email && (
                <ShieldAlert className="absolute text-red-600 w-[15px] top-1/2 -translate-y-1/2 right-5" />
              )}
              {errors.email && <p className="text-red-600">{errors.email.message}</p>}
            </div>

            <div className="relative">
              <label htmlFor="password" className="text-xs cursor-pointer">
                Password
              </label>
              <input
                className={`w-full border p-[10px] rounded-md ${errors.password ? 'outline-red-600' : 'outline-[#7A5CFA]'}`}
                id="password"
                {...register('password', {
                  required: 'Vui lòng nhập mật khẩu',
                  minLength: {
                    value: 8,
                    message: 'Mật khẩu phải có ít nhất 8 ký tự'
                  },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
                    message: 'Mật khẩu phải chứa ít nhất 1 chữ hoa, 1 chữ thường và 1 số'
                  }
                })}
                placeholder="********"
              />{' '}
              {errors.password && (
                <ShieldAlert className="absolute text-red-600 w-[15px] top-1/2 -translate-y-1/2 right-5" />
              )}
              {errors.password && <p className="text-red-600">{errors.password.message}</p>}
            </div>
            <div className="relative">
              <label className="text-xs cursor-pointer" htmlFor="confirmpassword">
                Confirm Password
              </label>
              <input
                className={`w-full border p-[10px] rounded-md ${errors.confirmPassword ? 'outline-red-600' : 'outline-[#7A5CFA]'}`}
                id="confirmpassword"
                {...register('confirmPassword', {
                  required: 'Vui lòng xác nhận lại mật khẩu',
                  validate: (value) => value === watch('password') || 'Mật khẩu không khớp'
                })}
                placeholder="confirm password"
              />{' '}
              {errors.confirmPassword && (
                <ShieldAlert className="absolute text-red-600 w-[15px] top-1/2 -translate-y-1/2 right-5" />
              )}
              {errors.confirmPassword && <p className="text-red-600">{errors.confirmPassword.message}</p>}
            </div>
            <div className="flex items-center space-x-2">
              <Controller
                name="checkbox"
                control={control}
                render={({ field }) => <CheckboxButton value={field.value} onChange={field.onChange} />}
              />
              <p>Remember me</p>
            </div>
            <div>
              <Controller
                name="toggle"
                control={control}
                render={({ field }) => <ToggleButton value={field.value} onChange={field.onChange} />}
              />
            </div>
            <Controller
              name="radio"
              control={control}
              render={({ field }) => (
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 cursor-pointer">
                    <RadioButton checked={field.value === 'option1'} onChange={() => field.onChange('option1')} />
                    <label>Radio Select 1</label>
                  </div>

                  <div className="flex items-center space-x-2 cursor-pointer">
                    <RadioButton checked={field.value === 'option2'} onChange={() => field.onChange('option2')} />
                    <label>Radio Select 2</label>
                  </div>

                  <div className="flex items-center space-x-2 cursor-pointer">
                    <RadioButton checked={field.value === 'option3'} onChange={() => field.onChange('option3')} />
                    <label>Radio Select 3</label>
                  </div>
                </div>
              )}
            />
            <div className="">
              <label htmlFor="dropdown" className="text-xs cursor-pointer">
                Dropdown Title
              </label>
              <Controller
                name="option"
                control={control}
                render={({ field }) => <DropdownList value={field.value} onChange={field.onChange} />}
              />
            </div>

            <div className="flex justify-between">
              <button className="px-10 py-3 border rounded-md border-[#7A5CFA] text-[#7A5CFA] hover:text-white hover:bg-[#7A5CFA]">
                Cancel
              </button>
              <button
                type="submit"
                className="px-10 py-3 border rounded-md text-white bg-[#7A5CFA] hover:bg-white hover:text-[#7A5CFA] border-[#7A5CFA]"
              >
                Next
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Page
