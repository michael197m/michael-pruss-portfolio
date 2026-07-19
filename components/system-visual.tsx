export function SystemVisual() {
  return (
    <figure className="system-visual">
      <svg viewBox="0 0 720 720" role="img" aria-labelledby="system-title system-desc">
        <title id="system-title">Distributed system topology</title>
        <desc id="system-desc">
          A central orchestration node connects to service clusters and a surrounding network of devices.
        </desc>
        <defs>
          <radialGradient id="node-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#d26b3c" stopOpacity="0.28" />
            <stop offset="1" stopColor="#d26b3c" stopOpacity="0" />
          </radialGradient>
          <filter id="soft-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>
        <circle className="system-visual__orbit system-visual__orbit--outer" cx="360" cy="360" r="292" />
        <circle className="system-visual__orbit" cx="360" cy="360" r="205" />
        <circle className="system-visual__orbit system-visual__orbit--inner" cx="360" cy="360" r="118" />
        <g className="system-visual__paths">
          <path d="M360 360 360 68M360 360 612 214M360 360 612 506M360 360 360 652M360 360 108 506M360 360 108 214" />
          <path d="M360 155 538 258M538 462 360 565M182 462 182 258" />
        </g>
        <circle cx="360" cy="360" r="72" fill="url(#node-glow)" filter="url(#soft-glow)" />
        <g className="system-visual__core">
          <circle cx="360" cy="360" r="46" />
          <circle cx="360" cy="360" r="13" />
          <path d="M360 327v20M393 360h-20M360 393v-20M327 360h20" />
        </g>
        <g className="system-visual__clusters">
          <g transform="translate(360 155)"><circle r="24" /><circle r="5" /></g>
          <g transform="translate(538 258)"><circle r="24" /><circle r="5" /></g>
          <g transform="translate(538 462)"><circle r="24" /><circle r="5" /></g>
          <g transform="translate(360 565)"><circle r="24" /><circle r="5" /></g>
          <g transform="translate(182 462)"><circle r="24" /><circle r="5" /></g>
          <g transform="translate(182 258)"><circle r="24" /><circle r="5" /></g>
        </g>
        <g className="system-visual__devices">
          {[
            [360, 68], [466, 88], [558, 147], [630, 237], [652, 360], [630, 483],
            [558, 573], [466, 632], [360, 652], [254, 632], [162, 573], [90, 483],
            [68, 360], [90, 237], [162, 147], [254, 88],
          ].map(([cx, cy], index) => <circle key={index} cx={cx} cy={cy} r="6" />)}
        </g>
        <g className="system-visual__signals">
          <circle cx="360" cy="155" r="4" />
          <circle cx="538" cy="462" r="4" />
          <circle cx="182" cy="258" r="4" />
        </g>
      </svg>
      <figcaption>
        <span>Topology / 01</span>
        <span>Coordinated systems</span>
      </figcaption>
    </figure>
  );
}
