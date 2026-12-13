import { useState } from 'react'
import api from '../services/api'

function ContentCalendar() {
  const [businessName, setBusinessName] = useState('')
  const [industry, setIndustry] = useState('')
  const [platforms, setPlatforms] = useState(['Instagram', 'Facebook', 'LinkedIn'])
  const [startDate, setStartDate] = useState('2026-12-15')
  const [calendar, setCalendar] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handlePlatformChange = (platform) => {
    setPlatforms((previous) =>
      previous.includes(platform)
        ? previous.filter((item) => item !== platform)
        : [...previous, platform]
    )
  }

  const generateCalendar = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    setCalendar([])

    try {
      const response = await api.post(
        '/website/content-calendar/generate',
        {
          business_name: businessName,
          industry,
          platforms,
          start_date: startDate || null,
        }
      )

      setCalendar(response.data.content_calendar.calendar)
    } catch (err) {
      setError(
        err.response?.data?.detail || 'Failed to generate calendar.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Content Calendar Generator
        </h2>
        <p className="text-slate-500 mt-1">
          Generate a 30-day social media content plan.
        </p>
      </div>

      <form
        onSubmit={generateCalendar}
        className="bg-white border rounded-xl p-6 space-y-5"
      >
        <div>
          <label className="block font-medium mb-2">
            Business Name
          </label>
          <input
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Enter business name"
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Industry
          </label>
          <input
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="Example: Technology"
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Select Platforms
          </label>

          <div className="flex flex-wrap gap-4">
            {['Instagram', 'Facebook', 'LinkedIn'].map((platform) => (
              <label key={platform} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={platforms.includes(platform)}
                  onChange={() => handlePlatformChange(platform)}
                />
                {platform}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Start Date
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border rounded-lg p-3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? 'Generating...' : 'Generate 30-Day Calendar'}
        </button>

        {error && (
          <p className="text-red-600">{error}</p>
        )}
      </form>

      {calendar.length > 0 && (
        <div className="bg-white border rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4">
            Generated Content Plan ({calendar.length} Posts)
          </h3>

          <div className="space-y-4">
            {calendar.map((item) => (
              <div
                key={item.day}
                className="border rounded-lg p-4"
              >
                <div className="flex justify-between flex-wrap gap-2">
                  <h4 className="font-bold">
                    Day {item.day}: {item.theme}
                  </h4>
                  <span className="text-sm text-indigo-600">
                    {item.platform}
                  </span>
                </div>

                <p className="text-sm text-slate-500 mt-1">
                  {item.date} | {item.format}
                </p>

                <p className="mt-3">{item.caption}</p>

                <p className="mt-2 text-sm font-medium">
                  CTA: {item.cta}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ContentCalendar