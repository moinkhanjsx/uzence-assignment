import { render, screen, fireEvent } from '@testing-library/react'
import DataTable from '../../components/DataTable'

interface TestData {
  id: number
  name: string
  email: string
}

const mockData: TestData[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
]

const mockColumns = [
  { key: 'id', title: 'ID', dataIndex: 'id' as keyof TestData, sortable: true },
  { key: 'name', title: 'Name', dataIndex: 'name' as keyof TestData, sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' as keyof TestData },
]

describe('DataTable Component', () => {
  test('renders table with data', () => {
    render(<DataTable data={mockData} columns={mockColumns} />)
    
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
    expect(screen.getByText('john@example.com')).toBeInTheDocument()
  })

  test('renders loading state', () => {
    render(<DataTable data={mockData} columns={mockColumns} loading={true} />)
    
    expect(screen.getByText('Loading data...')).toBeInTheDocument()
  })

  test('renders empty state when no data', () => {
    render(<DataTable data={[]} columns={mockColumns} />)
    
    expect(screen.getByText('No data')).toBeInTheDocument()
    expect(screen.getByText('No data available to display.')).toBeInTheDocument()
  })


  test('handles row selection when selectable', () => {
    const handleRowSelect = vi.fn()
    render(
      <DataTable
        data={mockData}
        columns={mockColumns}
        selectable={true}
        onRowSelect={handleRowSelect}
      />
    )
    
    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1]) // First data row checkbox
    
    expect(handleRowSelect).toHaveBeenCalledWith([mockData[0]])
  })

  test('handles select all functionality', () => {
    const handleRowSelect = vi.fn()
    render(
      <DataTable
        data={mockData}
        columns={mockColumns}
        selectable={true}
        onRowSelect={handleRowSelect}
      />
    )
    
    const selectAllCheckbox = screen.getAllByRole('checkbox')[0]
    fireEvent.click(selectAllCheckbox)
    
    expect(handleRowSelect).toHaveBeenCalledWith(mockData)
  })

  test('handles sorting when column is sortable', () => {
    render(<DataTable data={mockData} columns={mockColumns} />)
    
    const nameHeader = screen.getByText('Name')
    fireEvent.click(nameHeader)
    
    // After clicking sort, the data should be sorted
    // Since both names start with different letters, order should change
    const rows = screen.getAllByRole('row')
    expect(rows[1]).toHaveTextContent('Jane Smith') // Jane comes before John alphabetically
  })

  test('does not sort when column is not sortable', () => {
    const nonSortableColumns = [
      { key: 'id', title: 'ID', dataIndex: 'id' as keyof TestData, sortable: false },
      { key: 'name', title: 'Name', dataIndex: 'name' as keyof TestData },
    ]
    
    render(<DataTable data={mockData} columns={nonSortableColumns} />)
    
    const idHeader = screen.getByText('ID')
    fireEvent.click(idHeader)
    
    // Should not change order since column is not sortable
    const rows = screen.getAllByRole('row')
    expect(rows[1]).toHaveTextContent('John Doe') // Original order
  })

  test('applies selected styling to selected rows', () => {
    const handleRowSelect = vi.fn()
    render(
      <DataTable
        data={mockData}
        columns={mockColumns}
        selectable={true}
        onRowSelect={handleRowSelect}
      />
    )
    
    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1]) // Select first row
    
    const firstRow = screen.getAllByRole('row')[1]
    expect(firstRow).toHaveClass('bg-blue-50')
  })
})
