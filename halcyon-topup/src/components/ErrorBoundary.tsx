import React from 'react'
export class ErrorBoundary extends React.Component<React.PropsWithChildren, {hasError:boolean}> {
 state={hasError:false}
 static getDerivedStateFromError(){return {hasError:true}}
 render(){return this.state.hasError?<main className="error-screen"><span className="eyebrow">HALCYON / RECOVERY</span><h1>Something missed a beat.</h1><p>The page couldn't be displayed. Try refreshing or return to the home page.</p><a className="button button-dark" href="/">Back to home</a></main>:this.props.children}
}