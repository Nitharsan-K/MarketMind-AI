
import { useState } from 'react'
import {
  FileText,
  Download,
  LoaderCircle,
  AlertCircle,
  CheckCircle
} from 'lucide-react'
import api from '../services/api'

function StrategyReports() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const reportSections = [
    'Business website analysis',
    'Brand positioning and USP',
    'Target audience insights',
    'SEO research and keyword opportunities',
    'Marketing recommendations'
  ]

  const generateReport = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const response = await api.post(
        '/website/reports/generate',
        { url },
        { responseType: 'blob' }
      )

      const pdfBlob = new Blob(
        [response.data],
        { type: 'application/pdf' }
      )

      const downloadUrl = window.URL.createObjectURL(pdfBlob)
      const link = document.createElement('a')

      link.href = downloadUrl
      link.download = 'MarketMind_Strategy_Report.pdf'

      document.body.appendChild(link)
      link.click()
      link.remove()

      window.URL.revokeObjectURL(downloadUrl)

      setSuccess('Your marketing strategy PDF was generated successfully.')
    } catch (err) {
      setError('Unable to generate report. Please check your website URL and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">

      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Strategy Reports
        </h2>
        <p className="text-slate-500 mt-1">
          Generate and download AI-powered marketing strategy reports.
        </p>
      </div>

      <div className="bg-white border rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-indigo-100 text-indigo-600 p-3 rounded-lg">
            <FileText size={26} />
          </div>

          <div>
            <h3 className="font-bold text-lg text-slate-800">
              Marketing Strategy Report
            </h3>
            <p className="text-sm text-slate-500">
              Create a downloadable PDF report for your business.
            </p>
          </div>
        </div>

        <form onSubmit={generateReport} className="space-y-4">

          <div>
            <label className="block font-medium text-slate-700 mb-2">
              Website URL
            </label>

            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              required
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? (
              <>
                <LoaderCircle className="animate-spin" size={20} />
                Generating PDF...
              </>
            ) : (
              <>
                <Download size={20} />
                Generate & Download PDF
              </>
            )}
          </button>

        </form>

        {error && (
          <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg mt-4">
            <AlertCircle size={20} />
            <p>{error}</p>
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-lg mt-4">
            <CheckCircle size={20} />
            <p>{success}</p>
          </div>
        )}
      </div>

      <div className="bg-white border rounded-xl p-6">
        <h3 className="font-bold text-lg text-slate-800 mb-4">
          Current Report Contents
        </h3>

        <div className="space-y-3">
          {reportSections.map((section) => (
            <div key={section} className="flex items-center gap-3">
              <CheckCircle size={18} className="text-green-600" />
              <span className="text-slate-600">{section}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default StrategyReports
