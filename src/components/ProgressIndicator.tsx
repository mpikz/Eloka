type Props = { labels: readonly string[]; aktif: number; onPilih: (i: number) => void }

const dua = (n: number) => String(n).padStart(2, '0')

/** Vertikal di desktop, titik horizontal di layar kecil. */
export function ProgressIndicator({ labels, aktif, onPilih }: Props) {
  return (
    <div className="flex items-center justify-center gap-3 lg:flex-col">
      <ol className="relative flex lg:flex-col lg:before:absolute lg:before:inset-y-4 lg:before:left-1/2 lg:before:w-px lg:before:bg-foreground/30">
        {labels.map((label, i) => (
          <li key={label} className="relative">
            <button
              type="button"
              aria-label={`Wilayah ${label}`}
              aria-current={i === aktif ? 'step' : undefined}
              onClick={() => onPilih(i)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full"
            >
              <span
                className={
                  i === aktif
                    ? 'flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-all duration-700'
                    : 'size-2.5 rounded-full bg-foreground/60 transition-all duration-700'
                }
              >
                {i === aktif ? i + 1 : null}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <span className="hidden text-sm text-muted-foreground tabular-nums lg:mt-6 lg:block lg:-rotate-90">
        {dua(aktif + 1)}/{dua(labels.length)}
      </span>
    </div>
  )
}
