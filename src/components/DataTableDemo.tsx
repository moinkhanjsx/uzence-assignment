import React from 'react'
import DataTable from './DataTable'

interface User {
  id: number
  name: string
  email: string
  role: string
}

const DataTableDemo = () => {
  const [selectedRows, setSelectedRows] = React.useState<User[]>([])

  const sampleData: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
  ]

  const columns = [
    { key: 'id', title: 'ID', dataIndex: 'id' as keyof User, sortable: true },
    { key: 'name', title: 'Name', dataIndex: 'name' as keyof User, sortable: true },
    { key: 'email', title: 'Email', dataIndex: 'email' as keyof User, sortable: true },
    { key: 'role', title: 'Role', dataIndex: 'role' as keyof User, sortable: true },
  ]

  return (
    <section className="relative">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl blur-3xl opacity-30"></div>
      <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">DataTable Component</h2>

        <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-6 border border-gray-200">
          <DataTable
            data={sampleData}
            columns={columns}
            selectable={true}
            onRowSelect={setSelectedRows}
          />
          
          {selectedRows.length > 0 && (
            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <p className="text-sm font-medium text-blue-900">
                {selectedRows.length} row(s) selected
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default DataTableDemo
