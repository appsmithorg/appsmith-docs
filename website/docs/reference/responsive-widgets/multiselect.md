---
title: MultiSelect (PREVIEW)
sidebar_label: MultiSelect
hide_title: true
description: The MultiSelect widget lets users pick one or more options from a dropdown list.
toc_max_heading_level: 3
---

<!-- vale off -->

<div className="tag-wrapper">
 <h1>MultiSelect (PREVIEW)</h1>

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

The MultiSelect widget shows a dropdown list where users can pick one or more options. The dropdown has a search input to filter the list. Use it when users may choose several values, for example tags or team members.

<ZoomImage src="/img/responsive-widgets/multiselect.png" alt="MultiSelect widget in a Responsive app" caption="MultiSelect widget" />

Widget type: `WDS_MULTI_SELECT_WIDGET`

## Content properties

These properties appear in the **Content** tab of the property pane.

### Data

#### Source Data `array<object>`

<dd>

Takes an array of objects. Each object becomes one option. You can bind data from a query or API with `{{ }}`.

Default value:

```js
[
  { "name": "Blue", "code": "BLUE" },
  { "name": "Green", "code": "GREEN" },
  { "name": "Red", "code": "RED" }
]
```

*Example:*

```js
{{getTags.data}}
```

</dd>

#### Label key `string`

<dd>

Sets the field in **Source Data** that each option shows as its label. Pick a key from the list, or switch to JS to write an expression. The value must be a string or an array of strings, and it cannot be empty. Default: `name`.

</dd>

#### Value key `string`

<dd>

Sets the field in **Source Data** that each option uses as its value. Pick a key from the list, or switch to JS to write an expression. The key must exist in **Source Data**, and the values must be unique. Default: `code`.

</dd>

#### Default selected values `array`

<dd>

Sets the options that are selected when the widget loads. Enter an array of values, a comma-separated string, or an array of objects with `label` and `value` keys. The values must be present in **Source Data** for the options to show as selected. Default: empty.

*Example:*

```js
["BLUE", "RED"]
```

</dd>

### Label

#### Text `string`

<dd>

Sets the label text shown above the dropdown. Default: `Label`.

</dd>

### Search & filters

#### Server side filtering `boolean`

<dd>

Turns on server side filtering. When on, the widget does not filter the options itself. Instead, it updates `filterText` as the user types and runs **onFilterUpdate**. Your query then returns the matching options. The search text also stays when the dropdown closes and opens again. Default: off.

</dd>

#### onFilterUpdate

<dd>

Runs when the filter text changes. The widget waits until the user stops typing for 1000 ms before it updates `filterText`. Shows only when **Server side filtering** is on.

*Example:* bind **Source Data** to `{{searchTags.data}}`, set this event to run `searchTags`, and use `{{MultiSelect1.filterText}}` in the query's filter.

</dd>

### Validations

#### Required `boolean`

<dd>

Makes a selection mandatory. When on and no option is selected, the widget is invalid and shows the message "Please select an option" after the user interacts with it. Default: off.

</dd>

### General

#### Tooltip `string`

<dd>

Shows help text or details next to the label.

</dd>

#### Placeholder `string`

<dd>

Sets the text shown when no option is selected. Default: `Select an item`.

Hidden when **Read only** is on.

</dd>

#### Visible `boolean`

<dd>

Controls whether the widget is visible when the app runs. Default: on.

</dd>

#### Disabled `boolean`

<dd>

Stops users from changing the selection. Default: off.

</dd>

#### Read only `boolean`

<dd>

Shows the selected labels as plain text, separated by commas, like a read-only Input. Users cannot open the list or change the value. An empty field shows a dash. Default: off.

A required field that is empty stays invalid while it is read only, but it shows no error.

Read only changes only what users can do in the widget. It does not protect your data, so keep validating changes in your queries.

</dd>

#### Animate loading `boolean`

<dd>

Shows a loading animation while the widget's data loads. Default: on.

</dd>

#### Allow select all `boolean`

<dd>

Shows a "select all" option in the dropdown. Default: off.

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

Reference properties let you read the widget's state in bindings and code, for example `{{MultiSelect1.isVisible}}`. You cannot set them directly.

#### isVisible `boolean`

<dd>

Shows whether the widget is visible.

*Example:*

```js
{{MultiSelect1.isVisible}}
```

</dd>

#### selectedOptionValues `array`

<dd>

Holds the values of the selected options.

*Example:*

```js
{{MultiSelect1.selectedOptionValues}}
```

</dd>

#### selectedOptionLabels `array`

<dd>

Holds the labels of the selected options.

*Example:*

```js
{{MultiSelect1.selectedOptionLabels}}
```

</dd>

#### isDisabled `boolean`

<dd>

Shows whether the widget is disabled.

*Example:*

```js
{{MultiSelect1.isDisabled}}
```

</dd>

#### isReadOnly `boolean`

<dd>

Shows whether the widget is read only.

*Example:*

```js
{{MultiSelect1.isReadOnly}}
```

</dd>

#### isValid `boolean`

<dd>

Shows whether the widget is valid. It is `false` only when **Required** is on and no option is selected.

*Example:*

```js
{{MultiSelect1.isValid}}
```

</dd>

#### isDirty `boolean`

<dd>

Shows whether the user has changed the selection. It resets to `false` when **Default selected values** changes.

*Example:*

```js
{{MultiSelect1.isDirty}}
```

</dd>

#### options `array<object>`

<dd>

Holds the list of options as `{ label, value }` objects, built from **Source Data**, **Label key**, and **Value key**.

*Example:*

```js
{{MultiSelect1.options}}
```

</dd>

#### filterText `string`

<dd>

Holds the text the user typed into the dropdown's search input. Use it for server side filtering. Default: empty.

*Example:*

```js
{{MultiSelect1.filterText}}
```

</dd>

#### serverSideFiltering `boolean`

<dd>

Shows whether **Server side filtering** is on.

*Example:*

```js
{{MultiSelect1.serverSideFiltering}}
```

</dd>

## Methods

Methods let you change the widget's properties from code, for example in a JS Object.

#### setVisibility (param: boolean): Promise

<dd>

Shows or hides the widget.

*Example:*

```js
MultiSelect1.setVisibility(true)
```

</dd>

#### setDisabled (param: boolean): Promise

<dd>

Turns the disabled state on or off.

*Example:*

```js
MultiSelect1.setDisabled(false)
```

</dd>

#### setReadOnly (param: boolean): Promise

<dd>

Turns **Read only** on or off.

*Example:*

```js
MultiSelect1.setReadOnly(true)
```

</dd>

#### setRequired (param: boolean): Promise

<dd>

Turns the **Required** setting on or off.

*Example:*

```js
MultiSelect1.setRequired(true)
```

</dd>

#### setOptions (param: array): Promise

<dd>

Sets the list of options.

*Example:*

```js
MultiSelect1.setOptions([{ label: "Blue", value: "BLUE" }, { label: "Red", value: "RED" }])
```

</dd>

#### setSelectedOption (param: array): Promise

<dd>

Sets the selected options by their values.

*Example:*

```js
MultiSelect1.setSelectedOption(["BLUE", "RED"])
```

</dd>

## Events

#### onSelectionChange

<dd>

Runs when the user changes the selected options.

</dd>

#### onFilterUpdate

<dd>

Runs when the search text changes and **Server side filtering** is on. You set it in the **Search & filters** section.

</dd>

#### onDropdownOpen

<dd>

Runs when the dropdown opens.

</dd>

#### onDropdownClose

<dd>

Runs when the dropdown closes.

</dd>
