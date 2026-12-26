import React, { useEffect, useMemo, useRef, useState } from "react";
import useGithubSync from "../hooks/useGithubSync";
import styles from "../styles/Github.module.css";

const PROFILE_URL = "https://github.com/CarlCaraan";
const PLACEHOLDER_DAYS = Array.from({ length: 53 * 7 }, () => ({ level: 0 }));

// Calendar dates have no time zone, so format them in UTC to keep the day right.
const formatDay = (date, options) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    timeZone: "UTC",
    ...options,
  });

const plural = (count, word, many = `${word}s`) =>
  `${count.toLocaleString("en-US")} ${count === 1 ? word : many}`;

function timeAgo(iso, now) {
  const minutes = Math.max(0, Math.floor((now - Date.parse(iso)) / 60000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${plural(minutes, "minute")} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${plural(hours, "hour")} ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${plural(days, "day")} ago`;
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getStats(days) {
  let streak = 0;
  let longest = 0;
  let active = 0;
  let best = days[0];
  for (const day of days) {
    streak = day.count ? streak + 1 : 0;
    longest = Math.max(longest, streak);
    if (day.count) active += 1;
    if (day.count > best.count) best = day;
  }
  const lastDate = days[days.length - 1].date;
  const thisMonth = days
    .filter((day) => day.date.slice(0, 7) === lastDate.slice(0, 7))
    .reduce((sum, day) => sum + day.count, 0);

  return [
    [`In ${formatDay(lastDate, { month: "long" })}`, thisMonth],
    ["Active days", active],
    ["Longest streak", plural(longest, "day")],
    [
      best.count
        ? `Best day, ${formatDay(best.date, { month: "short", day: "numeric" })}`
        : "Best day",
      best.count,
    ],
  ];
}

const EMPTY_STATS = ["This month", "Active days", "Longest streak", "Best day"].map(
  (label) => [label, "–"]
);

function getMonths(days) {
  const months = [];
  for (let i = 0; i < days.length; i += 7) {
    const label = formatDay(days[i].date, { month: "short" });
    if (months[months.length - 1]?.label !== label) {
      months.push({ label, week: i / 7 });
    }
  }
  // Drop a label with no room before the next one or the right edge.
  return months.filter(
    ({ week }, i) => (months[i + 1]?.week ?? Math.ceil(days.length / 7)) - week > 2
  );
}

function ContributionGraph({ days, total, loaded }) {
  const panelRef = useRef(null);
  const scrollerRef = useRef(null);
  const [tip, setTip] = useState(null);
  const [inView, setInView] = useState(false);
  const months = useMemo(() => (loaded ? getMonths(days) : []), [days, loaded]);
  const weeks = Math.ceil(days.length / 7);

  // Light the graph up the first time it is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(panelRef.current);
    return () => observer.disconnect();
  }, []);

  // Small screens scroll sideways. Start at the newest week.
  useEffect(() => {
    const scroller = scrollerRef.current;
    scroller.scrollLeft = scroller.scrollWidth;
  }, [loaded]);

  // Scrolling the page closes a tooltip that a tap left open.
  useEffect(() => {
    if (!tip) return;
    const close = () => setTip(null);
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, [tip]);

  const showTip = (e) => {
    const day = days[e.target.dataset.index];
    if (!day?.date) return setTip(null);
    const cell = e.target.getBoundingClientRect();
    const panel = panelRef.current.getBoundingClientRect();
    // Keep the 10rem wide tooltip inside the panel.
    const x = cell.left + cell.width / 2 - panel.left;
    setTip({
      day,
      x: Math.min(Math.max(x, 88), panel.width - 88),
      y: cell.top - panel.top,
    });
  };

  return (
    <div
      ref={panelRef}
      className={`${styles.panel} relative mt-8 rounded-2xl p-4 sm:p-6 lg:mt-12`}
      onPointerLeave={(e) => {
        // A finger "leaves" as soon as it lifts, so a tapped tooltip stays open.
        if (e.pointerType === "mouse") setTip(null);
      }}
    >
      <div className="flex gap-3">
        <div
          aria-hidden="true"
          className={`${styles.weekdays} text-xs text-grayLighter dark:text-grayLightest`}
        >
          <span className="row-start-3">Mon</span>
          <span className="row-start-5">Wed</span>
          <span className="row-start-7">Fri</span>
        </div>
        <div
          ref={scrollerRef}
          className={`${styles.scroller} min-w-0 flex-1`}
          tabIndex={0}
          role="group"
          aria-label="Contribution graph, scrolls sideways on small screens"
          onScroll={() => setTip(null)}
        >
          <div
            className={styles.grid}
            style={{ "--weeks": weeks }}
            data-lit={loaded && inView}
            role="img"
            aria-label={
              loaded
                ? `${plural(total, "GitHub contribution")} in the last 12 months`
                : "GitHub contributions are loading"
            }
            onPointerOver={showTip}
          >
            {months.map(({ label, week }) => (
              <span
                key={week}
                className="whitespace-nowrap text-xs leading-none text-grayLighter dark:text-grayLightest"
                style={{ gridRow: 1, gridColumn: `${week + 1} / span 3` }}
              >
                {label}
              </span>
            ))}
            {days.map((day, i) => (
              <span
                key={i}
                data-index={i}
                data-level={day.level}
                className={styles.cell}
                style={{
                  gridRow: (i % 7) + 2,
                  gridColumn: Math.floor(i / 7) + 1,
                  "--week": Math.floor(i / 7),
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-4 flex items-center justify-end gap-1 text-xs text-grayLighter dark:text-grayLightest"
      >
        <span className="mr-1">Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span key={level} data-level={level} className={styles.swatch} />
        ))}
        <span className="ml-1">More</span>
      </div>

      {tip && (
        <div className={styles.tooltip} style={{ left: tip.x, top: tip.y }}>
          <strong className="block font-sansSB">
            {tip.day.count ? plural(tip.day.count, "contribution") : "No contributions"}
          </strong>
          {formatDay(tip.day.date, { month: "short", day: "numeric", year: "numeric" })}
        </div>
      )}
    </div>
  );
}

function GithubSection() {
  const { data, failed, sync } = useGithubSync();
  const [now, setNow] = useState(0);

  // Keeps "2 minutes ago" true while the page stays open.
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 30 * 1000);
    return () => clearInterval(timer);
  }, [data]);

  const stats = useMemo(() => (data ? getStats(data.days) : EMPTY_STATS), [data]);

  return (
    <div id="github" className="scroll-mt-20 mt-20 lg:mt-32">
      {/* Start Heading */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="font-sansSB text-2xl leading-tight text-black [text-wrap:balance] sm:text-4xl dark:text-white">
            {data
              ? `${plural(data.total, "contribution")} in the last 12 months`
              : "GitHub contributions"}
          </h3>
          <p className="mt-3 flex items-center gap-2 text-sm text-grayLight sm:text-base dark:text-grayLightest">
            <span
              aria-hidden="true"
              className={styles.status}
              data-live={Boolean(data) && !failed}
            />
            {data
              ? `Synced from GitHub ${timeAgo(data.syncedAt, now)}`
              : failed
              ? "Couldn't reach GitHub right now"
              : "Syncing with GitHub"}
            {failed && !data && (
              <button
                type="button"
                onClick={sync}
                className="font-sansSB underline hover:no-underline"
              >
                Try again
              </button>
            )}
          </p>
        </div>
        <a
          href={PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="outline-btn shrink-0 self-start md:self-auto"
        >
          View GitHub profile
        </a>
      </div>
      {/* End Heading */}

      <ContributionGraph
        days={data?.days ?? PLACEHOLDER_DAYS}
        total={data?.total ?? 0}
        loaded={Boolean(data)}
      />

      {/* Start Stats and Activity */}
      <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-2 lg:gap-16">
        <dl className="grid grid-cols-2 content-start gap-x-6 gap-y-8">
          {stats.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-sm text-grayLight sm:text-base dark:text-grayLightest">
                {label}
              </dt>
              <dd className="font-sansSB text-2xl tabular-nums text-black sm:text-4xl dark:text-white">
                {typeof value === "number" ? value.toLocaleString("en-US") : value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="min-h-[15rem]">
          <h4 className="font-sansSB text-lg text-black sm:text-xl dark:text-white">
            Recent activity
          </h4>
          {data && !data.activity.length ? (
            <p className="mt-4 text-sm text-grayLight sm:text-base dark:text-grayLightest">
              No recent public activity.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-grayLight/20 dark:divide-grayLightest/20">
              {data?.activity.map(({ repo, at, pushes }) => (
                <li
                  key={`${repo}-${at}`}
                  className="flex items-baseline justify-between gap-4 py-3 text-sm sm:text-base"
                >
                  <span className="min-w-0 break-words text-black dark:text-white">
                    {plural(pushes, "push", "pushes")} to{" "}
                    <span className="font-sansSB">{repo}</span>
                  </span>
                  <time
                    dateTime={at}
                    className="shrink-0 text-sm text-grayLighter dark:text-grayLightest"
                  >
                    {timeAgo(at, now)}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {/* End Stats and Activity */}
    </div>
  );
}

export default GithubSection;
