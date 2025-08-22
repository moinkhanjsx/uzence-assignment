import type { Meta, StoryObj } from '@storybook/react'
import InputField from '../components/InputField'
import { useState } from 'react'

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'text' },
    onChange: { action: 'changed' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    helperText: { control: 'text' },
    errorMessage: { control: 'text' },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outlined', 'ghost'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Name',
    placeholder: 'Enter your name',
    helperText: 'Please enter your full name',
  },
}

export const WithValue: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    value: 'john@example.com',
    helperText: 'We\'ll never share your email with anyone else.',
  },
}

export const ErrorState: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    errorMessage: 'Invalid email format',
    invalid: true,
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    placeholder: 'This is disabled',
    disabled: true,
    value: 'Cannot edit',
  },
}

export const Outlined: Story = {
  args: {
    label: 'Outlined Input',
    placeholder: 'Outlined style',
    variant: 'outlined',
  },
}

export const Ghost: Story = {
  args: {
    label: 'Ghost Input',
    placeholder: 'Ghost style',
    variant: 'ghost',
  },
}

export const Small: Story = {
  args: {
    label: 'Small Input',
    placeholder: 'Small size',
    size: 'sm',
  },
}

export const Large: Story = {
  args: {
    label: 'Large Input',
    placeholder: 'Large size',
    size: 'lg',
  },
}

export const Loading: Story = {
  args: {
    label: 'Loading Input',
    placeholder: 'This is loading...',
    loading: true,
    helperText: 'Input is currently loading data',
  },
}

export const Interactive: Story = {
  render: (args) => {
    const [value, setValue] = useState('')
    
    return (
      <div className="w-80 space-y-4">
        <InputField
          {...args}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <p className="text-sm text-gray-600">Current value: "{value}"</p>
      </div>
    )
  },
  args: {
    label: 'Interactive Input',
    placeholder: 'Type something...',
    helperText: 'This input is interactive',
  },
}
