
import { useEffect, useRef, useState } from "react";

const FLAG_ENDPOINT = "https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/616363"; // e.g., https://.../your-flag-endpoint

export default function App() {
  const [loading, setLoading] = useState(true);
  const [flag, setFlag] = useState("");
  const [typed, setTyped] = useState([]);
  const startedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(FLAG_ENDPOINT, { cache: "no-store" });
        const text = (await res.text()).trim();
        if (!cancelled) {
          setFlag(text);
          setLoading(false);
        }
      } catch (e) {
        if (!cancelled) {
          setFlag("error"); 
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (loading || !flag || startedRef.current) return;
    startedRef.current = true;

    let i = 0;
    const id = setInterval(() => {
      setTyped(prev => {
        if (i >= flag.length) {
          clearInterval(id);
          return prev;
        }
        const next = [...prev, flag[i]];
        i += 1;
        return next;
      });
      if (i >= flag.length) clearInterval(id);
    }, 500);

    return () => clearInterval(id);
  }, [loading, flag]);

  if (loading) return <div>Loading...</div>;

  return (
    <ul aria-label="flag">
      {typed.map((ch, idx) => (
        <li key={idx}>{ch}</li>
      ))}
    </ul>
  );
}
