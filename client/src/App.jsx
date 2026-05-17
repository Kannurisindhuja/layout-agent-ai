import "./index.css"

import ChatWindow from "./components/ChatWindow"
import ChatInput from "./components/ChatInput"
import JsonViewer from "./components/JsonViewer"
import WireframePreview from "./components/WireframePreview"

import { useLayoutAgent }
from "./hooks/useLayoutAgent"

function App() {
  const {
    layout,
    messages,
    sendMessage
  } = useLayoutAgent()

  return (
    <div className="app-container">

      <div className="left-panel">
        <h1 className="title">
          AI Layout Agent
        </h1>

        <ChatWindow
          messages={messages}
        />

        <ChatInput
          onSend={sendMessage}
        />
      </div>

      <div className="right-panel">

        <h2 className="section-title">
          JSON Viewer
        </h2>

        <JsonViewer data={layout} />

        <h2 className="section-title">
          Wireframe Preview
        </h2>

        <div className="preview-container">
          <WireframePreview
            layout={layout}
          />
        </div>

      </div>
    </div>
  )
}

export default App