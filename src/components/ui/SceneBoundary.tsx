import { Component, Suspense, type ReactNode } from 'react'

/** Wraps a 3D scene. If the model or WebGL fails, the section switches to its still image instead of breaking the page. */
export default class SceneBoundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFail() }
  render() { return this.state.failed ? null : <Suspense fallback={null}>{this.props.children}</Suspense> }
}
