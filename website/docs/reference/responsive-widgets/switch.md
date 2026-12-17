---
title: Switch (PREVIEW)
sidebar_label: Switch
hide_title: true
description: The Switch widget lets users turn a setting on or off.
toc_max_heading_level: 3
---

<!-- vale off -->

<div className="tag-wrapper">
 <h1>Switch (PREVIEW)</h1>

<Tags
tags={[
{ name: "Business", link: "https://www.appsmith.com/pricing", additionalClass: "business" },
{ name: "Enterprise", link: "https://www.appsmith.com/pricing", additionalClass: "enterprise" }
]}
/>
</div>

<!-- vale on -->

:::caution Preview feature
Responsive Widgets are in preview and included in every Business and Enterprise plan. Behavior and properties may change. See [Availability](/reference/responsive-widgets#availability).
:::

The Switch widget shows one toggle with a label. Users turn it on or off. Use it for settings that take effect right away, for example "Show archived items."

<ZoomImage src="/img/responsive-widgets/switch.png" alt="Switch widget in a Responsive app" caption="Switch widget" />

Widget type: `WDS_SWITCH_WIDGET`

## Content properties

These properties appear in the **Content** tab of the property pane.

### Label

#### Text `string`

<dd>

Sets the label shown next to the switch. Default: `Label`.

</dd>

#### Position `string`

<dd>

Sets where the label appears. You cannot bind this property. Options:

- **Start**: the label appears before the switch.
- **End**: the label appears after the switch.

Default: **Start**.

</dd>

### General

#### Default state `boolean`

<dd>

Sets whether the switch is on when the widget loads. If you change this value, the widget's state updates to match. Default: on.

</dd>

#### Visible `boolean`

<dd>

Controls whether the widget is visible when the app runs. Default: on.

</dd>

#### Disabled `boolean`

<dd>

Stops users from turning the switch on or off. Default: off.

</dd>

#### Read only `boolean`

<dd>

Shows whether the switch is on but stops users from changing it. Users can still focus the switch with the keyboard. Default: off.

Read only changes only what users can do in the widget. It does not protect your data, so keep validating changes in your queries.

</dd>

#### Animate loading `boolean`

<dd>

Shows a loading animation while the widget's data loads. Default: on.

</dd>

## Style properties

These properties appear in the **Style** tab of the property pane.

### Custom styling

These settings are in the **Custom styling** section, at the end of the **Style** tab. An empty setting uses the theme value. For theme colors, dark mode, and the rules for custom CSS, see [Custom styling](/reference/responsive-widgets/custom-styling).

#### Accent color `string`

<dd>

Builds the hover, pressed, focus, and text colors of this widget from one color, in light and dark mode. Lists and menus that the widget opens use them too. Empty means the accent of the nearest container that sets one, or the theme accent.

</dd>

#### Custom CSS `string`

<dd>

Adds plain CSS to this widget. Rules apply only inside the widget, and `&` is the box around the widget, its label included, not the part inside it. To style an inner part, use its element selector, for example `button` or `input`. You cannot bind this property.

</dd>

## Reference properties

Reference properties let you read the widget's state in bindings and code, for example `{{Switch1.isVisible}}`. You cannot set them directly.

#### isVisible `boolean`

<dd>

Shows whether the widget is visible.

*Example:*

```js
{{Switch1.isVisible}}
```

</dd>

#### isSwitchedOn `boolean`

<dd>

Shows whether the switch is on.

*Example:*

```js
{{Switch1.isSwitchedOn}}
```

</dd>

#### isDisabled `boolean`

<dd>

Shows whether the widget is disabled.

*Example:*

```js
{{Switch1.isDisabled}}
```

</dd>

#### isReadOnly `boolean`

<dd>

Shows whether the widget is read only.

*Example:*

```js
{{Switch1.isReadOnly}}
```

</dd>

## Methods

Methods let you change the widget's properties from code, for example in a JS Object.

#### setVisibility (param: boolean): Promise

<dd>

Shows or hides the widget.

*Example:*

```js
Switch1.setVisibility(true)
```

</dd>

#### setDisabled (param: boolean): Promise

<dd>

Turns the disabled state on or off.

*Example:*

```js
Switch1.setDisabled(false)
```

</dd>

#### setReadOnly (param: boolean): Promise

<dd>

Turns **Read only** on or off.

*Example:*

```js
Switch1.setReadOnly(true)
```

</dd>

#### setRequired (param: boolean): Promise

<dd>

Sets the widget's `isRequired` property. The Switch widget has no **Required** setting in the property pane.

*Example:*

```js
Switch1.setRequired(true)
```

</dd>

#### setValue (param: boolean): Promise

<dd>

Turns the switch on or off.

*Example:*

```js
Switch1.setValue(false)
```

</dd>

## Events

#### onChange

<dd>

Runs when the user turns the switch on or off.

</dd>
