import { useEffect, useRef, useState } from "react";

export default function EarthGlobe() {
  const [Globe, setGlobe] = useState(null);
  const [ready, setReady] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "100px",
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!ready || Globe) return;

    let mounted = true;

    import("react-globe.gl")
      .then((mod) => {
        if (mounted) {
          setGlobe(() => mod.default);
        }
      })
      .catch(() => {
        if (mounted) {
          setGlobe(null);
        }
      });

    return () => {
      mounted = false;
    };
  }, [ready, Globe]);

  return (
    <section id="globe" ref={ref}>
      <div className="globe-container">
        {Globe ? (
          <Globe
            width={700}
            height={700}
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
            backgroundColor="rgba(0,0,0,0)"
          />
        ) : (
          <div className="globe-placeholder">Loading globe visualization...</div>
        )}
      </div>
    </section>
  );
}