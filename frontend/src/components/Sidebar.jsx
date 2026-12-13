
import {
  LayoutDashboard,
  Globe,
  Users,
  CalendarDays,
  Search,
  Settings,
  BrainCircuit,
  ChartNoAxesCombined,
  Target,
  Brain,
  Megaphone
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Website Analyzer', icon: Globe },
  { name: 'Competitor Analysis', icon: Users },
  { name: 'Content Calendar', icon: CalendarDays },
  { name: 'SEO Research', icon: Search },
  { name: 'Strategy Reports', icon: ChartNoAxesCombined },
  { name: 'Campaign Strategy', icon: Target },
  { name: 'Strategy Evaluation', icon: Brain },
  { name: 'Platform Strategies', icon: Megaphone },
]

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white flex flex-col">

      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <BrainCircuit size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold">MarketMind AI</h1>
            <p className="text-xs text-slate-400">Marketing Intelligence</p>
          </div>
        </div>
      </div>

      <nav className="p-4 flex-1">
        <p className="text-xs uppercase text-slate-500 font-semibold mb-4">
          Workspace
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 mb-2 rounded-lg text-sm transition ${
                activePage === item.name
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2">
          <Settings size={19} />
          Settings
        </button>
        <p className="text-xs text-slate-600 mt-4">
          MarketMind AI v1.0
        </p>
      </div>

    </aside>
  )
}

export default Sidebar
