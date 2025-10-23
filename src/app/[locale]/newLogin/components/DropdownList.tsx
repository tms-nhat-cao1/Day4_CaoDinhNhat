import React, { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

const DropdownList = ({ value, onChange }: any) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const options = ['Dropdown Option', 'Dropdown Option 1', 'Dropdown Option 2']

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (option: string) => {
    onChange(option)
    setIsOpen(false)
  }

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-[10px] py-[10px] text-left bg-white border rounded-md flex items-center justify-between hover:border-gray-400 focus:outline-none focus:outline-[#7A5CFA] text-sm"
      >
        <span className="text-gray-700">{value || 'Dropdown Option'}</span>
        <ChevronDown
          className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 overflow-hidden bg-white border border-gray-200 rounded-md shadow-lg">
          {options.map((option, index) => (
            <div
              key={index}
              onClick={() => handleSelect(option)}
              className={`
                px-[10px] py-2 cursor-pointer transition-colors text-sm
                ${value === option ? 'bg-[#7A5CFA] text-white' : 'hover:[#7A5CFA] text-gray-700'}
              `}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DropdownList
