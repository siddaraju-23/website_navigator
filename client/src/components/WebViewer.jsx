export default function WebViewer({ url }) {
  return (
    <div>
      <iframe src={url} title="viewer" className="w-full h-100 border" />

      {/* fallback */}
      <div className="text-center mt-2">
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 underline"
        >
          Open in new tab
        </a>
      </div>
    </div>
  );
}
