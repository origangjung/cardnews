export function ActivityCard({ activity, onOpen }) {
  const { month, photo, posters, link, programFlow } = activity
  return (
    <article className={`activity-card activity-card--${activity.palette}`} id={`month-${month}`}>
      <header className="story-heading">
        <h1>{activity.newsTitle}</h1>
        <div className="byline"><strong>{activity.label}</strong><time>{activity.date}</time></div>
      </header>

      <section className="story-intro">
        <h2>{activity.programName}</h2>
        <p>{activity.kicker}</p>
        <p className="summary">{activity.summary}</p>
        {activity.applicationGuide && <p className="guide">신청 방법　{activity.applicationGuide}</p>}
        {link && <a href={link.href} target="_blank" rel="noreferrer">{link.label}</a>}
      </section>

      <div className={posters ? 'gallery posters' : 'gallery'}>
        {(posters ?? [photo]).map((item, index) => (
          <figure key={item.src}>
            <button onClick={() => onOpen(index)} aria-label={item.alt + ' 크게 보기'}>
              <img src={item.src} alt={item.alt} decoding="async" />
            </button>
            <figcaption>
              {item.title && <strong>{item.title}</strong>}
              {item.description ?? item.caption ?? activity.programName}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="details">
        {activity.points.map(point => (
          <section key={point.title}>
            <h2>{point.title}</h2>
            <p>{point.body}</p>
          </section>
        ))}
        {programFlow && (
          <section className="flow">
            <h2>프로그램 진행 흐름</h2>
            <p>{programFlow}</p>
          </section>
        )}
      </div>
      <blockquote>{activity.quote}</blockquote>
    </article>
  )
}
