interface LogoProps {
  height?: number
  inverse?: boolean
}

export function Logo({ height = 36, inverse }: LogoProps) {
  const src = inverse ? '/logos/teamify-lockup-white.svg' : '/logos/teamify-lockup.svg'
  return <img src={src} alt="Teamify" style={{ height }} className="w-auto" />
}
