---
title: DatePicker (PREVIEW)
sidebar_label: DatePicker
hide_title: true
description: The DatePicker widget lets users pick a date, and optionally a time, from a calendar.
toc_max_heading_level: 3
---

<!-- vale off -->

<div className="tag-wrapper">
 <h1>DatePicker (PREVIEW)</h1>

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

The DatePicker widget lets users pick a date from a calendar or type it in. You can also let users pick a time, down to the second. Use it for dates such as a due date, a booking date, or a date of birth. To pick a start and end date, use the [DateRangePicker](/reference/responsive-widgets/date-range-picker) widget.

<ZoomImage src="/img/responsive-widgets/datepicker.png" alt="DatePicker widget in a Responsive app" caption="DatePicker widget" />

Widget type: `WDS_DATEPICKER_WIDGET`

## Content properties

These properties appear in the **Content** tab of the property pane.

### Type

#### Data type `string`

<dd>

Sets the kind of input. Choosing another type changes the widget into the matching input widget. You cannot bind this property. Options: **Single-line text**, **Multi-line text**, **Number**, **Password**, **Email**, **Phone number**, **Currency**, **Date**. Default: **Date**.

</dd>

### Data

#### Date format `string`

<dd>

Sets the format of `formattedDate`. Pick a format from the list, or switch to JS to enter a [moment.js](https://momentjs.com/docs/#/displaying/format/) format string. Default: `YYYY-MM-DD HH:mm`.

The list offers these formats: ISO 8601 (`YYYY-MM-DDTHH:mm:ss.sssZ`), `LLL`, `LL`, `YYYY-MM-DD HH:mm`, `YYYY-MM-DDTHH:mm:ss`, `YYYY-MM-DD hh:mm:ss A`, `DD/MM/YYYY HH:mm`, `D MMMM, YYYY`, `H:mm A D MMMM, YYYY`, `YYYY-MM-DD`, `MM-DD-YYYY`, `DD-MM-YYYY`, `MM/DD/YYYY`, `DD/MM/YYYY`, `DD/MM/YY`, and `MM/DD/YY`.

</dd>

#### Default Date `string`

<dd>

Sets the date shown when the widget loads. Pick a date, or switch to JS to bind an ISO date string. If you change this value, the widget's date updates to match. Default: empty.

*Example:*

```js
{{moment().format("YYYY-MM-DD")}}
```

</dd>

#### Time Precision `string`

<dd>

Sets how precise the time is, or hides the time picker. Options:

- **Day**: date only, no time picker.
- **Hour**
- **Minute**
- **Second**

Default: **Day**.

</dd>

#### First day of week `string`

<dd>

Sets the first day of the week in the calendar. Options: **Sunday** to **Saturday**. When you bind it, use one of `sun`, `mon`, `tue`, `wed`, `thu`, `fri`, or `sat`. Default: **Sunday**.

</dd>

### Label

#### Text `string`

<dd>

Sets the label shown above the date input. Default: `Label`.

</dd>

### Validations

#### Required `boolean`

<dd>

Makes picking a date mandatory. When on and no date is set, the widget is invalid and shows the message "Please select a valid date" after the user interacts with it. Default: off.

</dd>

#### Minimum Date `string`

<dd>

Sets the earliest date users can pick. A selected date outside the allowed range makes the widget invalid.

</dd>

#### Maximum Date `string`

<dd>

Sets the latest date users can pick. A selected date outside the allowed range makes the widget invalid.

</dd>

### General

#### Tooltip `string`

<dd>

Shows help text or details next to the label.

</dd>

#### Visible `boolean`

<dd>

Controls whether the widget is visible when the app runs. Default: on.

</dd>

#### Disabled `boolean`

<dd>

Stops users from changing the date. Default: off.

</dd>

#### Read only `boolean`

<dd>

Shows the date but stops users from changing it. The field has no border and no calendar button. Users can still move between the date parts with the keyboard. Default: off.

A required field that is empty stays invalid while it is read only, but it shows no error.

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

#### Background `string`

<dd>

Sets the background of the input field box. Takes a theme color or a custom color.

</dd>

#### Text color `string`

<dd>

Sets the text color of the input field box. Takes a theme color or a custom color. When it is empty and **Background** is set, the widget picks a readable text color.

</dd>

#### Disabled text color `string`

<dd>

Sets the text color of the input field box while the widget is disabled. Takes a theme color or a custom color. When it is empty, the widget uses **Text color**, or the theme color.

</dd>

#### Read-only text color `string`

<dd>

Sets the text color of the input field box while the widget is read only. Takes a theme color or a custom color. When it is empty, the widget uses **Text color** if **Background** is empty, and the theme color otherwise.

</dd>

#### Border color `string`

<dd>

Sets the border color of the input field box. Takes a theme color or a custom color. A color with no **Border width** draws a thin border.

</dd>

#### Border width `string`

<dd>

Sets the border width of the input field box. Options: **From theme** (default), **None**, **Thin**, **Medium**, **Thick**. You cannot bind this property.

</dd>

#### Corners `string`

<dd>

Sets the corner radius of the input field box. Options: **From theme** (default), **Sharp**, **Rounded**, **Pill**. You cannot bind this property.

</dd>

#### Custom CSS `string`

<dd>

Adds plain CSS to this widget. Rules apply only inside the widget, and `&` is the box around the widget, its label included, not the part inside it. To style an inner part, use its element selector, for example `button` or `input`. You cannot bind this property.

</dd>

## Reference properties

Reference properties let you read the widget's state in bindings and code, for example `{{DatePicker1.isVisible}}`. You cannot set them directly.

#### isVisible `boolean`

<dd>

Shows whether the widget is visible.

*Example:*

```js
{{DatePicker1.isVisible}}
```

</dd>

#### selectedDate `string`

<dd>

Holds the selected date as an ISO 8601 string. It is an empty string when no date is set.

*Example:*

```js
{{DatePicker1.selectedDate}}
```

</dd>

#### formattedDate `string`

<dd>

Holds the selected date in the format set in **Date format**. It is an empty string when no date is set.

*Example:*

```js
{{DatePicker1.formattedDate}}
```

</dd>

#### isDisabled `boolean`

<dd>

Shows whether the widget is disabled.

*Example:*

```js
{{DatePicker1.isDisabled}}
```

</dd>

#### isReadOnly `boolean`

<dd>

Shows whether the widget is read only.

*Example:*

```js
{{DatePicker1.isReadOnly}}
```

</dd>

## Methods

Methods let you change the widget's properties from code, for example in a JS Object.

#### setVisibility (param: boolean): Promise

<dd>

Shows or hides the widget.

*Example:*

```js
DatePicker1.setVisibility(true)
```

</dd>

#### setDisabled (param: boolean): Promise

<dd>

Turns the disabled state on or off.

*Example:*

```js
DatePicker1.setDisabled(false)
```

</dd>

#### setReadOnly (param: boolean): Promise

<dd>

Turns **Read only** on or off.

*Example:*

```js
DatePicker1.setReadOnly(true)
```

</dd>

## Events

#### onDateSelected

<dd>

Runs when the user selects or changes the date.

</dd>

#### onFocus

<dd>

Runs when the date input gets focus.

</dd>

#### onBlur

<dd>

Runs when the date input loses focus.

</dd>
