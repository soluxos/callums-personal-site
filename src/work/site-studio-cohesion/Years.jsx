import styles from "./Years.module.css";

/** The two jobs, each as long as it lasted, and what Site Studio had grown to by the end of them. */
export default function Years() {
  return (
    <div className={styles.years}>
      <div className={styles.jobs}>
        <section>
          <h3>Senior Frontend Designer</h3>
          <p>Sep 2018 to May 2020</p>
        </section>
        <section>
          <h3>Senior Software Engineer</h3>
          <p>May 2020 to Jan 2025</p>
        </section>
      </div>
      <dl>
        <div>
          <dt>customers by the end of those years</dt>
          <dd>1,000+</dd>
        </div>
        <div>
          <dt>in attached revenue, from hosting deals that included it</dt>
          <dd>$45m</dd>
        </div>
      </dl>
    </div>
  );
}
