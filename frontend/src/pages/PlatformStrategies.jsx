
import { useState } from 'react'
import {
  Globe,
  Brain,
  LoaderCircle,
  AlertCircle,
  CheckCircle,
  Lightbulb,
  Users,
  Target
} from 'lucide-react'

import api from '../services/api'

function PlatformStrategies() {
  const [form, setForm] = useState({
    business_name: '',
    industry: '',
    brand_positioning: '',
    usp: '',
    target_audience: '',
    marketing_goal: 'Lead Generation'
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleGenerate = async () => {
    if (!form.business_name.trim() || !form.industry.trim()) {
      setError('Please enter business name and industry.')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await api.post(
        '/website/platform-strategies/generate',
        form
      )

      setResult(response.data.strategy_result)
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Unable to generate marketing strategies.'
      )
    } finally {
      setLoading(false)
    }
  }

  const platforms = [
    { key: 'instagram', name: 'Instagram', icon: Globe, color: 'text-pink-600' },
    { key: 'facebook', name: 'facebook', icon: Users, color: 'text-blue-600' },
    { key: 'linkedin', name: 'LinkedIn', icon: Target, color: 'text-sky-700' },
    { key: 'google', name: 'Google', icon: Globe, color: 'text-green-600' }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Platform Marketing Strategies
        </h2>
        <p className="text-slate-500 mt-2">
          Generate AI-powered marketing strategies for four digital platforms.
        </p>
      </div>

      <div className="bg-white border rounded-xl p-6 space-y-5">
        <h3 className="font-bold text-lg">Business Information</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            ['business_name', 'Business Name', 'Enter business name'],
            ['industry', 'Industry', 'Enter industry'],
            ['brand_positioning', 'Brand Positioning', 'Describe brand positioning'],
            ['usp', 'Unique Selling Proposition', 'What makes your business unique?'],
            ['target_audience', 'Target Audience', 'Describe target customers']
          ].map(([name, label, placeholder]) => (
            <div key={name}>
              <label className="block text-sm font-semibold mb-2">
                {label}
              </label>
              <input
                name={name}
                value={form[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}

          <div>
            <label className="block text-sm font-semibold mb-2">
              Marketing Goal
            </label>
            <select
              name="marketing_goal"
              value={form.marketing_goal}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            >
              <option>Lead Generation</option>
              <option>Brand Awareness</option>
              <option>Website Traffic</option>
              <option>Sales</option>
              <option>Customer Engagement</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg flex gap-2 text-sm">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-3 rounded-lg flex items-center gap-2"
        >
          {loading
            ? <LoaderCircle className="animate-spin" size={19} />
            : <Brain size={19} />}
          {loading ? 'Generating Strategies...' : 'Generate Strategies'}
        </button>
      </div>

      {result && (
        <div className="space-y-5">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle className="text-green-600" size={22} />
            <p className="font-semibold text-green-800">
              Marketing strategies generated successfully
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center gap-3">
            <Brain className="text-blue-600" size={22} />
            <div>
              <p className="font-semibold text-blue-800">
                Powered by Local AI
              </p>
              <p className="text-sm text-blue-700">
                Model: {result.model}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {platforms.map((platform) => {
              const data = result.platform_strategies?.[platform.key]
              const Icon = platform.icon

              if (!data) return null

              return (
                <div
                  key={platform.key}
                  className="bg-white border rounded-xl p-6 space-y-4"
                >
                  <div className={`flex items-center gap-3 ${platform.color}`}>
                    <Icon size={26} />
                    <h3 className="font-bold text-lg text-slate-800">
                      {platform.name}
                    </h3>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2">Strategy</h4>
                    <p className="text-sm text-slate-600">{data.strategy}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2">Content Formats</h4>
                    <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
                      {data.content_formats?.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2">Content Ideas</h4>
                    <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
                      {data.content_ideas?.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-1">Posting Frequency</h4>
                    <p className="text-sm text-slate-600">
                      {data.posting_frequency}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2">Hashtags</h4>
                    <div className="flex flex-wrap gap-2">
                      {data.hashtags?.map((tag, i) => (
                        <span key={i} className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-3">
                    <h4 className="font-semibold text-sm mb-1 flex items-center gap-2">
                      <Lightbulb size={16} /> Call to Action
                    </h4>
                    <p className="text-sm text-slate-700">
                      {data.call_to_action}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default PlatformStrategies
