import React from "react";

interface LoadingProps {
  isLoading: boolean;
}

function Loading<P>(WrappedComponent: React.ComponentType<P>) {
  return class extends React.Component<P & LoadingProps> {
    render() {
      const { isLoading, ...props } = this.props as LoadingProps;
      if (isLoading) {
        return <div>Loading...</div>;
      }
      return <WrappedComponent {...(props as P)} />;
    }
  };
}
export default Loading;
