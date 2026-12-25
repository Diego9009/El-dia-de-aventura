/* ============================================================================
   ART.JS: original illustrations drawn as SVG
   Everything here is a stand-in until you add your own pictures in config.js.

     Art.icon("heart")        small doodle (64 x 64 grid)
     Art.puppy("wave")        the guide dog: "wave" or "cheer"
     Art.ladybug()            its little friend
     Art.scene("cinema")      wide chapter illustration
     Art.gift()               the wrapped present
   ========================================================================== */
window.Art = (() => {
  const INK = "#3B2A2C";
  const wrap = (viewBox, body, cls = "") =>
    `<svg xmlns="http://www.w3.org/2000/svg" class="art ${cls}" viewBox="${viewBox}" aria-hidden="true" focusable="false">${body}</svg>`;

  /* ---------- Doodles -------------------------------------------------------
     Drawn on a 64 x 64 grid. The wrapper adds the ink outline. */
  const ICONS = {
    heart: `<path fill="#D9364C" d="M32 54C14 42 8 32 9 22c1-9 15-14 23-3 8-11 22-6 23 3 1 10-5 20-23 32Z"/><path fill="none" stroke="#fff" d="M17 23c1-4 4-5 7-5"/>`,
    star: `<path fill="#F6C652" d="m32 8 7 15 17 2-12 12 3 17-15-8-15 8 3-17L8 25l17-2Z"/>`,
    paw: `<path fill="#C98A56" d="M32 32c9 0 16 8 15 15-1 6-8 5-15 5s-14 1-15-5c-1-7 6-15 15-15Z"/><g fill="#C98A56"><ellipse cx="13" cy="29" rx="5" ry="7"/><ellipse cx="25" cy="17" rx="5" ry="7"/><ellipse cx="39" cy="17" rx="5" ry="7"/><ellipse cx="51" cy="29" rx="5" ry="7"/></g>`,
    flower: `<path fill="none" d="M32 36v22"/><path fill="#86B27C" d="M32 54c-9 1-14-4-14-10 8 0 13 3 14 10Z"/><g fill="#F19BAE"><circle cx="32" cy="13" r="8"/><circle cx="43" cy="21" r="8"/><circle cx="39" cy="33" r="8"/><circle cx="25" cy="33" r="8"/><circle cx="21" cy="21" r="8"/></g><circle cx="32" cy="24" r="6" fill="#F6C652"/>`,
    film: `<circle cx="29" cy="30" r="21" fill="#A9D3E5"/><g fill="#FFFCF4"><circle cx="29" cy="18" r="5"/><circle cx="40" cy="27" r="5"/><circle cx="36" cy="40" r="5"/><circle cx="22" cy="40" r="5"/><circle cx="18" cy="27" r="5"/></g><path fill="none" d="M38 50c8 4 14 5 20 2"/>`,
    clapper: `<rect x="9" y="27" width="46" height="28" rx="3" fill="#FFFCF4"/><path fill="#3B2A2C" d="m8 25 44-14 3 8-44 14Z"/><path stroke="#FFFCF4" stroke-width="5" d="m18 23 4 6m9-10 4 6m9-10 4 6"/><path fill="none" d="M16 38h32M16 46h20"/>`,
    popcorn: `<path fill="#FFFCF4" d="m14 26 6 32h24l6-32Z"/><path fill="#D9364C" stroke="none" d="m23 27 3 30h4l-1-30Zm12 0-1 30h4l3-30Z"/><path fill="none" d="m14 26 6 32h24l6-32Z"/><path fill="#F9E3A0" d="M13 27c-5-7 2-13 8-10 1-8 12-10 15-3 6-4 13 1 11 7 6 1 6 6 3 7-9 3-29 3-37-1Z"/>`,
    compass: `<circle cx="32" cy="35" r="21" fill="#F6C652"/><circle cx="32" cy="35" r="15" fill="#FFFCF4"/><path fill="#D9364C" d="m40 25-5 13-6-6Z"/><path fill="#A9D3E5" d="m24 45 5-13 6 6Z"/><circle cx="32" cy="9" r="5" fill="none"/>`,
    key: `<path fill="#F6C652" d="M20 9a13 13 0 1 0 8 23l20 20 7-1v-7l-5-1v-5h-6L34 27A13 13 0 0 0 20 9Z"/><circle cx="19" cy="20" r="4" fill="#FFFCF4"/>`,
    map: `<path fill="#F9E3A0" d="m8 16 16-6 16 6 16-6v38l-16 6-16-6-16 6Z"/><path fill="none" d="M24 10v38m16-32v38"/><path fill="none" stroke="#D9364C" stroke-dasharray="4 5" d="M14 40c6-12 14 2 20-8 3-5 6-7 13-8"/><path stroke="#D9364C" d="m45 20 6 6m0-6-6 6"/>`,
    ticket: `<path fill="#F19BAE" d="M8 18h48v9a5 5 0 0 0 0 10v9H8v-9a5 5 0 0 0 0-10Z"/><path fill="none" stroke-dasharray="3 5" d="M42 20v25"/><path fill="#FFFCF4" d="m25 23 3 6 6 1-5 4 2 7-6-4-6 4 2-7-5-4 6-1Z"/>`,
    camera: `<path fill="#A9D3E5" d="M8 20h12l4-7h16l4 7h12v32H8Z"/><circle cx="32" cy="35" r="11" fill="#FFFCF4"/><circle cx="32" cy="35" r="5" fill="#3B2A2C"/><circle cx="49" cy="27" r="1.5" fill="#D9364C"/>`,
    moon: `<path fill="#F9E3A0" d="M41 9a24 24 0 1 0 14 34A21 21 0 0 1 41 9Z"/><circle cx="25" cy="30" r="3" fill="#F1CF75" stroke="none"/><circle cx="31" cy="43" r="4" fill="#F1CF75" stroke="none"/>`,
    coffee: `<path fill="#FFFCF4" d="M12 27h34v14c0 9-6 13-17 13s-17-4-17-13Z"/><path fill="none" d="M46 31c12-2 12 14-1 14"/><ellipse cx="29" cy="27" rx="17" ry="4" fill="#9A6240"/><path fill="none" d="M22 18c-4-5 4-6 0-11m13 11c-4-5 4-6 0-11"/>`,
    pad: `<path fill="#A9D3E5" d="M18 19h28c8 0 12 14 12 24 0 9-9 9-14 1H20C15 52 6 52 6 43c0-10 4-24 12-24Z"/><path d="M20 26v10m-5-5h10"/><circle cx="41" cy="34" r="3" fill="#D9364C"/><circle cx="48" cy="28" r="3" fill="#F6C652"/>`,
    trophy: `<path fill="none" d="M18 16H8c0 12 5 16 12 17m26-17h10c0 12-5 16-12 17"/><path fill="#F6C652" d="M17 9h30c1 18-4 29-15 30C21 38 16 27 17 9Z"/><path fill="#C98A56" d="M28 39h8v8h9v8H19v-8h9Z"/>`,
    envelope: `<rect x="7" y="15" width="50" height="35" rx="3" fill="#FFFCF4"/><path fill="none" d="m8 17 24 19 24-19"/><path fill="#D9364C" d="M32 43c-8-5-9-8-8-12 2-4 6-4 8 0 2-4 6-4 8 0 1 4 0 7-8 12Z"/>`,
    basket: `<path fill="none" d="M14 30C14 4 50 4 50 30"/><path fill="#C98A56" d="M7 29h50l-7 27H14Z"/><path fill="none" d="M10 39h44M13 48h38M24 30l2 25m14-25-2 25"/>`,
    cloud: `<path fill="#7C8BA3" d="M17 44c-13 0-13-17-1-17 0-15 23-17 26-3 15-2 17 20 2 20Z"/><path fill="#F6C652" d="m31 39-8 12h7l-3 10 12-14h-7l4-8Z"/>`,
    /* Interface icons use the colour of the text around them. */
    icecream: `<path fill="#C98A56" d="m19 34 13 25 13-25Z"/><path fill="none" d="m25 36 13 11m1-11L27 47"/><path fill="#F19BAE" d="M15 34c-4-7 0-12 4-13 0-9 7-13 13-13s13 4 13 13c4 1 8 6 4 13-3 4-7 0-10 2-4 3-8 3-12 0-4-2-9 2-12-2Z"/><circle cx="33" cy="8" r="4" fill="#D9364C"/><path fill="none" stroke="#fff" d="M24 21c1-3 3-5 5-5"/>`,
    lock: `<g stroke="currentColor"><rect x="14" y="29" width="36" height="26" rx="6" fill="none"/><path fill="none" d="M22 29v-8c0-13 20-13 20 0v8"/><path d="M32 39v6"/></g>`,
    check: `<path fill="none" stroke="currentColor" stroke-width="7" d="m13 34 13 13 26-30"/>`,
    back: `<path fill="none" stroke="currentColor" stroke-width="6" d="M37 14 18 32l19 18M19 32h31"/>`,
    soundOn: `<g stroke="currentColor" stroke-width="5"><path fill="currentColor" d="M10 25h11l13-12v38L21 39H10Z"/><path fill="none" d="M43 24c5 5 5 11 0 16m8-23c10 9 10 21 0 30"/></g>`,
    soundOff: `<g stroke="currentColor" stroke-width="5"><path fill="currentColor" d="M10 25h11l13-12v38L21 39H10Z"/><path fill="none" d="m43 25 14 14m0-14L43 39"/></g>`
  };

  const g = (name) =>
    `<g stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.heart}</g>`;
  const icon = (name, cls = "") => wrap("0 0 64 64", g(name), "icon " + cls);
  /** Places a doodle inside a bigger drawing. */
  const put = (name, x, y, size, turn = 0) =>
    `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size / 64}) translate(-32 -32)">${g(name)}</g>`;

  /* ---------- The guide puppy ----------------------------------------------- */
  const limb = (d) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="23"/><path d="${d}" fill="none" stroke="#E3A868" stroke-width="16"/>`;

  function puppy(pose = "wave") {
    const cheer = pose === "cheer";
    const eyes = cheer
      ? `<path fill="none" stroke-width="4" d="M71 80q7-9 14 0M115 80q7-9 14 0"/>`
      : `<g class="blink" stroke="none" fill="${INK}"><circle cx="78" cy="78" r="6"/><circle cx="122" cy="78" r="6"/></g><g stroke="none" fill="#fff"><circle cx="80" cy="76" r="2"/><circle cx="124" cy="76" r="2"/></g>`;
    return wrap("0 0 210 225", `
      <g stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
        <g class="tail">${limb("M138 196C168 194 176 172 164 158")}</g>
        ${cheer ? limb("M68 150C48 140 38 122 38 106") : ""}
        <path fill="#E3A868" d="M60 206C49 160 66 126 100 126s51 34 40 80c-20 9-60 9-80 0Z"/>
        <ellipse cx="100" cy="184" rx="22" ry="25" fill="#FFF3DC" stroke="none"/>
        <ellipse cx="76" cy="208" rx="19" ry="10" fill="#FFF3DC"/><ellipse cx="124" cy="208" rx="19" ry="10" fill="#FFF3DC"/>
        ${cheer ? "" : limb("M74 158C66 170 68 180 78 186")}
        <g class="arm">${limb("M134 152C154 144 168 128 170 108")}</g>
        <path fill="#E3A868" d="M126 40C131 8 152 0 162 14c7 15-3 38-17 46Z"/><path fill="#F2B5A7" stroke="none" d="M137 38c3-15 11-20 16-14 3 8-1 18-9 24Z"/>
        <path fill="#E3A868" d="M48 84c0-38 24-54 52-54s52 16 52 54c0 31-22 48-52 48S48 115 48 84Z"/>
        <path fill="#8A5638" d="M62 44C38 26 20 42 25 74c3 20 21 22 28 4 3-9 5-18 9-34Z"/>
        <path fill="#F0C48D" stroke="none" d="M104 72c1-16 12-21 23-18 13 4 17 19 13 31-5 12-19 16-28 9-6-5-8-13-8-22Z"/>
        <ellipse cx="100" cy="104" rx="27" ry="19" fill="#FFF3DC" stroke="none"/>
        ${eyes}
        <g fill="#F2A3A0" stroke="none"><ellipse cx="62" cy="99" rx="8" ry="5"/><ellipse cx="139" cy="99" rx="8" ry="5"/></g>
        <path fill="${INK}" d="M92 93h16c2 5-4 9-8 9s-10-4-8-9Z"/>
        ${cheer ? `<path fill="#C4263A" d="M86 108c8 4 20 4 28 0 0 20-28 20-28 0Z"/>` : `<path fill="none" d="M100 102v5c-3 8-13 7-15 1m15-1c3 8 13 7 15 1"/>`}
        <path fill="#5FA3C4" d="M64 124c20 12 52 12 72 0l-2 14-33 27-34-27Z"/>
        <path fill="#FFFCF4" stroke="none" d="M100 156c-9-6-10-10-9-14 2-4 7-4 9 0 2-4 7-4 9 0 1 4 0 8-9 14Z"/>
      </g>`, "puppy puppy--" + pose);
  }

  const ladybug = () => wrap("0 0 90 80", `
    <g stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path fill="none" d="M64 32c2-10 6-13 12-14M58 28c-1-9 2-14 7-17"/>
      <path fill="none" d="M26 62v9m16-7v9m15-11v9"/>
      <circle cx="65" cy="45" r="16" fill="#5B4043"/>
      <path fill="#D9364C" d="M8 60C6 28 26 16 42 20c13 4 18 22 16 42-14 5-38 5-50-2Z"/>
      <path fill="none" d="M34 20c-4 12-4 28-1 44"/>
      <g fill="${INK}" stroke="none"><circle cx="21" cy="38" r="4.5"/><circle cx="21" cy="54" r="4"/><circle cx="45" cy="34" r="4.5"/><circle cx="46" cy="52" r="4"/></g>
      <circle cx="71" cy="42" r="3" fill="#fff" stroke="none"/><path fill="none" stroke="#fff" stroke-width="2" d="M66 51q5 4 9 0"/>
    </g>`, "ladybug");

  /* ---------- Chapter scenes (320 x 180) ------------------------------------- */
  const leaf = (x, y, r, s, c) =>
    `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path fill="${c}" d="M0 0C-26-24-24-66 0-94 24-66 26-24 0 0Z"/><path fill="none" stroke="#0E241F" stroke-opacity=".45" stroke-width="2" d="M0 0v-82M0-22l-13-14M0-22l13-14M0-44l-13-14M0-44l13-14"/></g>`;
  const dots = (list, c) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("");

  const SCENES = {
    cinema: () => `
      <rect width="320" height="180" fill="#17342E"/>
      <rect x="72" y="20" width="176" height="98" rx="6" fill="#FFF6DC" stroke="${INK}" stroke-width="3"/>
      <path fill="#F2B544" d="M75 88c20-16 34-10 50-22s24-12 40 4 30-8 46 6 24 8 34 4v35H75Z"/><circle cx="208" cy="46" r="13" fill="#D9364C"/>
      <path fill="#2F6B58" d="M75 104c28-16 58-6 84-12s54-10 86 6v17H75Z"/>
      ${put("clapper", 160, 74, 56, -6)}
      ${leaf(20, 190, -8, 1.5, "#2F6B58")}${leaf(52, 192, 22, 1.1, "#4C8F6B")}${leaf(-6, 178, 38, 1.2, "#3F7F62")}
      ${leaf(300, 190, 8, 1.5, "#2F6B58")}${leaf(268, 192, -22, 1.1, "#4C8F6B")}${leaf(326, 178, -38, 1.2, "#3F7F62")}
      ${put("popcorn", 100, 146, 50, -8)}${put("compass", 222, 148, 46, 10)}`,
    flowers: () => `
      <rect width="320" height="180" fill="#FBD5DA"/>
      <circle cx="160" cy="102" r="92" fill="#FFF1EC"/>
      <path fill="none" stroke="#6F9C68" stroke-width="4" d="M160 130c-4-30-30-40-40-66m40 66c0-34 0-52 2-86m-2 86c4-30 28-38 42-62"/>
      ${put("flower", 116, 66, 72, -16)}${put("flower", 206, 68, 72, 16)}${put("flower", 161, 52, 88)}
      <path fill="#A9D3E5" stroke="${INK}" stroke-width="3" stroke-linejoin="round" d="M130 116h60l-7 52c-12 5-34 5-46 0Z"/>
      ${put("heart", 160, 143, 26)}
      ${put("flower", 40, 142, 54, -12)}${put("flower", 282, 144, 54, 14)}
      ${dots([[60, 40, 4], [266, 34, 5], [36, 84, 3], [288, 88, 3]], "#E77F95")}`,
    arcade: () => `
      <rect width="320" height="180" fill="#A9D3E5"/>
      <g fill="#fff" opacity=".75"><path d="M24 44h12V32h24v12h16v12H24ZM246 40h12V28h24v12h16v12h-52Z"/></g>
      <path fill="#7FA97A" d="M0 146h320v34H0Z"/><path fill="#5E8A5C" d="M0 146h320v8H0Z"/>
      <rect x="82" y="38" width="156" height="98" rx="22" fill="#D9364C" stroke="${INK}" stroke-width="3.5"/>
      <rect x="114" y="50" width="92" height="72" rx="6" fill="#1E3550" stroke="${INK}" stroke-width="3"/>
      <path fill="#F6A9B5" d="M136 66h12v6h6v6h12v-6h6v-6h12v6h6v18h-6v6h-6v6h-6v6h-6v6h-12v-6h-6v-6h-6v-6h-6v-6h-6V72h6Z"/>
      <path stroke="#FFFCF4" stroke-width="6" stroke-linecap="round" d="M98 72v16m-8-8h16"/><circle cx="222" cy="72" r="5" fill="#F6C652"/><circle cx="222" cy="90" r="5" fill="#A9D3E5"/>
      ${put("star", 48, 104, 46, -10)}${put("star", 274, 104, 46, 12)}`,
    stars: () => `
      <rect width="320" height="180" fill="#232447"/>
      ${dots([[30, 30, 2], [70, 62, 1.5], [104, 22, 2], [146, 40, 1.5], [196, 18, 2], [222, 60, 1.5], [24, 98, 2], [300, 92, 2], [286, 130, 1.5], [52, 134, 1.5]], "#FFF3E0")}
      ${put("moon", 268, 44, 62)}
      <g transform="rotate(-4 156 112)"><rect x="86" y="68" width="140" height="92" rx="6" fill="#FFF3E0" stroke="${INK}" stroke-width="3"/>
      <path fill="none" stroke="${INK}" stroke-width="3" d="m88 158 52-46m84 46-52-46"/>
      <path fill="#F6C9CF" stroke="${INK}" stroke-width="3" stroke-linejoin="round" d="M87 70h138l-69 56Z"/>
      ${put("heart", 156, 118, 40)}</g>
      ${put("star", 52, 82, 34, -12)}${put("star", 262, 140, 28, 14)}`
  };
  const scene = (name) => wrap("0 0 320 180", (SCENES[name] || SCENES.flowers)(), "scene-art")
    .replace("<svg ", '<svg preserveAspectRatio="xMidYMid slice" ');

  /* ---------- Present (the lid is a separate group so it can fly off) -------- */
  const gift = () => wrap("0 0 200 200", `
    <g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
      <path fill="var(--gift, #F19BAE)" d="M32 92h136v92H32Z"/><path fill="var(--ribbon, #C4263A)" d="M88 92h24v92H88Z"/>
      <g class="gift-lid"><path fill="var(--gift, #F19BAE)" d="M22 64h156v32H22Z"/><path fill="var(--ribbon, #C4263A)" d="M86 64h28v32H86Z"/>
      <path fill="var(--ribbon, #C4263A)" d="M100 62C70 66 46 52 54 34c8-16 36-4 46 28Zm0 0c30 4 54-10 46-28-8-16-36-4-46 28Z"/><circle cx="100" cy="60" r="10" fill="var(--ribbon, #C4263A)"/></g>
    </g>`, "gift-art");

  /** Dark jungle used by the flashlight challenge. */
  const jungle = () => {
    const greens = ["#2F6B58", "#4C8F6B", "#3F7F62", "#5C9E70"];
    let out = `<rect width="400" height="480" fill="#1E4A3E"/><path fill="#2B5C4A" d="M0 330c80-40 140 10 220-20s130-20 180 0v170H0Z"/><path fill="none" stroke="#8A6A45" stroke-width="16" d="M60-10c30 90-20 170 14 260M330-10c-24 80 20 150-10 230"/>`;
    for (let i = 0; i < 26; i++) {
      const x = (i * 83) % 420 - 10, y = 90 + ((i * 131) % 420);
      out += leaf(x, y, ((i * 47) % 100) - 50, 0.8 + (i % 4) * 0.2, greens[i % 4]);
    }
    return wrap("0 0 400 480", out).replace("<svg ", '<svg preserveAspectRatio="xMidYMid slice" ');
  };

  return { icon, puppy, ladybug, scene, gift, jungle, names: Object.keys(ICONS) };
})();
