// src/pages/Home.jsx
import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';

const sizes = {
  A4: { w: 794, h: 1123 },
  A5: { w: 559, h: 794 },
  Square: { w: 900, h: 900 },
  InstagramStory: { w: 1080, h: 1920 },
};

export default function Home() {
  const [sizeKey, setSizeKey] = useState('A4');
  const [bg, setBg] = useState('#ffffff');
  const [headline, setHeadline] = useState('Your Big Headline');
  const [sub, setSub] = useState('Add a subtitle here');
  const [cta, setCta] = useState('Call to Action');
  const [img, setImg] = useState(null);
  const boardRef = useRef(null);

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImg(reader.result);
    reader.readAsDataURL(file);
  };

  const downloadPNG = async () => {
    const node = boardRef.current;
    const canvas = await html2canvas(node, { backgroundColor: null, scale: 2 });
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `symbi-canvo-${Date.now()}.png`;
    link.click();
  };

  const { w, h } = sizes[sizeKey];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 24, padding: 24 }}>
      <aside style={{ border: '1px solid #eee', padding: 16, borderRadius: 8 }}>
        <h3>Poster Settings</h3>
        <label>Size
          <select value={sizeKey} onChange={(e) => setSizeKey(e.target.value)} style={{ display: 'block', marginTop: 4 }}>
            {Object.keys(sizes).map(k => <option key={k} value={k}>{k}</option>)}
          </select>
        </label>
        <label style={{ display: 'block', marginTop: 12 }}>Background
          <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} style={{ display: 'block', marginTop: 4 }} />
        </label>
        <hr style={{ margin: '16px 0' }} />
        <label>Headline
          <input value={headline} onChange={(e) => setHeadline(e.target.value)} style={{ width: '100%', marginTop: 4 }} />
        </label>
        <label style={{ display: 'block', marginTop: 12 }}>Subtitle
          <input value={sub} onChange={(e) => setSub(e.target.value)} style={{ width: '100%', marginTop: 4 }} />
        </label>
        <label style={{ display: 'block', marginTop: 12 }}>CTA
          <input value={cta} onChange={(e) => setCta(e.target.value)} style={{ width: '100%', marginTop: 4 }} />
        </label>
        <label style={{ display: 'block', marginTop: 12 }}>Upload Image
          <input type="file" accept="image/*" onChange={handleImage} style={{ display: 'block', marginTop: 4 }} />
        </label>
        <button onClick={downloadPNG} style={{ marginTop: 16 }}>Download PNG</button>
      </aside>

      <section style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div ref={boardRef} style={{ width: w, height: h, background: bg, border: '1px solid #ddd', position: 'relative', overflow: 'hidden' }}>
          {img && (
            <img src={img} alt="upload" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
          )}
          <div style={{ position: 'absolute', top: 40, left: 40, right: 40, textAlign: 'center' }}>
            <h1 style={{ margin: 0, fontSize: Math.round(w * 0.08) }}>{headline}</h1>
            <p style={{ fontSize: Math.round(w * 0.035), marginTop: 12 }}>{sub}</p>
            <div style={{ marginTop: 24 }}>
              <span style={{ display: 'inline-block', padding: '10px 16px', borderRadius: 8, border: '2px solid #111' }}>{cta}</span>
            </div>
          </div>
          <footer style={{ position: 'absolute', bottom: 16, left: 16, fontSize: 12, opacity: 0.6 }}>made with symbi-canvo</footer>
        </div>
      </section>
    </div>
  );
}
