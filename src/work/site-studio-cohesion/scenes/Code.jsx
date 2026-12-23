import styles from "./Code.module.css";

const PARTS = [
  ["string", /^("[^"\n]*"|'[^'\n]*'|"[^"]*")/],
  ["tag", /^<\/?[a-z][a-z-]*|^\/?>/],
  ["scope", /^\$[a-zA-Z]+|^vm\b|^\{\{|^\}\}/],
  ["attribute", /^[a-z][a-z-]*(?==)/],
  ["keyword", /^(function|return|if|var|true|false)\b/],
  ["name", /^[a-zA-Z]+(?=\()/],
  ["plain", /^([a-zA-Z0-9_-]+|\s+|.)/],
];

function* pieces(line) {
  let rest = line;
  while (rest) {
    const [kind, pattern] = PARTS.find(([, test]) => test.test(rest));
    const [text] = rest.match(pattern);
    yield [kind, text];
    rest = rest.slice(text.length);
  }
}

/** Old code in an editor, coloured in. Once it's `gone` it has been deleted, from its last line up. */
export default function Code({ children, gone }) {
  const lines = children.trim().split("\n");
  return (
    <pre className={styles.code} data-gone={gone || undefined} style={{ "--lines": lines.length }}>
      {[...lines, ""].map((line, number) => (
        <code key={number} style={{ "--n": lines.length - number }}>
          {[...pieces(line)].map(([kind, text], index) => (
            <span key={index} data-kind={kind}>
              {text}
            </span>
          ))}
          {"\n"}
        </code>
      ))}
    </pre>
  );
}
