
import { useEffect, useState } from 'react'
import api from '../services/api'

function Dashboard({ setActivePage }) {
  const [backendStatus, setBackendStatus] = useState('Checking...')
  const [error, setError] = useState('')

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await api.get('/health')

        if (response.data.status === 'healthy') {
          setBackendStatus('Connected')
        } else {
          setBackendStatus('Unavailable')
        }
      } catch {
        setBackendStatus('Disconnected')
        setError('Unable to connect to the backend server.')
      }
    }

    checkBackend()
  }, [])

  const modules = [
    {
      name: 'Website Analyzer',
      page: 'Website Analyzer',
      description: 'Analyze business websites and brand positioning.',
      icon: '🌐',
    },
    {
      name: 'Competitor Analysis',
      page: 'Competitor Analysis',
      description: 'Compare competitor websites and keywords.',
      icon: '📊',
    },
    {
      name: 'Content Calendar',
      page: 'Content Calendar',
      description: 'Generate a 30-day social media plan.',
      icon: '📅',
    },
    {
      name: 'SEO Research',
      page: 'SEO Research',
      description: 'Discover keywords and SEO opportunities.',
      icon: '🔍',
    },
    {
      name: 'Strategy Reports',
      page: 'Strategy Reports',
      description: 'Generate downloadable PDF reports.',
      icon: '📄',
    },
    {
      name: 'Campaign Strategy',
      page: 'Campaign Strategy',
      description: 'Plan campaigns and allocate marketing budgets.',
      icon: '🎯',
    },
    {
      name: 'Strategy Evaluation',
      page: 'Strategy Evaluation',
      description: 'Evaluate marketing strategies and identify improvements.',
      icon: '🧠',
    },
    {
      name: 'Platform Strategies',
      page: 'Platform Strategies',
      description: 'Generate AI-powered strategies for Instagram, Facebook, LinkedIn and Google.',
      icon: '📢',
    },
  ]

  return (
    <div className="space-y-8">

      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Welcome to MarketMind AI
        </h2>
        <p className="text-slate-500 mt-2">
          Your autonomous digital marketing strategy platform.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <div className="bg-white border rounded-xl p-6">
          <p className="text-slate-500 text-sm">Backend Server</p>
          <h3 className="text-2xl font-bold mt-2">{backendStatus}</h3>
          <p className="text-sm text-slate-500 mt-2">
            FastAPI server connectivity
          </p>
        </div>

        <div className="bg-white border rounded-xl p-6">
          <p className="text-slate-500 text-sm">Available Modules</p>
          <h3 className="text-2xl font-bold mt-2">{modules.length}</h3>
          <p className="text-sm text-slate-500 mt-2">
            Available platform modules
          </p>
        </div>

        <div className="bg-white border rounded-xl p-6">
          <p className="text-slate-500 text-sm">AI Integration</p>
          <h3 className="text-2xl font-bold mt-2">Local AI</h3>
          <p className="text-sm text-slate-500 mt-2">
            Powered by Qwen 2.5:3B via Ollama
          </p>
        </div>

        <div className="bg-white border rounded-xl p-6">
          <p className="text-slate-500 text-sm">Report Export</p>
          <h3 className="text-2xl font-bold mt-2">PDF</h3>
          <p className="text-sm text-slate-500 mt-2">
            Downloadable strategy reports
          </p>
        </div>

      </div>

      {error && (
        <p className="text-red-600">{error}</p>
      )}

      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-4">
          Platform Modules
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {modules.map((module) => (
            <div
              key={module.name}
              onClick={() => setActivePage(module.page)}
              className="bg-white border rounded-xl p-6 hover:shadow-md transition cursor-pointer"
            >
              <div className="text-3xl mb-3">
                {module.icon}
              </div>

              <h4 className="font-bold text-slate-800">
                {module.name}
              </h4>

              <p className="text-sm text-slate-500 mt-2">
                {module.description}
              </p>

              <p className="text-xs text-green-600 font-semibold mt-4">
                MODULE AVAILABLE
              </p>
            </div>
          ))}

        </div>
      </div>

    </div>
  )
}

export default Dashboard
