import { Component } from 'react';
import ErrorComponent from './error';
import { withRouter } from 'next/router';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  // componentDidCatch(error, errorInfo) {
  //   // Log error to service.
  //   console.log(error, errorInfo);
  // }

  componentDidMount() {
    this.props.router.events.on('routeChangeComplete', this.onRouteChanged);
  }

  componentWillUnmount() {
    this.props.router.events.off('routeChangeComplete', this.onRouteChanged);
  }

  onRouteChanged = url => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return <ErrorComponent />;
    }

    return this.props.children;
  }
}

export default withRouter(ErrorBoundary);
