import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { CONCEPTS } from '@/lib/concepts';
import signal from '@/public/concepts/signal.jpg';
import film from '@/public/concepts/film.jpg';
import lab from '@/public/concepts/lab.jpg';
import poster from '@/public/concepts/poster.jpg';
import system from '@/public/concepts/system.jpg';
import studio from '@/public/concepts/studio.jpg';
import field from '@/public/concepts/field.jpg';
import './gallery.css';

const THUMBS = { signal, film, lab, poster, system, studio, field };

export const metadata = { title: '디자인 시안', robots: { index: false } };

/** Preview-only index of the design options. Written in Korean for the reviewer. */
export default async function ConceptGallery({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="concept gal" lang="ko">
      <header className="gal-head">
        <p>B&amp;F · 홈페이지 리뉴얼</p>
        <h1>디자인 시안 {CONCEPTS.length}종</h1>
        <p className="gal-note">
          카드를 누르면 해당 시안이 열립니다. 시안 화면 아래의 검은 막대로 다른 시안으로 바로 넘어가거나 이
          목록으로 돌아올 수 있습니다. 문구는 모두 같고 디자인만 다릅니다.
        </p>
      </header>

      <ul className="gal-grid">
        {CONCEPTS.map((c) => (
          <li key={c.id}>
            <Link href={c.href} className="gal-card">
              <span className="gal-thumb">
                <Image src={THUMBS[c.id]} alt="" sizes="(max-width: 800px) 100vw, 50vw" placeholder="blur" />
              </span>
              <span className="gal-meta">
                <span className="gal-letter">{c.letter}</span>
                <span className="gal-text">
                  <strong>{c.name}</strong>
                  <span>{c.summary}</span>
                  <span className="dim">모션: {c.motion}</span>
                  {c.reference && <span className="dim">참고: {c.reference}</span>}
                </span>
                <span className="gal-open">열기 →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <footer className="gal-foot">
        <p>
          이 페이지와 시안들은 검토용이며 검색엔진에 노출되지 않습니다. 서비스·플랫폼·Data Science·문의 같은
          내부 페이지는 지금 A 디자인으로 되어 있고, 시안이 정해지면 전체를 그 디자인으로 맞춥니다.
        </p>
      </footer>
    </div>
  );
}
