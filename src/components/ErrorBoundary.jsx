import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('UI crash captured:', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="glass-panel m-4 rounded-2xl p-6 text-slate-200">
          Something went wrong while rendering weather data. Please refresh and try again.
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
