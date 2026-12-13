
import { useState } from 'react'
import {
  Users, Search, LoaderCircle, AlertCircle, CheckCircle,
  Target, TrendingUp, Globe, Lightbulb, BarChart3,
  Award, Layers, FileText, SearchCheck, Brain
} from 'lucide-react'
import api from '../services/api'

function CompetitorAnalysis() {
const [website1, setWebsite1] = useState('')
const [website2, setWebsite2] = useState('')
const [loading, setLoading] = useState(false)
const [result, setResult] = useState(null)
const [error, setError] = useState('')

const [businessName, setBusinessName] = useState('')
const [industry, setIndustry] = useState('')
const [description, setDescription] = useState('')
const [targetAudience, setTargetAudience] = useState('')
const [discoveryLoading, setDiscoveryLoading] = useState(false)
const [discoveryResult, setDiscoveryResult] = useState(null)
const [discoveryError, setDiscoveryError] = useState('')

  const handleCompare = async () => {
    if (!website1.trim() || !website2.trim()) {
      setError('Please enter both competitor website URLs.')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await api.post('/website/competitors/compare', {
        competitor1_url: website1.trim(),
        competitor2_url: website2.trim()
      })
      setResult(response.data.comparison_result)
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Unable to compare websites. Please check the URLs.'
      )
    } finally {
      setLoading(false)
    }
  }
  const handleDiscover = async () => {
  if (!businessName.trim() || !industry.trim()) {
    setDiscoveryError('Please enter the business name and industry.')
    return
  }

  setDiscoveryLoading(true)
  setDiscoveryError('')
  setDiscoveryResult(null)

  try {
    const response = await api.post('/website/competitors/discover', {
      business_name: businessName.trim(),
      industry: industry.trim(),
      website_description: description.trim(),
      target_audience: targetAudience.trim()
    })

    setDiscoveryResult(response.data.discovery_result)
  } catch (err) {
    setDiscoveryError(
      err.response?.data?.detail ||
      'Unable to discover competitors. Please check the backend and Ollama.'
    )
  } finally {
    setDiscoveryLoading(false)
  }
}

  const competitors = result
    ? [result.competitor_1, result.competitor_2]
    : []

  const InsightList = ({ items, empty = 'No insights available.' }) => (
    items?.length ? (
      <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
        {items.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    ) : <p className="text-sm text-slate-400">{empty}</p>
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Competitor Analysis</h2>
        <p className="text-slate-500 mt-2">
          Discover competitor positioning, keyword gaps and marketing opportunities.
        </p>
      </div>
      
<div className="bg-white border rounded-xl p-8">
  <div className="flex items-center gap-3 mb-6">
    <div className="bg-purple-100 text-purple-600 p-3 rounded-lg">
      <Brain size={25} />
    </div>
    <div>
      <h3 className="font-bold text-lg">AI Competitor Discovery</h3>
      <p className="text-sm text-slate-500">
        Generate potential competitor suggestions using local AI.
      </p>
    </div>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
    <div>
      <label className="block text-sm font-semibold mb-2">Business Name *</label>
      <input
        value={businessName}
        onChange={(e) => setBusinessName(e.target.value)}
        placeholder="e.g. TechNova"
        className="w-full border rounded-lg px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">Industry *</label>
      <input
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
        placeholder="e.g. Technology"
        className="w-full border rounded-lg px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">Business Description</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Describe your products or services"
        className="w-full border rounded-lg px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">Target Audience</label>
      <textarea
        value={targetAudience}
        onChange={(e) => setTargetAudience(e.target.value)}
        placeholder="e.g. Small business owners"
        className="w-full border rounded-lg px-4 py-3"
      />
    </div>
  </div>

  {discoveryError && (
    <p className="mt-4 text-sm text-red-600">{discoveryError}</p>
  )}

  <button
    onClick={handleDiscover}
    disabled={discoveryLoading}
    className="mt-6 bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white px-6 py-3 rounded-lg flex items-center gap-2"
  >
    {discoveryLoading
      ? <LoaderCircle className="animate-spin" size={19} />
      : <Search size={19} />}
    {discoveryLoading ? 'Discovering...' : 'Discover Competitors'}
  </button>
</div>

      <div className="bg-white border rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-100 text-purple-600 p-3 rounded-lg">
            <Users size={25} />
          </div>
          <div>
            <h3 className="font-bold text-lg">Compare Competitors</h3>
            <p className="text-sm text-slate-500">Enter two business website URLs.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold mb-2">Competitor 1</label>
            <input
              type="url"
              value={website1}
              onChange={(e) => setWebsite1(e.target.value)}
              placeholder="https://competitor1.com"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Competitor 2</label>
            <input
              type="url"
              value={website2}
              onChange={(e) => setWebsite2(e.target.value)}
              placeholder="https://competitor2.com"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg flex gap-2 text-sm">
            <AlertCircle size={18} /> {error}
          </div>
        )}

        <button
          onClick={handleCompare}
          disabled={loading}
          className="mt-6 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-3 rounded-lg flex items-center gap-2"
        >
          {loading ? <LoaderCircle className="animate-spin" size={19} /> : <Search size={19} />}
          {loading ? 'Comparing...' : 'Compare Websites'}
        </button>
      </div>
      
{discoveryResult && (
  <div className="bg-white border rounded-xl p-6 space-y-5">
    <div className="flex items-center gap-3">
      <CheckCircle className="text-green-600" size={24} />
      <h3 className="font-bold text-lg">Competitor Discovery Results</h3>
    </div>

    <div className="bg-purple-50 rounded-lg p-4">
      <p className="font-semibold text-purple-800">AI Market Overview</p>
      <p className="text-sm text-slate-700 mt-2">
        {discoveryResult.market_overview || 'No market overview available.'}
      </p>
    </div>

    <div>
      <h4 className="font-semibold mb-3">Potential Competitors</h4>

      {discoveryResult.suggestions?.length ? (
        <div className="space-y-3">
          {discoveryResult.suggestions.map((item, index) => (
            <div key={index} className="border rounded-lg p-4">
              <p className="font-semibold text-slate-800">
                {typeof item === 'string'
                  ? item
                  : item.name || item.business_name || 'Potential competitor'}
              </p>

              {typeof item === 'object' && (
                <>
                  <p className="text-sm text-slate-600 mt-1">
                    {item.description || item.reason || ''}
                  </p>
                  {item.website && (
                    <p className="text-sm text-blue-600 mt-2 break-all">
                      {item.website}
                    </p>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">
          No competitor suggestions returned.
        </p>
      )}
    </div>

    <p className="text-xs text-amber-700 bg-amber-50 rounded-lg p-3">
      {discoveryResult.verification_note}
    </p>

    <p className="text-xs text-slate-400">
      AI model: {discoveryResult.model || 'Local AI'}
    </p>
  </div>
)}

      {result && (
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle className="text-green-600" size={22} />
            <p className="font-semibold text-green-800">Competitor comparison completed</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center gap-3">
            <Brain className="text-blue-600" size={22} />
            <div>
              <p className="font-semibold text-blue-800">AI-powered competitor insights</p>
              <p className="text-sm text-blue-700">
                {result.mode === 'local_llm'
                  ? `Generated using local AI model: ${result.model}`
                  : 'Rule-based analysis mode'}
              </p>
            </div>
          </div>

          {/* Competitor overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {competitors.map((competitor, index) => (
              <div key={index} className="bg-white border rounded-xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-blue-600">
                  <Globe size={20} />
                  <h3 className="font-bold text-slate-800">Competitor {index + 1}</h3>
                </div>
                <p className="font-semibold">{competitor.domain}</p>
                <p className="text-sm text-slate-600">{competitor.title}</p>
                <p className="text-sm text-slate-500">
                  {competitor.description || 'No description available'}
                </p>
                <div>
                  <p className="font-semibold text-sm mb-2">Website Headings</p>
                  <InsightList items={competitor.headings} empty="No headings found." />
                </div>
                <p className="text-sm">
                  <strong>Content length:</strong> {competitor.content_length} characters
                </p>
                <div>
                  <p className="font-semibold text-sm mb-2">Unique Keywords</p>
                  <div className="flex flex-wrap gap-2">
                    {competitor.unique_keywords?.map((keyword, i) => (
                      <span key={i} className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Brand positioning */}
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-purple-600">
              <Target size={22} />
              <h3 className="font-bold text-lg text-slate-800">Brand Positioning Comparison</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {competitors.map((competitor, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">{competitor.domain}</h4>
                  <p className="text-sm text-slate-600">
                    {result.comparison.brand_positioning?.[competitor.domain] || 'Positioning information unavailable.'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Competitive metrics */}
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-purple-600">
              <BarChart3 size={22} />
              <h3 className="font-bold text-lg text-slate-800">Competitive Insights</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-slate-500">Shared Keywords</p>
                <h3 className="text-2xl font-bold text-purple-700 mt-1">
                  {result.comparison.shared_keyword_count}
                </h3>
              </div>
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-slate-500">Estimated Topic Overlap</p>
                <h3 className="text-2xl font-bold text-blue-700 mt-1">
                  {result.comparison.estimated_topic_overlap_percentage}%
                </h3>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm text-slate-500">Content Length Leader</p>
                <p className="font-bold text-green-700 mt-2 break-words">
                  {result.comparison.content_length_leader}
                </p>
              </div>
            </div>
            <h4 className="font-semibold text-sm mb-3">Shared Keywords</h4>
            <div className="flex flex-wrap gap-2">
              {result.comparison.shared_keywords?.map((keyword, i) => (
                <span key={i} className="bg-purple-50 text-purple-700 text-xs px-3 py-1 rounded-full">
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          {/* New AI positioning differences */}
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-indigo-600">
              <Target size={22} />
              <h3 className="font-bold text-lg text-slate-800">AI Brand Positioning Differences</h3>
            </div>
            <InsightList items={result.positioning_differences} />
          </div>

          {/* New AI content gaps */}
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-orange-600">
              <FileText size={22} />
              <h3 className="font-bold text-lg text-slate-800">Content Gaps</h3>
            </div>
            <InsightList items={result.content_gaps} />
          </div>

          {/* New AI SEO gaps */}
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-blue-600">
              <SearchCheck size={22} />
              <h3 className="font-bold text-lg text-slate-800">SEO Gaps and Opportunities</h3>
            </div>
            <InsightList items={result.seo_gaps} />
          </div>

          {/* Audience overlap */}
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-purple-600">
              <Users size={22} />
              <h3 className="font-bold text-lg text-slate-800">Estimated Audience Overlap</h3>
            </div>
            <p className="text-sm text-slate-700">
              {result.audience_overlap_analysis || 'Audience overlap analysis unavailable.'}
            </p>
            <p className="text-xs text-slate-400 mt-3">
              This is an AI estimate from public website content, not measured customer data.
            </p>
          </div>

          {/* Competitor strengths */}
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-amber-600">
              <Award size={22} />
              <h3 className="font-bold text-lg text-slate-800">Competitor Strengths</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {competitors.map((competitor, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-3">{competitor.domain}</h4>
                  <InsightList items={result.competitor_strengths?.[competitor.domain]} />
                </div>
              ))}
            </div>
          </div>

          {/* Marketing opportunities */}
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-green-600">
              <TrendingUp size={22} />
              <h3 className="font-bold text-lg text-slate-800">Untapped Marketing Opportunities</h3>
            </div>
            <div className="space-y-3">
              {result.marketing_opportunities?.length ? (
                result.marketing_opportunities.map((item, i) => (
                  <div key={i} className="bg-green-50 rounded-lg p-4">
                    <p className="text-xs font-semibold text-green-700 mb-1">TARGET: {item.target}</p>
                    <p className="text-sm text-slate-700">{item.opportunity}</p>
                  </div>
                ))
              ) : <p className="text-sm text-slate-400">No opportunities available.</p>}
            </div>
          </div>

          {/* Differentiated strategies */}
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-indigo-600">
              <Lightbulb size={22} />
              <h3 className="font-bold text-lg text-slate-800">Differentiated Marketing Strategies</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {competitors.map((competitor, index) => (
                <div key={index} className="bg-indigo-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-3">Strategy for {competitor.domain}</h4>
                  <InsightList items={result.differentiated_strategies?.[competitor.domain]} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
            <Layers className="text-amber-600 shrink-0" size={21} />
            <p className="text-sm text-amber-800">
              Website keyword overlap is calculated from extracted website text.
              Positioning, content and SEO recommendations are AI-generated.
              Audience overlap is an estimate, not verified customer audience data.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default CompetitorAnalysis
