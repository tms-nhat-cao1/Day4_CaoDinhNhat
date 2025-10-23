import { Check } from 'lucide-react'

const CheckboxButton = ({ value, onChange }: any) => {
  return (
    <div
      onClick={() => onChange(!value)}
      className="w-[18px] h-[18px] border rounded-md flex justify-center items-center"
    >
      {value ? <Check width={15} color="#7B61FF" /> : ''}
    </div>
  )
}

export default CheckboxButton
