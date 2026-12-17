---
title: Signature (PREVIEW)
sidebar_label: Signature
hide_title: true
description: The Signature widget lets users draw a signature and saves it as a PNG data URI.
toc_max_heading_level: 3
---

<!-- vale off -->

<div className="tag-wrapper">
 <h1>Signature (PREVIEW)</h1>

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

The Signature widget gives users a pad to draw a signature. It saves the drawing as a PNG data URI. Use it for approvals, consent forms, and delivery confirmations.

Widget type: `WDS_SIGNATURE_WIDGET`

<ZoomImage src="/img/responsive-widgets/signature.png" alt="Signature widget in a Responsive app" caption="Signature widget" />

## Content properties

These properties appear in the **Content** tab of the property pane.

### Label

#### Text `string`

<dd>

Sets the label of the widget. Default: `Label`.

</dd>

### Validations

#### Required `boolean`

<dd>

Makes a signature required. When it is on and the pad is empty, `isValid` is `false`. Default: off.

</dd>

### General

#### Tooltip `string`

<dd>

Shows help text or details next to the label.

</dd>

#### Pen color `string`

<dd>

Sets the color of the pen as a hex string, such as `#2E3D49`. Takes `#rrggbb` or `#rrggbbaa`. Leave it empty to use the theme's text color.

</dd>

#### Background color `string`

<dd>

Sets the background of the pad as a hex string, such as `#FFFFFF`. Takes `#rrggbb` or `#rrggbbaa`. The saved PNG includes this background. Leave it empty for a transparent background.

</dd>

#### Visible `boolean`

<dd>

Controls whether the widget is visible. Default: on.

</dd>

#### Disabled `boolean`

<dd>

Stops users from drawing on the pad. Default: off.

</dd>

#### Read only `boolean`

<dd>

Shows the signature but stops users from drawing. The clear button is hidden. Default: off.

Read only changes only what users can do in the widget. It does not protect your data, so keep validating changes in your queries.

</dd>

#### Animate loading `boolean`

<dd>

Controls the loading animation of the widget. Default: on.

</dd>

### Events

#### onSignatureChange

<dd>

Sets the action that runs when the signature changes. See [Events](#events).

</dd>

## Style properties

These properties appear in the **Style** tab of the property pane.

### Custom styling

These settings are in the **Custom styling** section, at the end of the **Style** tab. An empty setting uses the theme value. For theme colors, dark mode, and the rules for custom CSS, see [Custom styling](/reference/responsive-widgets/custom-styling).

#### Custom CSS `string`

<dd>

Adds plain CSS to this widget. Rules apply only inside the widget, and `&` is the widget itself. You cannot bind this property.

</dd>

## Reference properties

Reference properties let you read the widget's state in bindings and code, for example `{{Signature1.isVisible}}`. You cannot set them directly.

#### value `string`

<dd>

Holds the signature as a PNG data URI. It is empty when the pad is empty.

*Example:*

```js
{{Signature1.value}}
```

</dd>

#### isValid `boolean`

<dd>

Shows whether the widget is valid. If **Required** is on, it is `true` only when the pad has a signature. If **Required** is off, it is always `true`.

*Example:*

```js
{{Signature1.isValid}}
```

</dd>

#### isVisible `boolean`

<dd>

Shows whether the widget is visible.

*Example:*

```js
{{Signature1.isVisible}}
```

</dd>

#### isDisabled `boolean`

<dd>

Shows whether the widget is disabled.

*Example:*

```js
{{Signature1.isDisabled}}
```

</dd>

#### isReadOnly `boolean`

<dd>

Shows whether the widget is read only.

*Example:*

```js
{{Signature1.isReadOnly}}
```

</dd>

## Methods

Methods let you change the widget's properties from code, for example in a JS Object.

You cannot set a signature from code. Only a user can draw one. To clear the pad, use `resetWidget("Signature1")`.

#### setVisibility (param: boolean): Promise

<dd>

Shows or hides the widget.

*Example:*

```js
Signature1.setVisibility(false)
```

</dd>

#### setDisabled (param: boolean): Promise

<dd>

Turns the widget on or off.

*Example:*

```js
Signature1.setDisabled(true)
```

</dd>

#### setReadOnly (param: boolean): Promise

<dd>

Turns **Read only** on or off.

*Example:*

```js
Signature1.setReadOnly(true)
```

</dd>

## Events

#### onSignatureChange

<dd>

Runs when a user finishes a stroke or clears the signature. Read the new value in `{{Signature1.value}}`.

</dd>
