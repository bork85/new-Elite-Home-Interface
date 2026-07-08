export function Button({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      className="bg-primary text-white py-2 px-4 rounded hover:bg-primary-dark transition-colors duration-300"
      onClick={onClick}
    >
      {children}
    </button>
  )
}