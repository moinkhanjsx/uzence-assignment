import InputFieldDemo from './components/InputFieldDemo'
import DataTableDemo from './components/DataTableDemo'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            React Components
          </h1>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-12 space-y-16">        
        <InputFieldDemo />
        <DataTableDemo />
      </main>
    </div>
  )
}

export default App
