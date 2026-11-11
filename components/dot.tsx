type DotProps = {
  size?: number
  className?: string
}

export default function Dot({
  size = 50,
  className
}: DotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
    >
      <circle cx="50" cy="50" r="40" fill={'currentColor'} />
    </svg>
  )
}