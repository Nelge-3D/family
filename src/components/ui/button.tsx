type Props = React.ButtonHTMLAttributes<HTMLButtonElement>

export function Button({ className, ...props }: Props) {
  return (
    <button
      className={`px-4 py-2 rounded-xl font-semibold transition ${className}`}
      {...props}
    />
  )
}
