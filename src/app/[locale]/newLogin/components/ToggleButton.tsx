export default function ToggleButton({ value, onChange }: any) {
  return (
    <div className="flex items-center space-x-3">
      <div
        onClick={() => onChange(!value)}
        className={`
          border w-10 h-5 flex items-center rounded-full p-1 cursor-pointer transition-all duration-300
          ${value ? 'bg-white' : 'bg-[#7A5CFA]'}
        `}
      >
        <div
          className={`
            border w-3 h-3 bg-gray-200 rounded-full shadow-md transform transition-all duration-300
            ${value ? 'translate-x-4' : 'translate-x-0'}
          `}
        />
      </div>
      <span>{value ? 'Off' : 'On'}</span>
    </div>
  )
}
