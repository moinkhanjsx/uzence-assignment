import { render, screen, fireEvent } from '@testing-library/react'
import InputField from '../../components/InputField'

describe('InputField Component', () => {
  test('renders input field with label', () => {
    const handleChange = vi.fn()
    render(<InputField label="Test Label" placeholder="Test placeholder" onChange={handleChange} />)
    
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Test placeholder')).toBeInTheDocument()
  })

  test('handles value changes', () => {
    const handleChange = vi.fn()
    render(<InputField value="test" onChange={handleChange} />)
    
    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'new value' } })
    
    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  test('shows helper text when provided', () => {
    const handleChange = vi.fn()
    render(<InputField helperText="This is helper text" onChange={handleChange} />)
    
    expect(screen.getByText('This is helper text')).toBeInTheDocument()
  })

  test('shows error message when invalid', () => {
    const handleChange = vi.fn()
    render(<InputField errorMessage="This is an error" invalid={true} onChange={handleChange} />)
    
    expect(screen.getByText('This is an error')).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toHaveClass('border-red-300')
  })

  test('disables input when disabled prop is true', () => {
    const handleChange = vi.fn()
    render(<InputField disabled={true} onChange={handleChange} />)
    
    const input = screen.getByRole('textbox')
    expect(input).toBeDisabled()
    expect(input).toHaveClass('bg-gray-100')
  })

  test('applies correct size classes', () => {
    const handleChange = vi.fn()
    const { container: smallContainer } = render(<InputField size="sm" onChange={handleChange} />)
    const { container: mediumContainer } = render(<InputField size="md" onChange={handleChange} />)
    const { container: largeContainer } = render(<InputField size="lg" onChange={handleChange} />)
    
    expect(smallContainer.querySelector('input')).toHaveClass('text-sm')
    expect(mediumContainer.querySelector('input')).toHaveClass('text-base')
    expect(largeContainer.querySelector('input')).toHaveClass('text-lg')
  })

  test('applies correct variant classes', () => {
    const handleChange = vi.fn()
    const { container: filledContainer } = render(<InputField variant="filled" onChange={handleChange} />)
    const { container: outlinedContainer } = render(<InputField variant="outlined" onChange={handleChange} />)
    const { container: ghostContainer } = render(<InputField variant="ghost" onChange={handleChange} />)
    
    expect(filledContainer.querySelector('input')).toHaveClass('bg-gray-50')
    expect(outlinedContainer.querySelector('input')).toHaveClass('bg-white')
    expect(ghostContainer.querySelector('input')).toHaveClass('bg-transparent')
  })

  test('shows loading state correctly', () => {
    const handleChange = vi.fn()
    render(<InputField loading={true} onChange={handleChange} />)
    
    const input = screen.getByRole('textbox')
    expect(input).toBeDisabled()
    expect(input).toHaveClass('bg-gray-100')
    expect(input).toHaveAttribute('aria-busy', 'true')
    
    // Check for loading spinner
    const spinner = document.querySelector('.animate-spin')
    expect(spinner).toBeInTheDocument()
  })
})
