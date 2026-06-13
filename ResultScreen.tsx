import type { CompleteResult, RankedItem } from '../types';

interface ResultScreenProps {
  result: CompleteResult;
  onRestart: () => void;
}

function scoreMax(items: RankedItem[]): number {
  return Math.max(1, ...items.map((item) => item.score));
}

function RankingBars({ items, maxLabel }: { items: RankedItem[]; maxLabel?: string }) {
  const max = scoreMax(items);
  return (
    <div className="ranking-list">
      {items.map((item) => (
        <div className="ranking-row" key={item.name}>
          <div className="ranking-topline">
            <strong>{item.name}</strong>
            <span>{item.score}{maxLabel ?? ''}</span>
          </div>
          <div className="rank-track">
            <div className="rank-fill" style={{ width: `${Math.max(6, (item.score / max) * 100)}%` }} />
          </div>
          {item.note && <p>{item.note}</p>}
        </div>
      ))}
    </div>
  );
}

export default function ResultScreen({ result, onRestart }: ResultScreenProps) {
  const copyResult = async () => {
    try {
      await navigator.clipboard.writeText(result.copyText);
      alert('Hasil sudah disalin.');
    } catch {
      alert('Salin otomatis gagal. Blok teks hasil, lalu salin manual.');
    }
  };

  return (
    <main className="screen result-screen">
      <section className="result-hero card">
        <div>
          <p className="eyebrow">Hasil utama</p>
          <h2>{result.mainMBTI}</h2>
          <p className="summary-text">{result.summary}</p>
        </div>
        <div className="main-result-grid">
          <div>
            <span>Confidence</span>
            <strong>{result.confidence}%</strong>
          </div>
          <div>
            <span>Stack</span>
            <strong>{result.stack.join('–')}</strong>
          </div>
          <div>
            <span>Enneagram</span>
            <strong>{result.enneagram.mainType} {result.enneagram.wing}</strong>
          </div>
        </div>
        <div className="result-actions">
          <button className="primary-button" type="button" onClick={copyResult}>Salin hasil</button>
          <button className="ghost-button" type="button" onClick={onRestart}>Ulangi tes</button>
        </div>
      </section>

      <section className="card">
        <h3>Top 3 MBTI</h3>
        <div className="type-grid">
          {result.topMBTI.map((item) => (
            <article className="type-card" key={item.type}>
              <div className="type-head">
                <strong>{item.type}</strong>
                <span>{item.score}</span>
              </div>
              <p><b>Cocok:</b> {item.fitReason}</p>
              <p><b>Kurang cocok:</b> {item.weakReason}</p>
              <p><b>Fungsi pendukung:</b> {item.supportFunctions}</p>
              <p><b>Ambigu:</b> {item.ambiguity}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>Ranking Fungsi Kognitif</h3>
        <div className="function-list">
          {result.functions.map((item) => (
            <article className="function-card" key={item.key}>
              <div className="type-head">
                <strong>{item.key}</strong>
                <span>{item.score} · {item.state}</span>
              </div>
              <div className="rank-track">
                <div className="rank-fill" style={{ width: `${Math.max(7, (item.score / Math.max(1, result.functions[0].score)) * 100)}%` }} />
              </div>
              <p><b>Arti:</b> {item.meaning}</p>
              <p><b>Muncul sebagai:</b> {item.appearance}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>Enneagram</h3>
        <div className="split-grid">
          <div>
            <h4>Top 3</h4>
            <RankingBars items={result.enneagram.topThree} />
          </div>
          <div className="detail-list">
            <p><b>Wing:</b> {result.enneagram.wing}</p>
            <p><b>Instinctual stacking:</b> {result.enneagram.instinctStacking}</p>
            <p><b>Tritype:</b> {result.enneagram.tritype}</p>
            <p><b>Hidden fear:</b> {result.enneagram.hiddenFear}</p>
            <p><b>Main desire:</b> {result.enneagram.mainDesire}</p>
            <p><b>Defense mechanism:</b> {result.enneagram.defenseMechanism}</p>
            <p><b>Pola sehat:</b> {result.enneagram.healthyPattern}</p>
            <p><b>Pola stres:</b> {result.enneagram.stressPattern}</p>
            <p><b>Hubungan dengan MBTI:</b> {result.enneagram.mbtiConnection}</p>
          </div>
        </div>
      </section>

      <section className="card">
        <h3>Big Five</h3>
        <div className="bigfive-grid">
          {result.bigFive.map((item) => (
            <article className="mini-card" key={item.trait}>
              <div className="type-head">
                <strong>{item.label}</strong>
                <span>{item.level}</span>
              </div>
              <p>{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>Tipologi Lain</h3>
        <div className="split-grid four">
          <div>
            <h4>Temperament</h4>
            <RankingBars items={result.other.temperament} />
          </div>
          <div>
            <h4>Socionics</h4>
            <RankingBars items={result.other.socionics} />
          </div>
          <div>
            <h4>Attitudinal Psyche</h4>
            <RankingBars items={result.other.psyche} />
          </div>
          <div>
            <h4>Moral alignment</h4>
            <RankingBars items={result.other.moral} />
          </div>
        </div>
      </section>

      <section className="card">
        <h3>Pola Pribadi</h3>
        <div className="pattern-grid">
          <p><b>Saat konflik:</b> {result.patterns.conflict}</p>
          <p><b>Saat menyukai seseorang:</b> {result.patterns.likingSomeone}</p>
          <p><b>Saat merasa ditolak:</b> {result.patterns.rejection}</p>
          <p><b>Saat stres:</b> {result.patterns.stress}</p>
          <p><b>Yang dihindari:</b> {result.patterns.avoided}</p>
          <p><b>Yang diam-diam dibutuhkan:</b> {result.patterns.secretlyNeeded}</p>
          <p><b>Lingkungan yang membuat berkembang:</b> {result.patterns.growthPlace}</p>
          <p><b>Lingkungan yang membuat lelah:</b> {result.patterns.drainingPlace}</p>
        </div>
        <div className="split-grid">
          <div className="pill-box">
            <h4>Green flags</h4>
            {result.patterns.greenFlags.map((flag) => <span key={flag}>{flag}</span>)}
          </div>
          <div className="pill-box warning">
            <h4>Red flags</h4>
            {result.patterns.redFlags.map((flag) => <span key={flag}>{flag}</span>)}
          </div>
        </div>
      </section>

      <section className="card">
        <h3>Bias Jawaban</h3>
        <div className="detail-list">
          <p><b>Realistis atau diri ideal:</b> {result.bias.realism}</p>
          <p><b>Indikasi jawaban terlalu baik:</b> {result.bias.idealTendency}</p>
          <p><b>Indikasi jawaban dari stres:</b> {result.bias.stressTendency}</p>
          <p><b>Kekuatan hasil:</b> {result.bias.strength}</p>
          <p><b>Terjawab:</b> {result.bias.answered} · <b>Dilewati:</b> {result.bias.skipped}</p>
        </div>
      </section>

      <section className="ethic-card">
        <h3>Catatan Etis</h3>
        <p>
          Ini bukan diagnosis. Ini hanya estimasi tipologi berdasarkan jawabanmu. Hasil dapat berubah jika kau menjawab dalam keadaan sangat stres, sedang ingin terlihat tertentu, atau sedang memikirkan satu orang/kejadian tertentu secara berlebihan.
        </p>
      </section>
    </main>
  );
}
