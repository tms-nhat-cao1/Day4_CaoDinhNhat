import React from 'react'
import { Dot } from 'lucide-react'

const RadioButton = ({ checked, onChange }: any) => {
  return (
    <div
      onClick={onChange}
      className="border w-[15px] h-[15px] rounded-full flex items-center justify-center cursor-pointer"
    >
      {checked && <Dot color="#7B61FF" strokeWidth={10} />}
    </div>
  )
}

export default RadioButton
