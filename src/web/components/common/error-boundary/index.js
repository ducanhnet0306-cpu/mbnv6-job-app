'use client';

import { Component } from 'react';
import ErrorComponent from './error';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  resetError = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return <ErrorComponent onRetry={this.resetError} />;
    }

    return this.props.children;
  }
}
