const AmbientBackdrop = () => {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <svg className="goo-svg-defs" width="0" height="0" focusable="false">
        <defs>
          <filter id="liquid-goo">
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="28"
              result="blur"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <div className="goo-stage">
        <span className="goo-blob goo-blob--1" />
        <span className="goo-blob goo-blob--2" />
        <span className="goo-blob goo-blob--3" />
      </div>
    </div>
  );
};

export default AmbientBackdrop;
