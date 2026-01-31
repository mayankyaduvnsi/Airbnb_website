import { useEffect, useMemo, useState } from 'react'
import Modal from '../../../components/ui/Modal'

function clampIndex(value, max) {
  if (max <= 0) return 0
  return Math.max(0, Math.min(max - 1, value))
}

export default function StoryImageViewer({ isOpen, onClose, images, title }) {
  const imageList = useMemo(() => images || [], [images])
  const [activeIndex, setActiveIndex] = useState(0)

  const activeImage = useMemo(() => imageList[activeIndex], [imageList, activeIndex])

  useEffect(() => {
    if (!isOpen) return undefined
    if (!imageList.length) return undefined

    const intervalId = setInterval(() => {
      setActiveIndex((currentIndex) => {
        const nextIndex = currentIndex + 1
        return nextIndex >= imageList.length ? 0 : nextIndex
      })
    }, 2800)

    return () => clearInterval(intervalId)
  }, [isOpen, imageList.length])

  function handleNext() {
    setActiveIndex((currentIndex) => clampIndex(currentIndex + 1, imageList.length))
  }

  function handlePrev() {
    setActiveIndex((currentIndex) => clampIndex(currentIndex - 1, imageList.length))
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title || 'Photos'}>
      <div className="flex flex-col gap-4">
        <div className="flex gap-1">
          {imageList.map((_, index) => (
            <div
              key={index}
              className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
            >
              <div
                className={[
                  'h-full bg-rose-600 transition-all duration-300',
                  index < activeIndex ? 'w-full' : index === activeIndex ? 'w-2/3' : 'w-0',
                ].join(' ')}
              />
            </div>
          ))}
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-900">
          {activeImage ? (
            <img src={activeImage} alt={title} className="h-[460px] w-full object-cover" />
          ) : (
            <div className="flex h-[460px] items-center justify-center text-sm text-slate-600 dark:text-slate-300">
              No images
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4">
            <button
              type="button"
              onClick={handlePrev}
              className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur transition hover:bg-white active:scale-[0.98]"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur transition hover:bg-white active:scale-[0.98]"
            >
              Next
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
          <span>
            Photo {imageList.length ? activeIndex + 1 : 0} of {imageList.length}
          </span>
          <button
            type="button"
            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
            onClick={() => setActiveIndex(0)}
          >
            Restart
          </button>
        </div>
      </div>
    </Modal>
  )
}
