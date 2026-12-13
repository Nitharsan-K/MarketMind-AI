
import { useState } from 'react'
import {
  Brain, LoaderCircle, AlertCircle, CheckCircle,
  TrendingUp, Target, Lightbulb, ShieldAlert
} from 'lucide-react'
import api from '../services/api'

function StrategyEvaluation() {
  const [form, setForm] = useState({
    brand_positioning: '',
    usp: '',
    seo_score: 75,
    competitor_insights: '',
    campaign_objective: 'Lead Generation'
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

  const evaluateStrategy = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await api.post('/website/strategy/evaluate', {
        ...form,
        seo_score: Number(form.seo_score)
      })
      setResult(response.data.evaluation)
    } catch (err) {
      setError(
        err.response?.data?.detail || 'Unable to evaluate strategy.'
      )
    } finally {
      setLoading(false)
    }
  }

  const InsightList = ({ items, empty = 'No information available.' }) => (
    items?.length ? (
      <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
        {items.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    ) : <p className="text-sm text-slate-400">{empty}</p>
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          AI Strategy Evaluation
        </h2>
        <p className="text-slate-500 mt-2">
          Evaluate your digital marketing strategy and identify improvements.
        </p>
      </div>

      <form
        onSubmit={evaluateStrategy}
        className="bg-white border rounded-xl p-6 space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-2">Brand Positioning</label>
          <textarea
            name="brand_positioning"
            value={form.brand_positioning}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
            placeholder="Describe your brand positioning"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Unique Selling Proposition (USP)
          </label>
          <textarea
            name="usp"
            value={form.usp}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
            placeholder="What makes your business unique?"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">SEO Score (0-100)</label>
          <input
            type="number"
            name="seo_score"
            min="0"
            max="100"
            value={form.seo_score}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Competitor Insights</label>
          <textarea
            name="competitor_insights"
            value={form.competitor_insights}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
            placeholder="Enter competitor analysis insights"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Campaign Objective</label>
          <select
            name="campaign_objective"
            value={form.campaign_objective}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option>Brand Awareness</option>
            <option>Lead Generation</option>
            <option>Website Traffic</option>
            <option>Sales</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? (
            <LoaderCircle className="animate-spin" size={18} />
          ) : (
            <Brain size={18} />
          )}
          {loading ? 'Evaluating...' : 'Evaluate Strategy'}
        </button>
      </form>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-lg flex gap-2">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {result && (
        <div className="space-y-6">
          <div className="bg-white border rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="text-green-600" size={24} />
              <h3 className="text-xl font-bold">Evaluation Results</h3>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center gap-3">
              <Brain className="text-blue-600" size={24} />
              <div>
                <p className="font-semibold text-blue-800">
                  {result.mode === 'local_llm'
                    ? 'AI-powered evaluation'
                    : 'Rule-based fallback evaluation'}
                </p>
                <p className="text-sm text-blue-700">
                  {result.model || 'Local evaluation'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-indigo-50 rounded-lg p-5">
                <p className="text-sm text-slate-500">Evaluation Score</p>
                <p className="text-4xl font-bold text-indigo-600 mt-2">
                  {result.evaluation_score}/100
                </p>
              </div>
              <div className="bg-green-50 rounded-lg p-5">
                <p className="text-sm text-slate-500">Strategy Rating</p>
                <p className="text-2xl font-bold text-green-700 mt-3">
                  {result.rating}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400">
              Score is calculated using transparent rule-based criteria.
              AI provides the strategic assessment and recommendations.
            </p>
          </div>

          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3 text-indigo-600">
              <Brain size={22} />
              <h3 className="font-bold text-lg text-slate-800">AI Strategic Assessment</h3>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {result.ai_assessment || 'AI assessment unavailable.'}
            </p>
          </div>

          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-green-600">
              <TrendingUp size={22} />
              <h3 className="font-bold text-lg text-slate-800">Strategic Strengths</h3>
            </div>
            <InsightList items={result.ai_strengths?.length ? result.ai_strengths : result.strengths} />
          </div>

          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-amber-600">
              <ShieldAlert size={22} />
              <h3 className="font-bold text-lg text-slate-800">Weaknesses</h3>
            </div>
            <InsightList items={result.weaknesses} />
          </div>

          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-orange-600">
              <Target size={22} />
              <h3 className="font-bold text-lg text-slate-800">Areas for Improvement</h3>
            </div>
            <InsightList items={result.improvements} />
          </div>

          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-purple-600">
              <Lightbulb size={22} />
              <h3 className="font-bold text-lg text-slate-800">AI Recommendations</h3>
            </div>
            <InsightList items={result.recommendations} />
          </div>

          <div className="bg-slate-50 border rounded-xl p-6">
            <h3 className="font-bold text-lg mb-2">Overall Feedback</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {result.overall_feedback}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default StrategyEvaluation
