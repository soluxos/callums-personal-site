// Drawn for this site: twenty classics that belong to everyone. Each cover is 120 × 180.

const Tall = ({ size = 20, ...props }) => (
  <text
    style={{ fontFamily: "var(--cover-tall)", fontSize: `${size}px`, letterSpacing: "0.01em" }}
    {...props}
  />
);
const Serif = ({ size = 16, italic, ...props }) => (
  <text
    style={{
      fontFamily: "var(--cover-serif)",
      fontSize: `${size}px`,
      fontWeight: 800,
      fontStyle: italic ? "italic" : undefined,
      letterSpacing: "-0.02em",
    }}
    {...props}
  />
);
const Author = ({ children, ...props }) => (
  <text
    x="60"
    y="170"
    textAnchor="middle"
    style={{
      fontFamily: "var(--font-sans)",
      fontSize: 7,
      fontWeight: 700,
      letterSpacing: "0.09em",
    }}
    {...props}
  >
    {children.toUpperCase()}
  </text>
);

const middle = { x: 60, textAnchor: "middle" };

export const COVERS = {
  timeMachine: {
    title: "The Time Machine",
    author: "H. G. Wells",
    opening: "The Time Traveller (for so it will be convenient to speak of him)",
    spine: ["#0d3b3f", "#f5e4c0"],
    art: (
      <>
        <rect width="120" height="180" fill="#0f4448" />
        <g fill="none" stroke="#f5e4c0" transform="translate(60 105)">
          {[52, 44, 36, 28, 20, 12].map((r, index) => (
            <circle
              key={r}
              r={r}
              strokeWidth={5.4 - index * 0.8}
              strokeDasharray={index % 2 ? "3 2.2" : undefined}
            />
          ))}
        </g>
        <path d="M60 105 60 53 97 68Z" fill="#ff7a3c" />
        <circle cx="60" cy="105" r="5" fill="#ff7a3c" />
        <Tall {...middle} y="21" size="19" fill="#f5e4c0">
          THE TIME
        </Tall>
        <Tall {...middle} y="44" size="27" fill="#f5e4c0">
          MACHINE
        </Tall>
        <Author fill="#f5e4c0">H. G. Wells</Author>
      </>
    ),
  },
  leagues: {
    title: "Twenty Thousand Leagues",
    author: "Jules Verne",
    opening: "The year 1866 was signalised by a remarkable incident",
    spine: ["#07324b", "#ffd45e"],
    art: (
      <>
        <rect width="120" height="180" fill="#0a3f5c" />
        <path d="M0 62q15-9 30 0t30 0 30 0 30 0v118H0Z" fill="#0f5f7d" />
        <path d="M0 96q15-9 30 0t30 0 30 0 30 0v84H0Z" fill="#0b4a67" />
        <path d="M0 134q15-9 30 0t30 0 30 0 30 0v46H0Z" fill="#072c43" />
        <path d="m52 104 68-34v66Z" fill="#ffd45e" opacity=".9" />
        <path d="M8 104q6-12 28-12h12q10 0 10 12t-10 12H36q-22 0-28-12Z" fill="#04131f" />
        <path d="M2 95l12 9-12 9Z" fill="#04131f" />
        <circle cx="46" cy="104" r="5" fill="#ffd45e" />
        <Serif {...middle} y="22" size="13" fill="#fff">
          Twenty Thousand
        </Serif>
        <Serif {...middle} y="40" size="19" italic fill="#ffd45e">
          Leagues
        </Serif>
        <Author fill="#fff">Jules Verne</Author>
      </>
    ),
  },
  frankenstein: {
    title: "Frankenstein",
    author: "Mary Shelley",
    opening:
      "You will rejoice to hear that no disaster has accompanied the commencement of an enterprise",
    spine: ["#111111", "#cdfb52"],
    art: (
      <>
        <rect width="120" height="180" fill="#cdfb52" />
        <path d="M78 0 22 88h34l-13 70 59-88H66L98 0Z" fill="#0d0d0d" />
        <Tall transform="translate(112 172) rotate(-90)" size="35" fill="#0d0d0d">
          FRANKENSTEIN
        </Tall>
        <Author x="8" y="172" textAnchor="start" fill="#0d0d0d">
          M. Shelley
        </Author>
      </>
    ),
  },
  dracula: {
    title: "Dracula",
    author: "Bram Stoker",
    opening: "Left Munich at 8:35 P.M., on 1st May, arriving at Vienna early next morning",
    spine: ["#8e0f18", "#ffe9d2"],
    art: (
      <>
        <rect width="120" height="180" fill="#c3151f" />
        <circle cx="60" cy="98" r="42" fill="#ffe9d2" />
        <path
          d="M60 84c2-5 3-8 6-10l1 6c10-7 24-8 40-3-7 4-10 10-10 17-6-4-12-3-15 3-5-3-9-1-11 4-2 5-6 10-11 19-5-9-9-14-11-19-2-5-6-7-11-4-3-6-9-7-15-3 0-7-3-13-10-17 16-5 30-4 40 3l1-6c3 2 4 5 6 10Z"
          fill="#170305"
        />
        <Serif {...middle} y="34" size="29" fill="#ffe9d2">
          Dracula
        </Serif>
        <Author fill="#ffe9d2">Bram Stoker</Author>
      </>
    ),
  },
  worlds: {
    title: "The War of the Worlds",
    author: "H. G. Wells",
    opening: "No one would have believed in the last years of the nineteenth century",
    spine: ["#3c0a18", "#ffb443"],
    art: (
      <>
        <rect width="120" height="180" fill="#ff6a2b" />
        <circle cx="84" cy="74" r="25" fill="#ffd36b" />
        <path d="M0 132q34-12 62-3t58-6v57H0Z" fill="#8c1c2b" />
        <g fill="#2a0713" stroke="#2a0713" strokeLinecap="round" strokeLinejoin="round">
          <g strokeWidth="2.6" fill="none">
            <path d="m38 78-14 34-8 50M44 80l2 36-4 44M50 78l18 30 8 48" />
            <path d="m97 100-8 20-3 26M101 101l2 20-1 24M105 100l9 18 3 24" strokeWidth="1.6" />
          </g>
          <path d="M20 72q4-19 24-19t24 19q-10 9-24 9t-24-9Z" />
          <path d="M88 97q2-10 13-10t13 10q-6 5-13 5t-13-5Z" />
        </g>
        <circle cx="44" cy="68" r="5" fill="#ffd36b" />
        <path d="M0 158q40-9 120 2v20H0Z" fill="#3c0a18" />
        <Tall {...middle} y="20" size="18" fill="#2a0713">
          THE WAR OF THE
        </Tall>
        <Tall {...middle} y="45" size="29" fill="#fff3da" letterSpacing="2">
          WORLDS
        </Tall>
        <Author y="173" fill="#ffb443">
          H. G. Wells
        </Author>
      </>
    ),
  },
  centre: {
    title: "Journey to the Centre of the Earth",
    author: "Jules Verne",
    opening:
      "On the 24th of May, 1863, my uncle, Professor Liedenbrock, rushed into his little house",
    spine: ["#3d2016", "#ffcf6e"],
    art: (
      <>
        <rect width="120" height="180" fill="#7ec8c4" />
        {[
          ["#3d2016", 62],
          ["#6d2f1c", 80],
          ["#a84321", 98],
          ["#dc6a26", 116],
          ["#f79b34", 134],
          ["#ffcf6e", 152],
        ].map(([fill, y]) => (
          <path key={y} d={`M0 ${y}Q60 ${y - 26} 120 ${y}V180H0Z`} fill={fill} />
        ))}
        <path d="M52 48 60 160 68 48Z" fill="#1c0d08" />
        <circle cx="60" cy="146" r="4" fill="#fff6dc" />
        <Serif {...middle} y="16" size="11" fill="#1f3b3a">
          Journey to the
        </Serif>
        <Tall {...middle} y="33" size="16" fill="#1f3b3a">
          CENTRE OF THE EARTH
        </Tall>
        <Author fill="#3d2016">Jules Verne</Author>
      </>
    ),
  },
  invisible: {
    title: "The Invisible Man",
    author: "H. G. Wells",
    opening: "The stranger came early in February, one wintry day, through a biting wind",
    spine: ["#7fb7a6", "#15211d"],
    art: (
      <>
        <rect width="120" height="180" fill="#bfe5d8" />
        <path d="M34 66q2-32 26-32t26 32Z" fill="#15211d" />
        <path d="M34 58h52v8H34Z" fill="#e4572e" />
        <rect x="16" y="65" width="88" height="7" rx="3.5" fill="#15211d" />
        <g fill="#15211d">
          <circle cx="45" cy="88" r="11" />
          <circle cx="75" cy="88" r="11" />
          <path d="M54 85h12v3H54Z" />
        </g>
        <path d="m38 82 6 4M68 82l6 4" stroke="#bfe5d8" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M14 180q2-40 30-50l16 22 16-22q28 10 30 50Z" fill="#15211d" />
        <path d="m52 142 8 8 8-8 4 10-12 5-12-5Z" fill="#e4572e" />
        <Serif {...middle} y="22" size="13" italic fill="#15211d">
          The Invisible Man
        </Serif>
        <Author fill="#bfe5d8">H. G. Wells</Author>
      </>
    ),
  },
  yellow: {
    title: "The King in Yellow",
    author: "Robert W. Chambers",
    opening: "Along the shore the cloud waves break, the twin suns sink behind the lake",
    spine: ["#17130a", "#ffca1a"],
    art: (
      <>
        <rect width="120" height="180" fill="#ffca1a" />
        <path d="M18 128V66l21 25 21-39 21 39 21-25v62Z" fill="#17130a" />
        <g fill="#17130a">
          <circle cx="18" cy="60" r="5" />
          <circle cx="60" cy="45" r="6" />
          <circle cx="102" cy="60" r="5" />
          <path d="M18 134h84v6H18Z" />
        </g>
        <path d="M34 112q26-22 52 0-26 20-52 0Z" fill="#ffca1a" />
        <circle cx="60" cy="111" r="8" fill="#17130a" />
        <circle cx="63" cy="108" r="2" fill="#ffca1a" />
        <Tall {...middle} y="26" size="17.5" fill="#17130a">
          THE KING IN YELLOW
        </Tall>
        <Author y="164" fill="#17130a">
          R. W. Chambers
        </Author>
      </>
    ),
  },
  mars: {
    title: "A Princess of Mars",
    author: "Edgar Rice Burroughs",
    opening: "I am a very old man; how old I do not know",
    spine: ["#9c2a1d", "#ffd9cc"],
    art: (
      <>
        <rect width="120" height="180" fill="#ffc2b0" />
        <circle cx="60" cy="92" r="46" fill="#dd4730" />
        <g fill="none" stroke="#b5321f" strokeWidth="5" strokeLinecap="round">
          <path d="M22 78q22 9 46 2t34 3M17 98q28-9 50 0t36-2M26 118q24 7 40 0t28 2" />
        </g>
        <circle cx="99" cy="50" r="7" fill="#fff4ee" />
        <circle cx="17" cy="62" r="4" fill="#fff4ee" />
        <path d="M0 148q30-20 62-6t58-8v46H0Z" fill="#7a1f17" />
        <path d="M0 162q40-14 120 2v16H0Z" fill="#4e120e" />
        <Serif {...middle} y="20" size="14" italic fill="#7a1f17">
          A Princess
        </Serif>
        <Serif {...middle} y="36" size="17" fill="#7a1f17">
          of Mars
        </Serif>
        <Author y="173" fill="#ffd9cc">
          E. R. Burroughs
        </Author>
      </>
    ),
  },
  lostWorld: {
    title: "The Lost World",
    author: "Arthur Conan Doyle",
    opening: "Mr. Hungerton, her father, really was the most tactless person upon earth",
    spine: ["#0a3127", "#ffd166"],
    art: (
      <>
        <rect width="120" height="180" fill="#f4e7b8" />
        <circle cx="40" cy="70" r="20" fill="#ff8f4a" />
        <path d="M0 96h26l5-20h40l8 24h41v80H0Z" fill="#74a57f" />
        <path d="M0 122l22-6 8-14h22l10 22 58-10v66H0Z" fill="#2f7a5b" />
        <path d="M0 150q18-22 34-6 14-20 30 0 16-22 32-2 10-12 24-2v40H0Z" fill="#0a3127" />
        <path
          d="M62 62c10-14 26-18 46-14-12 3-18 8-22 15l8 1-12 4c-6 6-12 7-20 5-12-4-24-2-36 6 6-12 18-19 36-17Z"
          fill="#0a3127"
        />
        <Tall {...middle} y="28" size="20.5" fill="#0a3127">
          THE LOST WORLD
        </Tall>
        <Author fill="#ffd166">A. Conan Doyle</Author>
      </>
    ),
  },
  phantastes: {
    title: "Phantastes",
    author: "George MacDonald",
    opening: "I awoke one morning with the usual perplexity of mind",
    spine: ["#221748", "#ffc7e4"],
    art: (
      <>
        <rect width="120" height="180" fill="#2c1e5c" />
        <circle cx="60" cy="86" r="38" fill="#ffc7e4" />
        <g fill="none" stroke="#160d33" strokeLinecap="round">
          <path d="M60 180V92" strokeWidth="9" />
          <path
            d="M60 122Q42 112 34 86M60 112q20-8 27-34M60 98q-2-18-10-32M60 100q6-16 16-26"
            strokeWidth="4.5"
          />
          <path
            d="M42 106q-10-2-16-10M78 98q12-1 18-8M52 76q-6-4-12-4M70 82q0-10-3-16"
            strokeWidth="2.5"
          />
        </g>
        <path d="M0 160q60-20 120 0v20H0Z" fill="#160d33" />
        <g fill="#ffe9a8">
          {[
            [14, 52, 2],
            [104, 44, 1.6],
            [24, 128, 1.4],
            [98, 132, 2],
            [108, 88, 1.4],
            [10, 92, 1.6],
          ].map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
        </g>
        <Serif {...middle} y="32" size="20" italic fill="#ffc7e4">
          Phantastes
        </Serif>
        <Author fill="#ffc7e4">G. MacDonald</Author>
      </>
    ),
  },
  flatland: {
    title: "Flatland",
    author: "Edwin A. Abbott",
    opening: "I call our world Flatland, not because we call it so, but to make its nature clearer",
    spine: ["#1b1b1b", "#f6f0e2"],
    art: (
      <>
        <rect width="120" height="180" fill="#f6f0e2" />
        <path d="M0 58h62v62H0Z" fill="#e63b2e" />
        <circle cx="86" cy="82" r="34" fill="#1f5fd1" />
        <path d="M62 58v62a34 34 0 0 1 0-62Z" fill="#1b1b1b" />
        <path d="M24 158 62 92l38 66Z" fill="#ffc531" />
        <path d="M43.5 124.9 62 92l19.3 33.5A34 34 0 0 1 62 120Z" fill="#1b1b1b" />
        <path d="M0 40h120v4H0Z" fill="#1b1b1b" />
        <Tall {...middle} y="32" size="32" fill="#1b1b1b" letterSpacing="1.5">
          FLATLAND
        </Tall>
        <Author y="172" fill="#1b1b1b">
          Edwin A. Abbott
        </Author>
      </>
    ),
  },
  alice: {
    title: "Alice in Wonderland",
    author: "Lewis Carroll",
    opening: "Alice was beginning to get very tired of sitting by her sister on the bank",
    spine: ["#33103f", "#ff9cc7"],
    art: (
      <>
        <rect width="120" height="180" fill="#ff9cc7" />
        <ellipse cx="60" cy="140" rx="54" ry="19" fill="#e5629d" />
        <ellipse cx="60" cy="140" rx="43" ry="14" fill="#33103f" />
        <g fill="#fffaf4">
          <path d="M50 108C36 92 34 68 42 56c12 8 17 30 15 50ZM69 106C66 86 74 66 88 62c5 14-2 36-12 48Z" />
          <path d="M36 122a24 23 0 0 1 48 0v20a43 14 0 0 1-48 0Z" />
        </g>
        <path
          d="M50 98c-7-10-8-23-5-31 6 7 9 19 8 30ZM74 98c0-12 4-22 10-27 1 9-3 20-8 28Z"
          fill="#ff9cc7"
        />
        <g fill="#33103f">
          <circle cx="51" cy="122" r="3.2" />
          <circle cx="69" cy="122" r="3.2" />
        </g>
        <path d="M56 129h8l-4 4.5Z" fill="#e5629d" />
        <path d="M17 140a43 14 0 0 0 86 0l6 3q-6 17-49 17t-49-17Z" fill="#e5629d" />
        <Serif {...middle} y="21" size="14" italic fill="#33103f">
          Alice in
        </Serif>
        <Tall {...middle} y="45" size="26" fill="#33103f">
          WONDERLAND
        </Tall>
        <Author y="173" fill="#33103f">
          Lewis Carroll
        </Author>
      </>
    ),
  },
  mobyDick: {
    title: "Moby-Dick",
    author: "Herman Melville",
    opening: "Call me Ishmael.",
    spine: ["#0f2f93", "#ffffff"],
    art: (
      <>
        <rect width="120" height="180" fill="#2257e6" />
        <path
          d="M60 86C49 67 27 57 6 62c9 22 28 36 46 40 2 19-2 40-10 58h36c-8-18-12-39-10-58 18-4 37-18 46-40-21-5-43 5-54 24Z"
          fill="#ffffff"
        />
        <path d="M60 86v18" stroke="#2257e6" strokeWidth="2" strokeLinecap="round" />
        <path d="M0 140q10-10 20 0t20 0 20 0 20 0 20 0 20 0v40H0Z" fill="#0f2f93" />
        <path d="M0 154q10-10 20 0t20 0 20 0 20 0 20 0 20 0v26H0Z" fill="#081a59" />
        <path d="M88 131h18l-4 7H92Z" fill="#ff5a3c" />
        <path d="M96.5 129V113l9 14Z" fill="#ff5a3c" />
        <Tall {...middle} y="42" size="32" fill="#ffffff">
          MOBY-DICK
        </Tall>
        <Author y="173" fill="#ffffff">
          Herman Melville
        </Author>
      </>
    ),
  },
  oz: {
    title: "The Wonderful Wizard of Oz",
    author: "L. Frank Baum",
    opening: "Dorothy lived in the midst of the great Kansas prairies",
    spine: ["#07563a", "#ffd23c"],
    art: (
      <>
        <rect width="120" height="180" fill="#baf3c6" />
        <circle cx="60" cy="96" r="40" fill="#e9ffe2" />
        <g fill="#13b877">
          <path d="M22 128V92l8-14 8 14v36ZM82 128V88l8-14 8 14v40Z" />
        </g>
        <path d="M36 128V80l9-16 9 16v48ZM66 128V76l9-16 9 16v52Z" fill="#0d9460" />
        <path d="M50 128V70l10-20 10 20v58Z" fill="#07563a" />
        <g fill="#ffd23c">
          <path d="M58 76h4v7h-4ZM58 89h4v7h-4ZM43 86h4v6h-4ZM73 82h4v6h-4Z" />
        </g>
        <path d="M0 126q60-14 120 0v54H0Z" fill="#0a7a4e" />
        <path
          d="M57 120h6c4 10 22 12 20 24-2 11-30 14-28 36H8c4-28 58-26 58-37 0-9-10-12-9-23Z"
          fill="#ffd23c"
        />
        <Serif {...middle} y="18" size="11.5" italic fill="#07563a">
          The Wonderful
        </Serif>
        <Tall {...middle} y="41" size="25" fill="#07563a">
          WIZARD OF OZ
        </Tall>
        <Author x="112" y="173" textAnchor="end" fill="#ffffff">
          L. F. Baum
        </Author>
      </>
    ),
  },
  treasure: {
    title: "Treasure Island",
    author: "R. L. Stevenson",
    opening: "Squire Trelawney, Dr. Livesey, and the rest of these gentlemen having asked me",
    spine: ["#0b6e72", "#ffe7b0"],
    art: (
      <>
        <rect width="120" height="180" fill="#16aaa6" />
        <path
          d="M20 92c4-20 26-30 44-26 12 3 16-4 28 2 16 8 18 26 12 40-4 10 4 18-6 30-12 14-34 8-46 12-16 5-34-4-36-20-2-12 2-24 4-38Z"
          fill="#0f8d8c"
        />
        <path
          d="M27 95c4-16 22-24 38-20 11 3 15-3 25 2 12 6 13 20 8 32-4 9 3 16-5 25-10 11-29 6-40 10-13 4-27-3-29-15-2-11 1-22 3-34Z"
          fill="#ffe7b0"
        />
        <path d="M38 98l9-15 9 15ZM51 104l9-16 9 16Z" fill="#c98f45" />
        <path
          d="M42 132c4-14 18-4 22-14s10-10 14-6"
          fill="none"
          stroke="#7a3f1c"
          strokeWidth="2.6"
          strokeDasharray="4.5 4"
        />
        <path d="m78 98 14 14m0-14-14 14" stroke="#e8352a" strokeWidth="5" strokeLinecap="round" />
        <Tall {...middle} y="31" size="29" fill="#ffe7b0">
          TREASURE
        </Tall>
        <Tall {...middle} y="54" size="25" fill="#ffe7b0" letterSpacing="5">
          ISLAND
        </Tall>
        <Author fill="#ffe7b0">R. L. Stevenson</Author>
      </>
    ),
  },
  jekyll: {
    title: "Dr Jekyll and Mr Hyde",
    author: "R. L. Stevenson",
    opening: "Mr. Utterson the lawyer was a man of a rugged countenance",
    spine: ["#111111", "#ff4a34"],
    art: (
      <>
        <rect width="120" height="180" fill="#f3ecdf" />
        <path d="M60 0h60v180H60Z" fill="#111111" />
        <path d="M60 50H36v32H22v7h38ZM60 180V136c-24 4-42 18-46 44Z" fill="#111111" />
        <path d="M60 50h24v32h14v7H60ZM60 180V136c24 4 42 18 46 44Z" fill="#f3ecdf" />
        <path d="M60 89H34v18c0 18 12 31 26 33Z" fill="#d9cdb8" />
        <path d="M60 89h26v18c0 18-12 31-26 33Z" fill="#ff4a34" />
        <circle cx="47" cy="103" r="3" fill="#111111" />
        <path d="M43 122q8 4 17 3" fill="none" stroke="#111111" strokeWidth="2.4" />
        <path d="m66 97 16 6-5 6-11-3Z" fill="#111111" />
        <path d="m60 119 5 5 4-6 4 6 4-7 4 3q-6 15-21 13Z" fill="#111111" />
        <Tall x="30" y="26" textAnchor="middle" size="20" fill="#111111">
          JEKYLL
        </Tall>
        <Tall x="90" y="26" textAnchor="middle" size="20" fill="#ff4a34">
          HYDE
        </Tall>
      </>
    ),
  },
  dorian: {
    title: "The Picture of Dorian Gray",
    author: "Oscar Wilde",
    opening: "The studio was filled with the rich odour of roses",
    spine: ["#2b1248", "#ffc64a"],
    art: (
      <>
        <rect width="120" height="180" fill="#cbb5ff" />
        <ellipse cx="60" cy="106" rx="42" ry="50" fill="#ffc64a" />
        <ellipse cx="60" cy="106" rx="35" ry="43" fill="#2b1248" />
        <path d="M31 130q6-14 22-16h14q16 2 22 16-10 18-29 19-19-1-29-19Z" fill="#8a6be0" />
        <path d="m51 114 9 20 9-20Z" fill="#ffffff" />
        <path d="M60 84v34" stroke="#3fbf7f" strokeWidth="3" />
        <g fill="none" stroke="#a80f3a" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="60" cy="88" r="17" fill="#ff3d6e" stroke="none" />
          <path d="M60 88a4 4 0 1 1 4 4 8 8 0 1 1-8-10 12 12 0 1 1-8 13" />
        </g>
        <Serif {...middle} y="21" size="12.5" italic fill="#2b1248">
          The Picture of
        </Serif>
        <Serif {...middle} y="42" size="19.5" fill="#2b1248">
          Dorian Gray
        </Serif>
        <Author y="173" fill="#2b1248">
          Oscar Wilde
        </Author>
      </>
    ),
  },
  moreau: {
    title: "The Island of Doctor Moreau",
    author: "H. G. Wells",
    opening: "On February the First 1887, the Lady Vain was lost by collision",
    spine: ["#0c2417", "#ffe04a"],
    art: (
      <>
        <rect width="120" height="180" fill="#0c2417" />
        <g fill="#ffe04a">
          <path d="M20 104q17-20 34 2-20 12-34-2ZM100 104q-17-20-34 2 20 12 34-2Z" />
        </g>
        <path d="M38 94q4 9 0 17-4-8 0-17ZM82 94q-4 9 0 17 4-8 0-17Z" fill="#0c2417" />
        <g fill="#1f6b3f">
          <path d="M0 74Q34 62 52 88 22 96 0 74ZM120 70Q88 60 70 88q28 8 50-18Z" />
          <path d="M0 180q-2-46 30-62 6 38-14 62ZM120 180q2-46-30-62-6 38 14 62Z" />
        </g>
        <g fill="#34a35c">
          <path d="M22 180q2-40 38-56 4 36-20 56ZM98 180q-2-40-38-56-4 36 20 56Z" />
        </g>
        <path d="M60 128v52M8 172l20-46M112 172l-20-46" stroke="#0c2417" strokeWidth="1.6" />
        <Serif {...middle} y="20" size="12" italic fill="#ffe04a">
          The Island of
        </Serif>
        <Tall {...middle} y="42" size="20.5" fill="#ffe04a">
          DOCTOR MOREAU
        </Tall>
        <Author y="173" fill="#ffffff">
          H. G. Wells
        </Author>
      </>
    ),
  },
  moon: {
    title: "From the Earth to the Moon",
    author: "Jules Verne",
    opening: "During the War of the Rebellion, a new and influential club was established",
    spine: ["#12184d", "#fff0c9"],
    art: (
      <>
        <rect width="120" height="180" fill="#1b2370" />
        <circle cx="66" cy="96" r="42" fill="#fff0c9" />
        <g fill="#ecd59b">
          <circle cx="84" cy="80" r="9" />
          <circle cx="52" cy="76" r="5" />
          <circle cx="90" cy="110" r="6" />
          <circle cx="66" cy="124" r="4" />
        </g>
        <path d="M0 162q60-30 120 0v18H0Z" fill="#35a7e8" />
        <path d="M20 160q14-12 30-8-4 10-18 12ZM74 152q18-2 28 6-14 8-28-6Z" fill="#1c7a5a" />
        <g transform="rotate(28 48 116)">
          <path d="M40 124h16l-8 40Z" fill="#ffb02e" />
          <path d="M38 126V104q0-14 10-22 10 8 10 22v22Z" fill="#ff4f38" />
          <circle cx="48" cy="104" r="4.5" fill="#1b2370" />
        </g>
        <Serif {...middle} y="20" size="12" italic fill="#fff0c9">
          From the Earth
        </Serif>
        <Tall {...middle} y="43" size="25" fill="#fff0c9">
          TO THE MOON
        </Tall>
        <Author y="174" fill="#12184d">
          Jules Verne
        </Author>
      </>
    ),
  },
};
