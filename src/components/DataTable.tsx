import React, { useState, useCallback } from 'react'
import { DataTableProps, Column, SortConfig } from '../types'

const DataTable = <T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) => {
  const [selectedRows, setSelectedRows] = useState<T[]>([])
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null)

  const handleSort = useCallback((column: Column<T>) => {
    if (!column.sortable) return

    let direction: 'asc' | 'desc' = 'asc'
    if (sortConfig && sortConfig.key === column.key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }

    setSortConfig({ key: column.key, direction })
  }, [sortConfig])

  const handleRowSelect = useCallback((row: T, checked: boolean) => {
    let newSelectedRows: T[]
    
    const rowId = (row as any).id || JSON.stringify(row)
    
    if (checked) {
      const isAlreadySelected = selectedRows.some(selectedRow => {
        const selectedRowId = (selectedRow as any).id || JSON.stringify(selectedRow)
        return selectedRowId === rowId
      })
      
      newSelectedRows = isAlreadySelected ? selectedRows : [...selectedRows, row]
    } else {
      newSelectedRows = selectedRows.filter(selectedRow => {
        const selectedRowId = (selectedRow as any).id || JSON.stringify(selectedRow)
        return selectedRowId !== rowId
      })
    }
    
    setSelectedRows(newSelectedRows)
    onRowSelect?.(newSelectedRows)
  }, [selectedRows, onRowSelect])

  const handleSelectAll = useCallback((checked: boolean) => {
    const newSelectedRows = checked ? [...data] : []
    setSelectedRows(newSelectedRows)
    onRowSelect?.(newSelectedRows)
  }, [data, onRowSelect])

  const isAllSelected = data.length > 0 && selectedRows.length === data.length
  const isIndeterminate = selectedRows.length > 0 && selectedRows.length < data.length

  const sortedData = React.useMemo(() => {
    if (!sortConfig) return data

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof T]
      const bValue = b[sortConfig.key as keyof T]

      // Simple comparison for strings and numbers
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        const comparison = aValue.toLowerCase().localeCompare(bValue.toLowerCase())
        return sortConfig.direction === 'asc' ? comparison : -comparison
      }
      
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue
      }

      // Fallback to string comparison
      const comparison = String(aValue).localeCompare(String(bValue))
      return sortConfig.direction === 'asc' ? comparison : -comparison
    })
  }, [data, sortConfig])

  const getSortIcon = (columnKey: string) => {
    if (!sortConfig || sortConfig.key !== columnKey) {
      return <span className="text-gray-400">↕</span>
    }
    return sortConfig.direction === 'asc' ? <span className="text-blue-600">↑</span> : <span className="text-blue-600">↓</span>
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading data...</span>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-sm font-medium text-gray-900">No data</h3>
        <p className="mt-1 text-sm text-gray-500">No data available to display.</p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden border border-gray-200 rounded-lg">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {selectable && (
                <th scope="col" className="px-6 py-3 text-left">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      ref={(ref) => {
                        if (ref) {
                          ref.indeterminate = isIndeterminate
                        }
                      }}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      aria-label="Select all rows"
                    />
                  </div>
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase ${
                    column.sortable ? 'cursor-pointer hover:bg-gray-100' : ''
                  }`}
                  onClick={() => column.sortable && handleSort(column)}
                >
                  <div className="flex items-center space-x-1">
                    <span>{column.title}</span>
                    {column.sortable && <span className="ml-1">{getSortIcon(column.key)}</span>}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedData.map((row, rowIndex) => {
              const rowId = (row as any).id || JSON.stringify(row)
              const isSelected = selectedRows.some(selectedRow => {
                const selectedRowId = (selectedRow as any).id || JSON.stringify(selectedRow)
                return selectedRowId === rowId
              })
              return (
                <tr
                  key={rowIndex}
                  className={`hover:bg-gray-50 ${isSelected ? 'bg-blue-50' : ''}`}
                >
                  {selectable && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => handleRowSelect(row, e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        aria-label={`Select row ${rowIndex + 1}`}
                      />
                    </td>
                  )}
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                    >
                      {String(row[column.dataIndex] || '')}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DataTable
