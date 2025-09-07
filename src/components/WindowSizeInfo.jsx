import useWindowSize from "../hooks/useWindowSize";

export default function WindowSizeInfo() {
  const { width, height } = useWindowSize();

  return (
    <div style={{ padding: "1rem" }}>
      <p>📏 Width: {width}px | Height: {height}px</p>
      <p>{width < 768 ? "📱 Mobile View" : "💻 Desktop View"}</p>
    </div>
  );
}
