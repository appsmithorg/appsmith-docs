---
title: File Upload (PREVIEW)
sidebar_label: File Upload
hide_title: true
description: The File Upload widget lets users pick files from their device with a button or a drag-and-drop zone.
toc_max_heading_level: 3
---

<!-- vale off -->

<div className="tag-wrapper">
 <h1>File Upload (PREVIEW)</h1>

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

The File Upload widget lets users pick files from their device. It shows as a button or as a drag-and-drop zone. The selected files are in the `files` reference property, so you can send them to an API or storage service from a query.

Widget type: `WDS_FILE_UPLOAD_WIDGET`

<ZoomImage src="/img/responsive-widgets/file-upload.png" alt="File Upload widget in a Responsive app" caption="File Upload widget" />

## Content properties

These properties appear in the **Content** tab of the property pane.

### Data

#### Allowed file types `array`

<dd>

Limits the types of files users can pick. This check and **Max file size** run in the browser only, and users can get around them. Check file type and size again in your query or backend. You can pick more than one type. Options:

- **Any File**: `*`
- **Images**: `image/*`
- **Videos**: `video/*`
- **Audio**: `audio/*`
- **Text**: `text/*`
- **MS Word**: `.doc`
- **JPEG**: `image/jpeg`
- **PNG**: `.png`

Default: `[]`.

*Example:*

```js
{{["image/*", ".png"]}}
```

</dd>

#### Data format `string`

<dd>

Sets the format of the file data in `files[].data`. Default: **Base64**. You cannot bind this property. Options:

- **Base64**
- **Binary**
- **Text**
- **Array of Objects (CSV, XLS(X), JSON, TSV)**: reads table files as an array of rows. Other file types get an empty value. Large files used in widgets can slow down the app.

</dd>

#### Infer data-types from CSV `boolean`

<dd>

Tries to find the best data type for each value in a CSV file. Default: on. Shows only when **Data format** is **Array of Objects (CSV, XLS(X), JSON, TSV)**.

</dd>

#### Max no. of files `number`

<dd>

Sets how many files users can pick at once. Default: `1`.

</dd>

### Label

#### Text `string`

<dd>

Sets the label of the upload button. Default: `Select Files`.

</dd>

### Validation

#### Required `boolean`

<dd>

Makes it required to pick at least one file. Default: off.

</dd>

#### Max file size(Mb) `number`

<dd>

Sets the largest allowed size of each file, in MB. Takes a value from 1 to 200. Default: `5`.

</dd>

### General

#### Visible `boolean`

<dd>

Controls whether the widget is visible. Default: on.

</dd>

#### Disabled `boolean`

<dd>

Stops users from picking files. Default: off.

</dd>

#### Read only `boolean`

<dd>

Shows the list of selected files but stops users from adding or removing files. The upload button, the drop zone, and the rejected-file messages are hidden. When there are no files, the widget shows `No files`. Default: off.

Read only changes only what users can do in the widget. It does not protect your data, so keep validating changes in your queries.

</dd>

#### Animate loading `boolean`

<dd>

Controls the loading animation of the widget. Default: on.

</dd>

### Events

#### onFilesSelected

<dd>

Sets the action that runs when a user picks files. See [Events](#events).

</dd>

## Style properties

These properties appear in the **Style** tab of the property pane.

### Appearance

#### Variant `string`

<dd>

Sets how the widget looks. Options: **Button** (default) or **Drop zone**. You cannot bind this property.

Values: `button`, `dropzone`.

</dd>

### Custom styling

These settings are in the **Custom styling** section, at the end of the **Style** tab. An empty setting uses the theme value. For theme colors, dark mode, and the rules for custom CSS, see [Custom styling](/reference/responsive-widgets/custom-styling).

#### Accent color `string`

<dd>

Builds the hover, pressed, focus, and text colors of this widget from one color, in light and dark mode. Lists and menus that the widget opens use them too. Empty means the accent of the nearest container that sets one, or the theme accent.

</dd>

#### Custom CSS `string`

<dd>

Adds plain CSS to this widget. Rules apply only inside the widget, and `&` is the widget itself. You cannot bind this property.

</dd>

## Reference properties

Reference properties let you read the widget's state in bindings and code, for example `{{FileUpload1.isVisible}}`. You cannot set them directly.

#### files `array`

<dd>

Holds the selected files. Each file is an object with `id`, `name`, `type`, `size`, `data`, and `dataFormat`.

*Example:*

```js
{{FileUpload1.files[0].data}}
```

</dd>

#### isValid `boolean`

<dd>

Shows whether the widget is valid. If **Required** is on, it is `true` only when at least one file is selected.

*Example:*

```js
{{FileUpload1.isValid}}
```

</dd>

#### isDirty `boolean`

<dd>

Shows whether the user has picked files since the widget loaded.

*Example:*

```js
{{FileUpload1.isDirty}}
```

</dd>

#### isVisible `boolean`

<dd>

Shows whether the widget is visible.

*Example:*

```js
{{FileUpload1.isVisible}}
```

</dd>

#### isDisabled `boolean`

<dd>

Shows whether the widget is disabled.

*Example:*

```js
{{FileUpload1.isDisabled}}
```

</dd>

#### isReadOnly `boolean`

<dd>

Shows whether the widget is read only.

*Example:*

```js
{{FileUpload1.isReadOnly}}
```

</dd>

## Methods

Methods let you change the widget's properties from code, for example in a JS Object.

You cannot set files from code. Users must pick files themselves. To clear the selection, use `resetWidget("FileUpload1")`.

#### setVisibility (param: boolean): Promise

<dd>

Shows or hides the widget.

*Example:*

```js
FileUpload1.setVisibility(false)
```

</dd>

#### setDisabled (param: boolean): Promise

<dd>

Turns the widget on or off.

*Example:*

```js
FileUpload1.setDisabled(true)
```

</dd>

#### setReadOnly (param: boolean): Promise

<dd>

Turns **Read only** on or off.

*Example:*

```js
FileUpload1.setReadOnly(true)
```

</dd>

## Events

#### onFilesSelected

<dd>

Runs when a user picks files. Read the files in `{{FileUpload1.files}}`, and upload them from this action.

</dd>
