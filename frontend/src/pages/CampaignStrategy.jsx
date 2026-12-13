
import { useState } from 'react'
import { Target, LoaderCircle, AlertCircle } from 'lucide-react'
import api from '../services/api'

function CampaignStrategy() {
  const [form, setForm] = useState({
    business_name: '',
    industry: '',
    objective: 'Brand Awareness',
    target_audience: '',
    budget: 10000
  })

  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const generateStrategy = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await api.post('/website/campaign/generate', {
        ...form,
        budget: Number(form.budget)
      })

      setResult(response.data.campaign_strategy)
    } catch (err) {
      setError(
        err.response?.data?.detail || 'Unable to generate campaign strategy.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Campaign Strategy
        </h2>
        <p className="text-slate-500 mt-2">
          Generate marketing campaigns with platform and budget recommendations.
        </p>
      </div>

      <form
        onSubmit={generateStrategy}
        className="bg-white border rounded-xl p-6 space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-2">
            Business Name
          </label>
          <input
            name="business_name"
            value={form.business_name}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
            placeholder="Enter business name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Industry
          </label>
          <input
            name="industry"
            value={form.industry}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
            placeholder="e.g. Technology"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Campaign Objective
          </label>
          <select
            name="objective"
            value={form.objective}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option>Brand Awareness</option>
            <option>Lead Generation</option>
            <option>Website Traffic</option>
            <option>Sales</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Target Audience
          </label>
          <input
            name="target_audience"
            value={form.target_audience}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
            placeholder="e.g. Small business owners aged 25-45"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Campaign Budget (₹)
          </label>
          <input
            type="number"
            name="budget"
            value={form.budget}
            onChange={handleChange}
            min="1"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? (
            <LoaderCircle className="animate-spin" size={18} />
          ) : (
            <Target size={18} />
          )}
          {loading ? 'Generating...' : 'Generate Campaign Strategy'}
        </button>
      </form>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-lg flex gap-2">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {result && (
        <div className="bg-white border rounded-xl p-6 space-y-5">
          <h3 className="text-xl font-bold">Campaign Strategy Results</h3>

          <div>
            <p className="text-sm text-slate-500">Recommended Platforms</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {result.recommended_platforms.map((platform) => (
                <span key={platform} className="bg-indigo-50 text-indigo-700 px-3 py-2 rounded-lg">
                  {platform}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Budget Allocation</h4>
            {result.budget_allocation.map((item) => (
              <div key={item.platform} className="flex justify-between border-b py-3">
                <span>{item.platform} ({item.percentage}%)</span>
                <strong>₹{item.amount.toLocaleString('en-IN')}</strong>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-semibold mb-2">Campaign Recommendations</h4>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
              {result.campaign_recommendations.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-slate-400">
            Rule-based demonstration recommendations.
          </p>
        </div>
      )}
    </div>
  )
}

export default CampaignStrategy
