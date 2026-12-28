import SplitText from '@/components/SplitText'

export function JudulHalaman({ teks }: { teks: string }) {
  return (
    <div>
      <SplitText tag="h1" text={teks} trigger="load" splitType="words, chars" textAlign="left" delay={40} duration={0.7} className="text-4xl font-bold md:text-5xl" />
    </div>
  )
}
