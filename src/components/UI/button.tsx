import { twMerge } from 'tailwind-merge'

export function Button({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={twMerge('bg-primary text-white py-2 px-4 rounded hover:bg-primary-dark transition-colors duration-300', className)}
      {...props}
    >
      {children}
    </button>
  )
}