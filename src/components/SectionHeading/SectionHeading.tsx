import { Ornament } from '../Ornament/Ornament'

export const SectionHeading = ({ eyebrow, title, id, tone = 'dark', align = 'center' }: {
  eyebrow?: string; title: string; id?: string; tone?: 'dark' | 'light'; align?: 'center' | 'left'
}) => (
  <header className={`section-heading section-heading--${tone} section-heading--${align}`}>
    {eyebrow && <p className="eyebrow-script" data-reveal>{eyebrow}</p>}
    <h2 id={id} className="display-2" data-reveal>{title}</h2>
    <Ornament className="section-heading__ornament" />
  </header>
)
