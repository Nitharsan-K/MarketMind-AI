
import { useState } from 'react'
import CompetitorAnalysis from './pages/CompetitorAnalysis'
import PlatformStrategies from './pages/PlatformStrategies'

import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import WebsiteAnalyzer from './pages/WebsiteAnalyzer'
import ContentCalendar from './pages/ContentCalendar'
import SEOResearch from './pages/SEOResearch'
import StrategyReports from './pages/StrategyReports'
import CampaignStrategy from './pages/CampaignStrategy'
import StrategyEvaluation from './pages/StrategyEvaluation'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const renderPage = () => {
    switch (activePage) {
      case 'Dashboard':
        return <Dashboard setActivePage={setActivePage} />

      case 'Website Analyzer':
        return <WebsiteAnalyzer />

      case 'Competitor Analysis':
        return <CompetitorAnalysis />

      case 'Platform Strategies':
        return <PlatformStrategies />

      case 'Content Calendar':
        return <ContentCalendar />

      case 'SEO Research':
        return <SEOResearch />

      case 'Strategy Reports':
        return <StrategyReports />

      case 'Campaign Strategy':
        return <CampaignStrategy />

      case 'Strategy Evaluation':
        return <StrategyEvaluation />
      case 'Platform Strategies':
        return <PlatformStrategies />

      default:
        return (
          <div className="bg-white rounded-xl border p-8">
            <h2 className="text-2xl font-bold">{activePage}</h2>
            <p className="text-slate-500 mt-2">
              This module is coming soon.
            </p>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="flex-1 min-w-0">
        <Header activePage={activePage} />

        <div className="p-6 md:p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  )
}

export default App
