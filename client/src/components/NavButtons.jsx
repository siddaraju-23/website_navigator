export default function NavButtons({ index, setIndex, total }) {
  return (
    <div className="text-center my-4">
      <button
        onClick={() => setIndex(index - 1)}
        disabled={index === 0}
        className="px-4 py-2 bg-blue-500 text-white mx-2 rounded"
      >
        Prev
      </button>

      <span>
        {index + 1} / {total}
      </span>

      <button
        onClick={() => setIndex(index + 1)}
        disabled={index === total - 1}
        className="px-4 py-2 bg-green-500 text-white mx-2 rounded"
      >
        Next
      </button>
    </div>
  );
}
