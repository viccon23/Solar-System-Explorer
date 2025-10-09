# Task: Create Main App Component and Entry Point

**1. Description**

Set up the root App component that brings together the SolarSystemScene and SimulationControls, and configure the application entry point (main.tsx) with proper initialization.

**2. Parent Feature**

*   [feature-1/PRD.md](../PRD.md)

**3. Acceptance Criteria**

*   App.tsx renders SolarSystemScene and SimulationControls
*   main.tsx properly initializes React and mounts the App
*   HTML template (index.html) has appropriate title and metadata
*   Application loads without errors
*   Global styles are applied
*   Component has integration tests

**4. Files to be Modified/Created**

*   `src/App.tsx` (CREATE)
*   `src/App.css` (CREATE)
*   `src/main.tsx` (CREATE)
*   `index.html` (CREATE)

**5. Dependencies**

*   Task 7 (SolarSystemScene component)
*   Task 8 (SimulationControls component)

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Create App component**
    - File: `src/App.tsx`
    - Algorithm:
        - Import SolarSystemScene and SimulationControls
        - Render layout:
        ```tsx
        import SolarSystemScene from './features/SolarSystemScene'
        import SimulationControls from './components/SimulationControls'
        import './App.css'

        function App() {
          return (
            <div className="app">
              <SolarSystemScene />
              <SimulationControls />
            </div>
          )
        }

        export default App
        ```

2.  **Create global styles**
    - File: `src/App.css`
    - Algorithm:
        ```css
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html, body, #root {
          width: 100%;
          height: 100%;
          overflow: hidden;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
            'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
            sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .app {
          width: 100%;
          height: 100%;
          position: relative;
        }

        /* Tooltip styles for planet labels */
        .planet-label {
          background: rgba(0, 0, 0, 0.8);
          color: white;
          padding: 6px 12px;
          border-radius: 4px;
          font-size: 14px;
          white-space: nowrap;
          pointer-events: none;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
        ```

3.  **Create entry point**
    - File: `src/main.tsx`
    - Algorithm:
        ```tsx
        import React from 'react'
        import ReactDOM from 'react-dom/client'
        import App from './App'
        import './App.css'

        ReactDOM.createRoot(document.getElementById('root')!).render(
          <React.StrictMode>
            <App />
          </React.StrictMode>
        )
        ```

4.  **Create HTML template**
    - File: `index.html`
    - Algorithm:
        ```html
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <link rel="icon" type="image/svg+xml" href="/vite.svg" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <meta name="description" content="Interactive 3D visualization of the solar system" />
            <title>3D Solar System Explorer</title>
          </head>
          <body>
            <div id="root"></div>
            <script type="module" src="/src/main.tsx"></script>
          </body>
        </html>
        ```

5.  **Add error boundary (optional but recommended)**
    - File: `src/components/ErrorBoundary.tsx`
    - Algorithm:
        - Create error boundary class component:
        ```tsx
        import React, { Component, ErrorInfo, ReactNode } from 'react'

        interface Props {
          children: ReactNode
        }

        interface State {
          hasError: boolean
          error?: Error
        }

        class ErrorBoundary extends Component<Props, State> {
          constructor(props: Props) {
            super(props)
            this.state = { hasError: false }
          }

          static getDerivedStateFromError(error: Error): State {
            return { hasError: true, error }
          }

          componentDidCatch(error: Error, errorInfo: ErrorInfo) {
            console.error('Application error:', error, errorInfo)
          }

          render() {
            if (this.state.hasError) {
              return (
                <div style={{ padding: 20, color: 'white', background: '#000' }}>
                  <h1>Something went wrong</h1>
                  <p>{this.state.error?.message}</p>
                </div>
              )
            }

            return this.props.children
          }
        }

        export default ErrorBoundary
        ```
        - Wrap App in ErrorBoundary in main.tsx

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: App should render SolarSystemScene component
    *   Test case 2: App should render SimulationControls component
    *   Test case 3: main.tsx should call ReactDOM.createRoot with correct element

*   **7.2. Isolated Tests:**
    *   Not applicable

*   **7.3. Integration Tests:**
    *   Test case 1: Full application smoke test - render App, verify no errors
    *   Test case 2: Verify SolarSystemScene and SimulationControls are both visible
    *   Test case 3: Verify Three.js canvas is rendered and taking full viewport
    *   Test case 4: Verify controls overlay is positioned correctly
    *   Test case 5: Let application run for 10 seconds, verify no performance degradation or errors
