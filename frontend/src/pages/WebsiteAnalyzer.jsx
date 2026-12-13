
import { useState } from 'react'
import {
  Globe,
  Search,
  LoaderCircle,
  AlertCircle,
  CheckCircle,
  Target,
  Lightbulb,
  TrendingUp,
  Users
} from 'lucide-react'
import { analyzeStrategy } from '../services/api'

function WebsiteAnalyzer() {
  const [website, setWebsite] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!website.trim()) {
      setError('Please enter a website URL.')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const data = await analyzeStrategy(website.trim())
      setResult(data)
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Unable to analyze this website. Please check the URL.'
      )
    } finally {
      setLoading(false)
    }
  }

  const analysis = result?.marketing_analysis
  const websiteData = result?.website_data

  return (
    <div className="space-y-6">

      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Website Analyzer
        </h2>
        <p className="text-slate-500 mt-2">
          Discover business insights and marketing opportunities.
        </p>
      </div>

      <div className="bg-white border rounded-xl p-8">

        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
            <Globe size={25} />
          </div>

          <div>
            <h3 className="font-bold text-lg">
              Analyze Business Website
            </h3>
            <p className="text-sm text-slate-500">
              Enter your business website URL.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            placeholder="https://example.com"
            className="flex-1 border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2"
          >
            {loading ? (
              <LoaderCircle className="animate-spin" size={19} />
            ) : (
              <Search size={19} />
            )}
            {loading ? 'Analyzing...' : 'Analyze Website'}
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg flex gap-2 text-sm">
            <AlertCircle size={18} />
            {error}
          </div>
        )}
      </div>

      {result && analysis && (
        <div className="space-y-6">

          <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle className="text-green-600" size={22} />
            <div>
              <p className="font-semibold text-green-800">
                Website analysis completed
              </p>
              <p className="text-sm text-green-700">
                 {analysis.mode === 'local_llm' ? `Powered by local AI model: ${analysis.model}`: 'Rule-based demonstration mode.'}
              </p>
            </div>
          </div>

          <div className="bg-white border rounded-xl p-6 space-y-3">
            <h3 className="font-bold text-lg">Website Information</h3>
            <p><strong>Domain:</strong> {websiteData?.domain}</p>
            <p><strong>Title:</strong> {websiteData?.title || 'Not available'}</p>
            <p><strong>Description:</strong> {websiteData?.description || 'Not available'}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div className="bg-white border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3 text-blue-600">
                <Target size={22} />
                <h3 className="font-bold text-slate-800">Business Overview</h3>
              </div>
              <p className="text-sm text-slate-600">
                {analysis.business_name}
              </p>
              <p className="text-sm text-slate-600 mt-2">
                {analysis.business_description}
              </p>
              <p className="text-sm mt-3">
                <strong>Industry:</strong> {analysis.industry}
              </p>
            </div>

            <div className="bg-white border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3 text-purple-600">
                <Lightbulb size={22} />
                <h3 className="font-bold text-slate-800">Brand Positioning</h3>
              </div>
              <p className="text-sm text-slate-600">
                {analysis.brand_positioning}
              </p>
              <p className="text-sm text-slate-600 mt-3">
                <strong>USP:</strong> {analysis.usp}
              </p>
            </div>

            <div className="bg-white border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3 text-orange-600">
                <Users size={22} />
                <h3 className="font-bold text-slate-800">Target Audience</h3>
              </div>

              {(analysis.target_audience || []).map((persona, index) => (
                <div key={index} className="mb-4">
                  <p className="font-semibold">{persona.persona}</p>
                  <p className="text-sm text-slate-500">
                    Age: {persona.age_group}
                  </p>
                  <p className="text-sm mt-2">
                    Interests: {(persona.interests || []).join(', ')}
                  </p>
                  <p className="text-sm">
                    Needs: {(persona.needs || []).join(', ')}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-white border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3 text-red-500">
                <TrendingUp size={22} />
                <h3 className="font-bold text-slate-800">Marketing Gaps</h3>
              </div>

              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
                {(analysis.marketing_gaps || []).map((gap, index) => (
                  <li key={index}>{gap}</li>
                ))}
              </ul>
            </div>

          </div>

          <div className="bg-white border rounded-xl p-6">
            <h3 className="font-bold text-lg mb-4">
              Marketing Recommendations
            </h3>

            <ul className="list-disc pl-5 space-y-3 text-sm text-slate-600">
              {(analysis.recommendations || []).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

        </div>
      )}

    </div>
  )
}

export default WebsiteAnalyzer
