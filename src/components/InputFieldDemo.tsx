import React from 'react'
import InputField from './InputField'

const InputFieldDemo = () => {
  const [basicValue, setBasicValue] = React.useState('')
  const [passwordValue, setPasswordValue] = React.useState('')

  return (
    <section className="relative">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl blur-3xl opacity-30"></div>
      <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">InputField Component</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Standard Input</h3>
            <InputField
              label="Full Name"
              placeholder="Enter your full name"
              value={basicValue}
              onChange={(e) => setBasicValue(e.target.value)}
              helperText="Basic input field example"
              showClearButton={true}
            />
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h3 className="text-lg font-semibold text-green-900 mb-4">Password Input</h3>
            <InputField
              label="Password"
              placeholder="Enter your password"
              value={passwordValue}
              onChange={(e) => setPasswordValue(e.target.value)}
              showPasswordToggle={true}
              variant="outlined"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default InputFieldDemo
