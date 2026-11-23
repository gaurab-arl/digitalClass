import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'
import { buttonClass, sectionClass } from './styles'

type HeroProps = {
  onWatchDemo: () => void
}

function Hero({ onWatchDemo }: HeroProps) {
  return (
    <section className={`${sectionClass} grid min-h-[620px] grid-cols-[.92fr_1.08fr] items-center gap-6 py-[18px] pb-9 max-[980px]:min-h-0 max-[980px]:grid-cols-1 max-[980px]:pt-3`}>
      <div>
        <h1 className="m-0 max-w-[560px] text-[clamp(46px,5.5vw,72px)] leading-[1.05] font-extrabold tracking-[-.045em] text-[#1b1744] max-[760px]:text-[44px]">
          Learn Smarter, Together.
        </h1>
        <p className="mt-[18px] mb-0 max-w-[420px] text-[17px] leading-[1.6] text-[#6d6890]">
          An AI-powered classroom for modern education. One place for classes, study help and the work that usually gets lost between tools.
        </p>
        <div className="mt-7 flex items-center gap-2">
          <Link className={`${buttonClass} min-h-12 px-5`} to="/signup">
            Start Learning <ArrowRight size={16} />
          </Link>
          <button
            className="inline-flex min-h-12 items-center gap-2.5 border-0 bg-transparent px-1 text-[14.5px] font-bold text-[#2d2952]"
            type="button"
            onClick={onWatchDemo}
          >
            <span className="grid size-9 place-items-center rounded-full bg-white text-[#2d2952] shadow-[0_6px_16px_rgba(70,60,140,.12)]">
              <Play size={14} fill="currentColor" />
            </span>{' '}
            Watch Demo
          </button>
        </div>
      </div>
      <div className="relative min-h-[460px] max-[980px]:min-h-0">
        <img src='/images/hero.png' className="w-full h-full object-cover" alt="Hero" />
      </div>
    </section>
  )
}

export default Hero
