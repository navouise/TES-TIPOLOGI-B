interface StartScreenProps {
  totalQuestions: number;
  onStart: () => void;
}

export default function StartScreen({ totalQuestions, onStart }: StartScreenProps) {
  return (
    <main className="screen start-screen">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">{totalQuestions} pertanyaan adegan nyata</p>
          <h2>Bukan tes hiburan ringan. Ini estimasi tipologi yang membaca pola jawabanmu.</h2>
          <p>
            Pilih jawaban yang paling sering terjadi dalam hidupmu, bukan jawaban yang paling indah. Beberapa pilihan sengaja dibuat sama-sama manusiawi agar kau tidak memilih citra diri yang terlalu rapi.
          </p>
          <div className="hero-actions">
            <button className="primary-button" type="button" onClick={onStart}>Mulai tes</button>
          </div>
        </div>
        <div className="info-grid">
          <article>
            <span>01</span>
            <h3>MBTI dari fungsi</h3>
            <p>Ni, Ne, Si, Se, Fi, Fe, Ti, Te dihitung sebagai stack, bukan huruf terpisah.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Scoring berlapis</h3>
            <p>Setiap pilihan memberi sinyal ke Enneagram, Big Five, instinct, temperament, Socionics, dan bias jawaban.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Hasil bisa tetap keluar</h3>
            <p>Kau boleh melewati beberapa pertanyaan. Hasil akan memberi catatan bila datanya kurang kuat.</p>
          </article>
        </div>
      </section>
      <section className="notice-card">
        <h3>Catatan sebelum mulai</h3>
        <p>
          Ini bukan diagnosis. Tes ini hanya menebak pola tipologi dari jawaban. Jawaban yang terlalu dipengaruhi stres, rasa ingin terlihat kuat, atau satu kejadian tertentu dapat menggeser hasil.
        </p>
      </section>
    </main>
  );
}
