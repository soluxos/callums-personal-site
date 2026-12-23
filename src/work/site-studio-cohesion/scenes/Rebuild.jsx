"use client";

import Stage from "@/components/Stage/Stage";
import { useLoop } from "@/components/Stage/useSequence";
import {
  Bar,
  Button,
  Choices,
  Element,
  ElementGroup,
  Field,
  Icon,
  IconButton,
  LayoutCanvas,
  Panel,
  PublishSwitch,
  ScreenRow,
  Search,
  Select,
  Settings,
  Sidebar,
  StudioUI,
} from "../ui";
import { change } from "../ui/layout";
import Code from "./Code";
import Inspace, { COLOURS, HOME } from "./Inspace";
import Photo from "./Photo";
import styles from "./Rebuild.module.css";

const LAYOUT = change(HOME, "f-row", () => ({ closed: true }));
const SIZES = [
  ["xl", 48, "1.25"],
  ["lg", 40, ""],
  ["sm", 32, ""],
  ["xs", 28, ""],
];

/*
 * The parts of the app, in the order they come round. `code` stands for how each was written before
 * and `Now` is what it became. `live` is true once its test has passed.
 */
const PARTS = [
  {
    test: "elements",
    width: 250,
    code: `
<section ng-repeat="group in vm.groups">
  <h4 ng-bind="group.title"></h4>
  <ul ng-show="group.open">
    <li ng-repeat="element in group.items
          track by element.uid"
        ng-class="{ held: element.held }"
        ng-mousedown="vm.grab(element)">
      <i ng-class="element.icon"></i>
      {{ element.title }}
      <a ng-click="vm.add(element)"></a>
    </li>
  </ul>
</section>

<p ng-if="!vm.groups.length">
  {{ vm.message }}
</p>`,
    Now: ({ live }) => (
      <Sidebar>
        <Search />
        <ElementGroup title="Layout elements">
          <Element type="container" />
          <Element type="row" />
        </ElementGroup>
        <ElementGroup title="Content elements">
          <Element type="heading" hovered={live} />
          <Element type="paragraph" />
          <Element type="link" />
          <Element type="quote" />
        </ElementGroup>
      </Sidebar>
    ),
  },
  {
    test: "layout-canvas",
    width: 372,
    code: `
app.directive("layoutCanvas", function () {
  return {
    restrict: "E",
    scope: { nodes: "=" },
    templateUrl: "layout-canvas.html",
    controller: function ($scope) {
      $scope.$watch("nodes", function () {
        $scope.$emit("canvas:changed");
      }, true);

      $scope.select = function (node) {
        $scope.selected = node;
        $scope.$broadcast("select", node);
      };
    },
  };
});`,
    Now: ({ live, still }) => (
      <div className={styles.canvas}>
        <div>
          <IconButton icon="plus" label="Elements" kind="primary" />
          <IconButton icon="undo" label="Undo" />
          <IconButton icon="redo" label="Redo" disabled />
        </div>
        <LayoutCanvas
          layout={LAYOUT}
          width={344}
          selected={live ? "d-heading" : "b-photo"}
          still={still}
        />
      </div>
    ),
  },
  {
    test: "style-editor",
    width: 340,
    code: `
<tr ng-repeat="screen in vm.screens">
  <td>
    <i ng-class="screen.icon"></i>
  </td>
  <td>
    <label>{{ vm.labels.size }}</label>
    <input type="text"
      ng-model="style[screen.key].size"
      ng-focus="vm.open(screen)"
      ng-change="vm.apply(screen)">
  </td>
  <td>
    <input type="text"
      ng-model="style[screen.key].line"
      ng-change="vm.apply(screen)">
  </td>
</tr>`,
    Now: ({ live }) => (
      <section className={styles.editor}>
        <Bar title="Font">
          <Settings title="Font sizing and alignment">
            {SIZES.map(([screen, size, line], index) => (
              <ScreenRow key={screen} screen={screen} active={live && index === 0}>
                <Field label="Font size" value={size} focused={live && index === 0} />
                <Field label="Line height" value={line} />
              </ScreenRow>
            ))}
          </Settings>
        </Bar>
      </section>
    ),
  },
  {
    test: "page-builder",
    width: 440,
    code: `
$rootScope.$on("element:drop",
  function (event, element, place) {
    var html = $compile(element.html)(
      element.scope
    );
    $(".page").find(place).append(html);

    $timeout(function () {
      $rootScope.$digest();
      vm.outline(element);
    });
  });

$rootScope.$on("element:select",
  function (event, element) {
    vm.outline(element);
  });`,
    Now: ({ live, still }) => (
      <div className={styles.builder}>
        <Inspace layout={HOME} selected={live ? "d-heading" : undefined} still={still} />
      </div>
    ),
  },
  {
    test: "settings",
    width: 270,
    code: `
app.controller("SettingsCtrl",
  function ($scope, $timeout) {
    var vm = this;

    $scope.$watch("model",
      function (next, before) {
        if (next === before) return;
        $timeout(function () {
          vm.changed = true;
          $scope.$apply();
        });
      }, true);

    vm.apply = function () {
      $scope.$emit("settings:apply");
    };
  });`,
    Now: ({ live }) => (
      <Panel
        title="Heading"
        tabs={["Settings", "Styles"]}
        active="Styles"
        footer={
          <>
            <Button kind="light">Cancel</Button>
            <Button>Apply</Button>
          </>
        }
      >
        <Bar title="Font">
          <Settings title="Font and color">
            <Choices label="Color" active={live ? 1 : 0}>
              {COLOURS.map(({ name, value }) => (
                <i key={name} style={{ background: value }} />
              ))}
            </Choices>
          </Settings>
          <Settings title="Font sizing and alignment">
            <Select label="Text align" value="Left" />
          </Settings>
        </Bar>
      </Panel>
    ),
  },
  {
    test: "publish",
    width: 300,
    code: `
<div class="publish"
  ng-controller="PublishCtrl as vm">
  <label ng-class="{ on: vm.status }">
    <input type="checkbox"
      ng-model="vm.status"
      ng-change="vm.save()">
    {{ vm.status ? vm.on : vm.off }}
  </label>
  <span ng-show="vm.saving">
    <i class="spinner"></i>
  </span>
  <button ng-click="vm.save()"
    ng-disabled="vm.saving">
    {{ vm.label }}
  </button>
</div>`,
    Now: ({ live }) => (
      <div className={styles.publish}>
        <div>
          <Photo name="desks" width={320} />
        </div>
        <h4>Hot desks</h4>
        <PublishSwitch on={live} />
        <Button>Save</Button>
      </div>
    ),
  },
];

const GAP = 40;
const TOTAL = PARTS.reduce((sum, { width }) => sum + width + GAP, 0);

/** The nth part on the strip, which has no end, and how far along it is. */
function partAt(n) {
  const place = ((n % PARTS.length) + PARTS.length) % PARTS.length;
  const before = PARTS.slice(0, place).reduce((sum, { width }) => sum + width + GAP, 0);
  return { ...PARTS[place], left: Math.floor(n / PARTS.length) * TOTAL + before };
}

const STEPS = [
  ["along", 850],
  ["turn", 1000],
  ["test", 750],
  ["pass", 1300],
];

/** One part of the app after another turns from AngularJS into React, and passes its tests. */
export default function Rebuild({ mode }) {
  const { index, lap } = useLoop(STEPS, { mode, rest: "pass" });
  const now = index < 0 ? lap : lap + 1;
  const { left, width } = partAt(now);
  const nearby = Array.from({ length: 9 }, (_, i) => now - 4 + i);

  return (
    <Stage mode={mode}>
      <StudioUI className={styles.scene}>
        <div className={styles.foot} />
        <div className={styles.strip} style={{ "--at": left + width / 2 }}>
          {nearby.map(n => {
            const { test, code, Now, ...place } = partAt(n);
            const turned = n < now || (n === now && index !== 0);
            const passed = n < now || (n === now && (index < 0 || index === 3));
            const state = passed ? "passed" : n === now && index === 2 ? "running" : "waiting";
            return (
              <div
                key={n}
                className={styles.part}
                style={{ "--x": place.left, "--w": place.width }}
                data-turned={turned || undefined}
                data-turning={(n === now && (index === 1 || index === 2)) || undefined}
              >
                <div className={styles.label}>
                  <span>AngularJS</span>
                  <span>React</span>
                </div>
                <div className={styles.card}>
                  <div className={styles.face}>
                    <Code>{code}</Code>
                  </div>
                  <div className={styles.face}>
                    <Now live={passed} still={mode === "still"} />
                  </div>
                </div>
                <div className={styles.test} data-state={state}>
                  <i>
                    <Icon name="check" size={11} />
                  </i>
                  {test}.cy.js
                </div>
              </div>
            );
          })}
        </div>
      </StudioUI>
    </Stage>
  );
}
