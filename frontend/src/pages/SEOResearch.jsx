import { useState } from 'react'
import api from '../services/api'

function SEOResearch() {
  const [url, setUrl] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAnalyze = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await api.post('/website/seo/research', {
        url,
      })

      setResult(response.data.seo_analysis)
    } catch (err) {
      setError(
        err.response?.data?.detail || 'SEO analysis failed.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          SEO Research
        </h2>
        <p className="text-slate-500 mt-1">
          Analyze website keywords and discover SEO opportunities.
        </p>
      </div>

      <form
        onSubmit={handleAnalyze}
        className="bg-white border rounded-xl p-6 space-y-4"
      >
        <label className="block font-medium">
          Website URL
        </label>

        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          required
          className="w-full border rounded-lg p-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? 'Analyzing...' : 'Analyze SEO'}
        </button>

        {error && (
          <p className="text-red-600">{error}</p>
        )}
      </form>

      {result && (
        <div className="space-y-5">
          <div className="bg-white border rounded-xl p-6">
            <p className="text-slate-500">Basic SEO Completeness Score</p>
            <h3 className="text-4xl font-bold text-indigo-600 mt-2">
              {result.seo_score}/100
            </h3>
          </div>

          <div className="bg-white border rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">
              Top Keywords
            </h3>

            {result.top_keywords.map((item, index) => (
              <div
                key={index}
                className="flex justify-between border-b py-3"
              >
                <span>{item.keyword}</span>
                <span className="font-semibold">
                  {item.frequency}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-white border rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">
              Suggested Content Topics
            </h3>

            {result.content_topics.map((topic, index) => (
              <p key={index} className="py-2 border-b">
                {index + 1}. {topic}
              </p>
            ))}
          </div>

          <div className="bg-white border rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">
              SEO Recommendations
            </h3>

            {result.recommendations.map((item, index) => (
              <p key={index} className="py-2">
                • {item}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default SEOResearch