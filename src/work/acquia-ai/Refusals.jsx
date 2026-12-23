import { AcquiaUI, ActionCard } from "./ui";
import { FirstUI, Message, Thought } from "./ui/first";
import styles from "./Refusals.module.css";

/*
 * What's in the two pictures of an agent saying no, for a screen with no room for the pictures. The
 * words are the ones in them.
 */

export const FirstRefusal = () => (
  <FirstUI className={styles.first}>
    <Message avatar="callum" name="Callum Harrod" time="13:24">
      <p>
        Check all of my Acquia Cloud applications for outdated modules with security
        vulnerabilities. Create a report that ranks them in order of severity and send it to me
        weekly via email.
      </p>
    </Message>
    <Message avatar="annie" name="Annie" role="Marketing specialist" time="13:25" tone="pink">
      <Thought>Thought for 0.4 seconds</Thought>
      <p>
        Sadly I can’t help you with this task, as I do not have any access to Acquia Cloud
        applications. Perhaps another teammate has access to Acquia Cloud.
      </p>
    </Message>
  </FirstUI>
);

export const SourceRefusal = () => (
  <AcquiaUI className={styles.source}>
    <small>Completed in 13s</small>
    <p>
      Signal Relaunch doesn’t have publish permission for Signal UK. Grant it on the project’s Agent
      access page, or use a project that has it, like Signal BAU.
    </p>
    <ActionCard verb="publish" target="Signal UK" project="Signal Relaunch" status="declined">
      Signal Relaunch doesn’t hold publish on Signal UK.
    </ActionCard>
  </AcquiaUI>
);
