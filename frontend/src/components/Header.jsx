
import { Bell, Search, Sparkles, UserCircle } from 'lucide-react'

function Header({ activePage }) {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">

      <div>
        <h2 className="text-xl font-bold text-slate-800">
          {activePage}
        </h2>
        <p className="text-sm text-slate-500">
          Welcome to your AI marketing workspace
        </p>
      </div>

      <div className="flex items-center gap-5">

        <div className="hidden md:flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
          <Search size={17} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm w-36"
          />
        </div>

        <button className="relative text-slate-500 hover:text-blue-600">
          <Bell size={21} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-2 border-l pl-5 border-slate-200">
          <div className="bg-blue-100 p-2 rounded-full text-blue-600">
            <UserCircle size={23} />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-700">Admin</p>
            <p className="text-xs text-slate-400">Marketing Strategist</p>
          </div>
        </div>

      </div>
    </header>
  )
}

export default Header
