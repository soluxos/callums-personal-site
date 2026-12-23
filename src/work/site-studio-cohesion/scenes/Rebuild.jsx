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
  ["lg", 40, "1.25"],
  ["sm", 32, "1.3"],
  ["xs", 28, "1.3"],
];

/*
 * The parts of the app, three to a screen. `code` stands for how each was written before and `Now`
 * is what it became. `live` is true once its test has passed. Every screen is 1336 across in all.
 */
const ELEMENTS = {
  test: "elements",
  width: 260,
  code: `
<section
  ng-repeat="group in vm.groups">
  <h4 ng-bind="group.title"></h4>
  <ul ng-show="group.open">
    <li ng-repeat="el in group.items
          track by el.uid"
        ng-class="{ held: el.held }"
        ng-mousedown="vm.grab(el)">
      <i ng-class="el.icon"></i>
      {{ el.title }}
      <a ng-click="vm.add(el)"></a>
    </li>
  </ul>
</section>

<p ng-if="!vm.groups.length">
  {{ vm.message }}
</p>

<div ng-show="vm.loading">
  <i class="spinner"></i>
</div>`,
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
        <Element type="image" />
        <Element type="button" />
      </ElementGroup>
    </Sidebar>
  ),
};

const CANVAS = {
  test: "layout-canvas",
  width: 328,
  code: `
app.directive("layoutCanvas",
  function () {
    return {
      restrict: "E",
      scope: { nodes: "=" },
      templateUrl: "canvas.html",
      controller: function ($scope) {
        $scope.$watch("nodes",
          function () {
            $scope.$emit("canvas:changed");
          }, true);

        $scope.select = function (node) {
          $scope.selected = node;
          $scope.$broadcast("select", node);
        };

        $scope.$on("$destroy",
          function () {
            $scope.nodes = null;
          });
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
        width={304}
        selected={live ? "d-heading" : "b-photo"}
        still={still}
      />
    </div>
  ),
};

const PAGE_BUILDER = {
  test: "page-builder",
  width: 748,
  code: `
$rootScope.$on("element:drop", function (event, element, place) {
  var html = $compile(element.html)(element.scope);
  $(".page").find(place).append(html);

  $timeout(function () {
    $rootScope.$digest();
    vm.outline(element);
    $rootScope.$broadcast("canvas:refresh", vm.page);
  });
});

$rootScope.$on("element:select", function (event, element) {
  $(".page .outline").remove();
  vm.outline(element);
});

vm.outline = function (element) {
  var box = $(element.node)[0].getBoundingClientRect();
  $("<div class='outline'></div>")
    .css({ top: box.top, left: box.left, width: box.width })
    .appendTo(".page");
};`,
  Now: ({ live, still }) => (
    <div className={styles.builder}>
      <Inspace layout={HOME} selected={live ? "d-heading" : undefined} still={still} />
    </div>
  ),
};

const STYLE_EDITOR = {
  test: "style-editor",
  width: 328,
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
    <label>{{ vm.labels.line }}</label>
    <input type="text"
      ng-model="style[screen.key].line"
      ng-focus="vm.open(screen)"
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
      <Bar title="Layout" open={false} />
    </section>
  ),
};

const PUBLISH = {
  test: "publish",
  width: 738,
  code: `
<form class="publish" ng-controller="PublishCtrl as vm" ng-submit="vm.save()">
  <h4 ng-bind="vm.page.title"></h4>
  <label ng-class="{ on: vm.status, off: !vm.status }">
    <input type="checkbox" ng-model="vm.status" ng-change="vm.save()">
    {{ vm.status ? vm.labels.published : vm.labels.unpublished }}
  </label>
  <span ng-show="vm.saving">
    <i class="spinner"></i>
  </span>
  <p ng-if="vm.error" ng-bind="vm.error"></p>
  <button type="submit" ng-disabled="vm.saving || !vm.changed">
    {{ vm.labels.save }}
  </button>
</form>

<div class="page" ng-include="vm.page.template"
  ng-class="{ saving: vm.saving }"
  onload="vm.ready()">
</div>`,
  Now: ({ live }) => (
    <div className={styles.publish}>
      <div>
        <Photo name="square" width={740} />
      </div>
      <h4>Hot desks</h4>
      <PublishSwitch on={live} />
      <Button>Save</Button>
    </div>
  ),
};

const SETTINGS = {
  test: "settings",
  width: 270,
  code: `
app.controller("SettingsCtrl",
  function ($scope, $timeout) {
    var vm = this;

    $scope.$watch("model",
      function (next, last) {
        if (next === last) return;
        $timeout(function () {
          vm.changed = true;
          $scope.$apply();
        });
      }, true);

    vm.apply = function () {
      vm.changed = false;
      $scope.$emit("apply", vm);
    };

    vm.cancel = function () {
      $scope.$emit("close");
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
};

const SCREENS = [
  [ELEMENTS, CANVAS, PAGE_BUILDER],
  [STYLE_EDITOR, PUBLISH, SETTINGS],
];
const EDGE = 20;
const GAP = 16;

const STEPS = [
  ["arrive", 1500],
  ["first", 1150],
  ["second", 1150],
  ["third", 1150],
  ["whole", 2700],
];
const WHOLE = STEPS.length - 1;

/**
 * A screen of AngularJS is deleted, one part at a time, and the working React part is there in its
 * place, with its test passed. Then along comes the next screen.
 */
export default function Rebuild({ mode }) {
  const { index, lap } = useLoop(STEPS, { mode, rest: "whole" });
  // Every lap starts with a new screen, so the one that's on is the one after the last.
  const now = index < 0 ? lap : lap + 1;
  const at = index < 0 ? WHOLE : index;
  const part = Math.min(2, Math.max(0, at - 1));
  const middles = SCREENS[now % 2].map(({ width }, place, all) => {
    const before = all.slice(0, place).reduce((sum, one) => sum + one.width + GAP, EDGE);
    return before + width / 2;
  });

  return (
    <Stage mode={mode}>
      <StudioUI
        className={styles.scene}
        style={{ "--now": now, "--part": part, "--middle": middles[part] }}
      >
        <div className={styles.strip}>
          {[now - 1, now, now + 1].map(n => (
            <div key={n} className={styles.screen} style={{ "--n": n }}>
              {SCREENS[Math.abs(n) % 2].map(({ test, width, code, Now }, place) => {
                const gone = n < now || (n === now && at > place);
                const passed = n < now || (n === now && at > place + 1);
                return (
                  <div
                    key={test}
                    className={styles.part}
                    style={{ "--size": width }}
                    data-gone={gone || undefined}
                    data-passed={passed || undefined}
                  >
                    <div className={styles.name}>
                      <span>AngularJS</span>
                      <span>React</span>
                    </div>
                    <div className={styles.test}>
                      {test}.cy.js
                      <i>
                        <Icon name="check" size={11} />
                      </i>
                    </div>
                    <div className={styles.panel}>
                      <Now live={passed} still={mode === "still"} />
                      <Code gone={gone}>{code}</Code>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </StudioUI>
    </Stage>
  );
}
