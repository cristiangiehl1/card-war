import type { Settings } from '../../@types/settings'

interface SettingsModalProps {
  onClose: () => void
  settings: Settings
  onChange: (settings: Settings) => void
}

export function SettingsModal({
  onClose,
  settings,
  onChange,
}: SettingsModalProps) {
  const handleChange = ({
    key,
    value,
  }: {
    key: keyof Settings
    value: string | number
  }) => {
    const newValue = key !== 'drawType' ? Number(value) : value
    onChange({
      ...settings,
      [key]: newValue,
    })
  }

  return (
    <>
      <h2 className='text-center text-2xl font-extrabold tracking-wide text-red-400'>
        ⚔ Game Settings
      </h2>

      {/* Draws */}
      <div className='flex items-center justify-between rounded-xl bg-gray-800 p-3 shadow-inner shadow-black/30 transition-shadow hover:shadow-red-500/40'>
        <label htmlFor='draws' className='font-semibold text-gray-200'>
          Draws per turn
        </label>
        <input
          id='draws'
          type='number'
          min={1}
          max={5}
          value={settings.draws}
          onChange={(e) =>
            handleChange({ key: 'draws', value: e.target.value })
          }
          className='w-16 rounded-lg p-1 text-center font-bold text-white focus:ring-2 focus:ring-red-500 focus:outline-none'
        />
      </div>

      {/* Max Rounds */}
      <div className='flex items-center justify-between rounded-xl bg-gray-800 p-3 shadow-inner shadow-black/30 transition-shadow hover:shadow-red-500/40'>
        <label htmlFor='maxRounds' className='font-semibold text-gray-200'>
          Max Rounds
        </label>
        <input
          id='maxRounds'
          type='number'
          min={1}
          max={100}
          value={settings.maxRounds}
          onChange={(e) =>
            handleChange({ key: 'maxRounds', value: e.target.value })
          }
          className='w-16 rounded-lg p-1 text-center font-bold text-white focus:ring-2 focus:ring-red-500 focus:outline-none'
        />
      </div>

      {/** Mode */}
      <div className='flex items-center justify-between rounded-xl bg-gray-800 p-3 shadow-inner shadow-black/30 transition-shadow hover:shadow-red-500/40'>
        <span className='font-semibold text-gray-200'>Mode</span>

        <div className='flex gap-2'>
          {/* ONE */}
          <label className='relative cursor-pointer'>
            <input
              type='radio'
              name='mode'
              value='one'
              checked={settings.drawType === 'one'}
              onChange={(e) =>
                handleChange({ key: 'drawType', value: e.target.value })
              }
              className='peer hidden'
            />
            <span className='rounded-lg bg-gray-700 px-3 py-1 text-sm font-bold text-gray-300 transition-all peer-checked:bg-red-500 peer-checked:text-white peer-checked:shadow-lg peer-checked:shadow-red-500/40'>
              One by One
            </span>
          </label>

          {/* ALL */}
          <label className='relative cursor-pointer'>
            <input
              type='radio'
              name='mode'
              value='all'
              checked={settings.drawType === 'all'}
              onChange={(e) =>
                handleChange({ key: 'drawType', value: e.target.value })
              }
              className='peer hidden'
            />
            <span className='rounded-lg bg-gray-700 px-3 py-1 text-sm font-bold text-gray-300 transition-all peer-checked:bg-red-500 peer-checked:text-white peer-checked:shadow-lg peer-checked:shadow-red-500/40'>
              Draw All
            </span>
          </label>
        </div>
      </div>

      {/* Buttons */}
      <div className='mt-4 flex justify-end gap-3'>
        <button
          onClick={onClose}
          className='rounded-lg bg-gray-700 px-5 py-2 font-semibold transition-colors hover:bg-gray-600'
        >
          Cancel
        </button>
        <button
          onClick={onClose}
          className='rounded-lg bg-red-500 px-5 py-2 font-bold transition-colors hover:bg-red-600'
        >
          Confirm
        </button>
      </div>
    </>
  )
}
