import type { Meta, StoryObj } from '@storybook/react'
import DataTable from '../components/DataTable'
import { Column } from '../types'
import { useState } from 'react'

interface User {
  id: number
  name: string
  email: string
  role: string
  status: string
}

const sampleData: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Moderator', status: 'Active' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'User', status: 'Pending' },
]

const columns: Column<Record<string, any>>[] = [
  { key: 'id', title: 'ID', dataIndex: 'id', sortable: true },
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
  { key: 'status', title: 'Status', dataIndex: 'status', sortable: true },
]

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    data: { control: 'object' },
    columns: { control: 'object' },
    loading: { control: 'boolean' },
    selectable: { control: 'boolean' },
    onRowSelect: { action: 'rows selected' },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data: sampleData,
    columns: columns,
  },
}

export const Selectable: Story = {
  args: {
    data: sampleData,
    columns: columns,
    selectable: true,
  },
}

export const Loading: Story = {
  args: {
    data: sampleData,
    columns: columns,
    loading: true,
  },
}

export const Empty: Story = {
  args: {
    data: [],
    columns: columns,
  },
}

export const Interactive: Story = {
  render: (args) => {
    const [selectedRows, setSelectedRows] = useState<User[]>([])
    
    const handleRowSelect = (rows: Record<string, any>[]) => {
      setSelectedRows(rows as User[])
    }
    
    return (
      <div className="w-full max-w-4xl">
        <DataTable
          {...args}
          onRowSelect={handleRowSelect}
        />
        {selectedRows.length > 0 && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm font-medium text-blue-800">
              {selectedRows.length} row(s) selected
            </p>
            <div className="mt-2 text-xs text-blue-600">
              Selected: {selectedRows.map(row => row.name).join(', ')}
            </div>
          </div>
        )}
      </div>
    )
  },
  args: {
    data: sampleData,
    columns: columns,
    selectable: true,
  },
}

export const ManyRows: Story = {
  args: {
    data: Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      role: ['Admin', 'User', 'Moderator'][i % 3],
      status: ['Active', 'Inactive', 'Pending'][i % 3],
    })),
    columns: columns,
    selectable: true,
  },
}
