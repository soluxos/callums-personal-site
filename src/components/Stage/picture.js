/**
 * For a control that belongs in the picture but has nowhere to go, like the "Help" button in a
 * product's top bar: `<IconButton {...picture} />`.
 *
 * It answers to the pointer like any other, so nothing on screen feels dead. It takes no focus and
 * isn't announced, because there's nothing for a keyboard or a screen reader to do with it. Inside
 * something inert (a scene nobody can use) there's no need for it.
 */
export const picture = {
  tabIndex: -1,
  "aria-hidden": true,
  onMouseDown: event => event.preventDefault(),
};
