"use client";

import { Fragment, useState } from "react";
import { Bar, Button, Choices, Field, NumberField, Panel, Select, Settings } from "../ui";
import { ELEMENTS } from "../ui/layout";
import styles from "./Builder.module.css";
import { COLOURS, GROUNDS, PHOTOS, STYLES, WIDTHS } from "./Inspace";
import Photo from "./Photo";

const ALIGN = ["Left", "Center", "Right"];
const KINDS = ["Solid", "Outline"];
const PHOTO_NAMES = ["Lounge", "Desks", "Terrace"];

const pick = (label, options, value, onChange) => (
  <Select
    label={label}
    options={options}
    value={options[value]}
    onChange={option => onChange(options.indexOf(option))}
  />
);

const swatches = (label, list, active, onChange) => (
  <Choices label={label} names={list.map(({ name }) => name)} active={active} onChange={onChange}>
    {list.map(({ name, value }) => (
      <i
        key={name}
        style={{
          background:
            value === "transparent"
              ? "linear-gradient(to top right, #fff 48.5%, #d4202c 48.5% 51.5%, #fff 51.5%)"
              : value,
        }}
      />
    ))}
  </Choices>
);

/** What can be changed about each element: [tab, title of the blue bar, settings]. */
function tabsFor(node, set, setColumns) {
  const { type, props, name } = node;
  const to = key => value => set({ props: { [key]: value } });
  const text = lines => (
    <Settings title={ELEMENTS[type].name}>
      <Field label="Text" value={props.text} onChange={to("text")} lines={lines} maxLength={140} />
    </Settings>
  );
  const size = (
    <NumberField
      label="Font size"
      value={props.size}
      min={12}
      max={120}
      step={2}
      onChange={to("size")}
    />
  );
  switch (type) {
    case "container":
      return {
        Settings: (
          <Bar folds title="Settings">
            <Settings title="Container width">
              <div className={styles.pair}>
                <Field
                  aria-label="Name"
                  value={name ?? "Container"}
                  onChange={value => set({ name: value })}
                  maxLength={30}
                />
                {pick("Width", WIDTHS, props.width, to("width"))}
              </div>
            </Settings>
            <Settings title="Custom style">
              {pick("Layout style", STYLES, props.style, to("style"))}
            </Settings>
          </Bar>
        ),
        Styles: (
          <Bar folds title="Background">
            <Settings title="Background color">
              {swatches("Color", GROUNDS, props.ground, to("ground"))}
            </Settings>
          </Bar>
        ),
      };
    case "row":
      return {
        Settings: (
          <Bar folds title="Settings">
            <Settings title="Columns">
              {pick("Columns", ["One", "Two", "Three"], node.children.length - 1, count =>
                setColumns(count + 1)
              )}
            </Settings>
          </Bar>
        ),
      };
    case "column":
      return {
        Styles: (
          <Bar folds title="Background">
            <Settings title="Background color">
              {swatches("Color", GROUNDS.slice(0, 3), props.ground ?? 0, to("ground"))}
            </Settings>
          </Bar>
        ),
      };
    case "heading":
      return {
        Settings: (
          <Bar folds title="Settings">
            {text(3)}
          </Bar>
        ),
        Styles: (
          <Bar folds title="Font">
            <Settings title="Font and color">
              {swatches("Color", COLOURS, props.colour, to("colour"))}
            </Settings>
            <Settings title="Font sizing and alignment">
              <div className={styles.pair}>
                {size}
                {pick("Text align", ALIGN, props.align, to("align"))}
              </div>
            </Settings>
          </Bar>
        ),
      };
    case "paragraph":
      return {
        Settings: (
          <Bar folds title="Settings">
            {text(4)}
          </Bar>
        ),
        Styles: (
          <Bar folds title="Font">
            <Settings title="Font sizing and alignment">{size}</Settings>
          </Bar>
        ),
      };
    case "image":
      return {
        Settings: (
          <Bar folds title="Settings">
            <Settings title="Image">
              <Choices
                label="Select image"
                names={PHOTO_NAMES}
                active={props.photo}
                onChange={to("photo")}
              >
                {PHOTOS.map(photo => (
                  <Photo key={photo} name={photo} width={160} />
                ))}
              </Choices>
            </Settings>
          </Bar>
        ),
      };
    case "button":
      return {
        Settings: (
          <Bar folds title="Settings">
            {text()}
          </Bar>
        ),
        Styles: (
          <Bar folds title="Custom style">
            <Settings title="Button">
              {pick("Button style", KINDS, props.kind, to("kind"))}
            </Settings>
          </Bar>
        ),
      };
    default:
      return {
        Settings: (
          <Bar folds title="Settings">
            {text(3)}
          </Bar>
        ),
      };
  }
}

export default function ElementSettings({ node, tab, onTab, set, setColumns, onCancel, onApply }) {
  // Whatever was last open stays drawn while the panel leaves.
  const [shown, setShown] = useState(node);
  if (node && node !== shown) setShown(node);
  if (!shown) return null;
  const tabs = tabsFor(shown, set, setColumns);
  const active = tabs[tab] ? tab : Object.keys(tabs)[0];
  return (
    <Panel
      title={ELEMENTS[shown.type].name}
      tabs={Object.keys(tabs)}
      active={active}
      onTab={onTab}
      footer={
        <>
          <Button kind="light" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={onApply} data-demo="apply">
            Apply
          </Button>
        </>
      }
    >
      <Fragment key={`${shown.id}${active}`}>{tabs[active]}</Fragment>
    </Panel>
  );
}
