import { useState, useEffect } from 'react'

export default function CountdownTimer({ targetDate }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 })

  useEffect(() => {
    const tick = () => {
      const now = new Date().getTime()
      const diff = targetDate - now
      if (diff <= 0) { setTime({ d: 0, h: 0, m: 0, s: 0 }); return }
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  return (
    <div className="flex items-center gap-2">
      {[
        { label: 'Days', value: time.d },
        { label: 'Hrs', value: time.h },
        { label: 'Mins', value: time.m },
        { label: 'Secs', value: time.s },
      ].map(({ label, value }, i) => (
        <div key={label} className="flex items-center gap-2">
          <div className="bg-white/20 backdrop-blur rounded-xl px-3 py-2 min-w-[52px] text-center border border-white/20">
            <p className="text-2xl font-display font-bold text-white leading-none">
              {String(value).padStart(2, '0')}
            </p>
            <p className="text-xs text-white/70 mt-0.5">{label}</p>
          </div>
          {i < 3 && <span className="text-white/60 text-xl font-bold">:</span>}
        </div>
      ))}
    </div>
  )
}
