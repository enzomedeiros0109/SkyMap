import { QueryErrorResetBoundary } from "@tanstack/react-query"
import { Component, Suspense, type ReactNode } from "react"

type BoundaryProps = {
   children: ReactNode
   label: string
   onReset: () => void
}

type BoundaryState = {
   hasError: boolean
}

class QueryErrorBoundary extends Component<BoundaryProps, BoundaryState> {
   state: BoundaryState = { hasError: false }

   static getDerivedStateFromError(): BoundaryState {
      return { hasError: true }
   }

   reset = () => {
      this.props.onReset()
      this.setState({ hasError: false })
   }

   render() {
      if (this.state.hasError) {
         return (
            <div role="alert" className="rounded-xl border border-border bg-card p-6">
               <p>Could not load {this.props.label}.</p>
               <button type="button" onClick={this.reset} className="mt-3 cursor-pointer underline">
                  Retry
               </button>
            </div>
         )
      }

      return this.props.children
   }
}

type Props = {
   children: ReactNode
   fallback: ReactNode
   label: string
}

export default function QuerySection({ children, fallback, label }: Props) {
   return (
      <QueryErrorResetBoundary>
         {({ reset }) => (
            <QueryErrorBoundary label={label} onReset={reset}>
               <Suspense fallback={fallback}>{children}</Suspense>
            </QueryErrorBoundary>
         )}
      </QueryErrorResetBoundary>
   )
}
