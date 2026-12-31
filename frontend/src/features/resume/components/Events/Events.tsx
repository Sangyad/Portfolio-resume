import { useState } from 'react'
import { SectionHeading } from '../SectionHeading/SectionHeading'
import { FilterBar } from '../FilterBar/FilterBar'
import type { Event } from '../../types'
import styles from './Events.module.css'

type EventsProps = {
  items: Event[]
  allTags: string[]
  totalCount: number
  query: string
  tag: string | null
  onQueryChange: (value: string) => void
  onTagChange: (tag: string | null) => void
  onReset: () => void
}

function dateParts(value: string) {
  const date = new Date(`${value}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) {
    return { month: value, day: '', year: '' }
  }

  return {
    month: date.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }),
    day: String(date.getUTCDate()).padStart(2, '0'),
    year: String(date.getUTCFullYear()),
  }
}

export function Events({
  items,
  allTags,
  totalCount,
  query,
  tag,
  onQueryChange,
  onTagChange,
  onReset,
}: EventsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section id="events" aria-labelledby="events-heading" className={styles.section}>
      <div className="shell">
        <SectionHeading eyebrow="08 / events" title="Events" headingId="events-heading" />

        <FilterBar
          idPrefix="events"
          query={query}
          tag={tag}
          tags={allTags}
          onQueryChange={onQueryChange}
          onTagChange={onTagChange}
          onReset={onReset}
          resultCount={items.length}
          totalCount={totalCount}
        />

        {items.length === 0 ? (
          <p className={styles.empty}>// no events match this filter</p>
        ) : (
          <ol className={styles.list}>
            {items.map((event, index) => {
              const expanded = expandedId === event.id
              const panelId = `event-panel-${event.id}`
              const buttonId = `event-button-${event.id}`
              const { month, day, year } = dateParts(event.date)

              return (
                <li key={event.id} className={styles.item}>
                  <article className={styles.card}>
                    <time className={styles.date} dateTime={event.date}>
                      <span className={styles.month}>{month}</span>
                      <span className={styles.day}>{day}</span>
                      <span className={styles.year}>{year}</span>
                    </time>

                    <div className={styles.content}>
                      <div className={styles.cardTop}>
                        <span className={styles.kind}>
                          <span className={styles.kindDot} aria-hidden="true" />
                          {event.kind}
                        </span>
                        <span className={styles.index} aria-hidden="true">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className={styles.title}>{event.name}</h3>
                      <p className={styles.location}>{event.location}</p>
                      <p className={styles.summary}>{event.summary}</p>

                      <div className={styles.footer}>
                        <ul className={styles.tags}>
                          {event.tags.map((item) => (
                            <li key={item} className={styles.tag}>
                              {item}
                            </li>
                          ))}
                        </ul>

                        <button
                          type="button"
                          id={buttonId}
                          className={styles.toggle}
                          aria-expanded={expanded}
                          aria-controls={panelId}
                          aria-label={`${expanded ? 'Hide' : 'Show'} takeaway: ${event.name}`}
                          onClick={() => setExpandedId(expanded ? null : event.id)}
                        >
                          <span>{expanded ? 'less' : 'takeaway'}</span>
                          <span className={styles.icon} data-open={expanded} aria-hidden="true" />
                        </button>
                      </div>

                      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded}>
                        <p className={styles.outcome}>
                          <span className={styles.outcomeLabel}>takeaway</span>
                          {event.outcome}
                        </p>
                      </div>
                    </div>
                  </article>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </section>
  )
}
