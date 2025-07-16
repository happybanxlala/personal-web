import { useCallback, useEffect, useState } from 'react'
import { EmblaCarouselType } from 'embla-carousel-react'
import clsx from 'clsx'

type ButtonProps = {
  disabled: boolean
  onClick: () => void
  className?: string
}

export function PrevButton({ disabled, onClick, className }: ButtonProps) {
  return (
    <button
      className={clsx(
        'w-9 h-9 flex items-center justify-center rounded-full border',
        disabled && 'opacity-50',
        className
      )}
      type="button"
      onClick={onClick}
      disabled={disabled}
    >
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
    </button>
  )
}

export function NextButton({ disabled, onClick, className }: ButtonProps) {
  return (
    <button
      className={clsx(
        'w-9 h-9 flex items-center justify-center rounded-full border',
        disabled && 'opacity-50',
        className
      )}
      type="button"
      onClick={onClick}
      disabled={disabled}
    >
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </button>
  )
}

export function usePrevNextButtons(emblaApi: EmblaCarouselType | undefined) {
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true)

  const onPrevButtonClick = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const onNextButtonClick = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setPrevBtnDisabled(!emblaApi.canScrollPrev())
    setNextBtnDisabled(!emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
  }, [emblaApi, onSelect])

  return { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick }
}
