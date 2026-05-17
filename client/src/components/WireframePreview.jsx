export default function WireframePreview({
  layout
}) {
  if (!layout?.rootNodes) return null

  const rootId = layout.rootNodes[0]

  const artboard =
    layout.nodes[rootId]

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%"
      }}
    >
      <div
        style={{
          position: "relative",

          width: "320px",
          height: "520px",

          background:
            artboard.data
              ?.backgroundColor ||
            "#ffffff",

          border:
            "2px solid #ccc",

          overflow: "hidden"
        }}
      >
        {artboard.children.map((id) => {
          const node =
            layout.nodes[id]

          return (
            <div
              key={id}
              style={{
                position: "absolute",

                left:
                  `${node.nx * 100}%`,

                top:
                  `${node.ny * 100}%`,

                width:
                  `${node.nw * 100}%`,

                height:
                  `${node.nh * 100}%`,

                background:
                  getNodeColor(node),

                border:
                  "1px solid rgba(0,0,0,0.2)",

                display: "flex",

                alignItems: "center",

                justifyContent: "center",

                textAlign: "center",

                overflow: "hidden",

                fontSize: "12px",

                padding: "4px",

                color: "#111"
              }}
            >
              {node.type === "text"
                ? node.data?.content
                : node.name}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function getNodeColor(node) {
  if (node.type === "image") {
    return "rgba(100,150,255,0.4)"
  }

  if (node.type === "text") {
    return "rgba(255,220,120,0.6)"
  }

  if (node.type === "shape") {
    return "rgba(255,100,100,0.5)"
  }

  return "#ddd"
}