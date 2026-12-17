---
title: Checkbox (PREVIEW)
sidebar_label: Checkbox
hide_title: true
description: The Checkbox widget lets users make a yes or no choice.
toc_max_heading_level: 3
---

<!-- vale off -->

<div className="tag-wrapper">
 <h1>Checkbox (PREVIEW)</h1>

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

The Checkbox widget shows one checkbox with a label. Users check or clear it to make a yes or no choice. Use it for consent, for example "I agree to the terms," or for a single on or off option in a form.

<ZoomImage src="/img/responsive-widgets/checkbox.png" alt="Checkbox widget in a Responsive app" caption="Checkbox widget" />

Widget type: `WDS_CHECKBOX_WIDGET`

## Content properties

These properties appear in the **Content** tab of the property pane.

### Label

#### Text `string`

<dd>

Sets the label shown next to the checkbox. Default: `Label`.

</dd>

#### Tooltip `string`

<dd>

Shows help text next to the label.

</dd>

### Validations

#### Required `boolean`

<dd>

Makes checking the box mandatory. When on and the box is not checked, the checkbox shows as invalid. Default: off.

</dd>

### General

#### Default state `boolean`

<dd>

Sets whether the box is checked when the widget loads. If you change this value, the widget's checked state updates to match. Default: on (checked).

</dd>

#### Visible `boolean`

<dd>

Controls whether the widget is visible when the app runs. Default: on.

</dd>

#### Disabled `boolean`

<dd>

Stops users from checking or clearing the box. Default: off.

</dd>

#### Read only `boolean`

<dd>

Shows whether the box is checked but stops users from changing it. Users can still focus the box with the keyboard. Default: off.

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

Reference properties let you read the widget's state in bindings and code, for example `{{Checkbox1.isVisible}}`. You cannot set them directly.

#### isVisible `boolean`

<dd>

Shows whether the widget is visible.

*Example:*

```js
{{Checkbox1.isVisible}}
```

</dd>

#### isChecked `boolean`

<dd>

Shows whether the box is checked.

*Example:*

```js
{{Checkbox1.isChecked}}
```

</dd>

#### isDisabled `boolean`

<dd>

Shows whether the widget is disabled.

*Example:*

```js
{{Checkbox1.isDisabled}}
```

</dd>

#### isReadOnly `boolean`

<dd>

Shows whether the widget is read only.

*Example:*

```js
{{Checkbox1.isReadOnly}}
```

</dd>

## Methods

Methods let you change the widget's properties from code, for example in a JS Object.

#### setVisibility (param: boolean): Promise

<dd>

Shows or hides the widget.

*Example:*

```js
Checkbox1.setVisibility(true)
```

</dd>

#### setDisabled (param: boolean): Promise

<dd>

Turns the disabled state on or off.

*Example:*

```js
Checkbox1.setDisabled(false)
```

</dd>

#### setReadOnly (param: boolean): Promise

<dd>

Turns **Read only** on or off.

*Example:*

```js
Checkbox1.setReadOnly(true)
```

</dd>

#### setRequired (param: boolean): Promise

<dd>

Turns the **Required** setting on or off.

*Example:*

```js
Checkbox1.setRequired(true)
```

</dd>

#### setValue (param: boolean): Promise

<dd>

Checks or clears the box.

*Example:*

```js
Checkbox1.setValue(false)
```

</dd>

## Events

#### onCheckChange

<dd>

Runs when the user checks or clears the box.

</dd>
