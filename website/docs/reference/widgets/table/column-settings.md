
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Column

You can customize each Table column separately by accessing properties through the gear icon ⚙️ in the Table's properties pane. This includes editing existing column properties, adding new custom columns, rearranging columns, and hiding columns.

<ZoomImage src="/img/col-settings.gif" alt="Display images on Table row selection" caption="" />


## Content properties

These properties are customizable options available in the property pane of the Column settings.

### Column Types

<dd>

This property allows you to select the appropriate column type for your Table data. Each column type serves a specific function and enhances interactivity. The available column types are:


- **Button:** A clickable cell that triggers an onClick event, allowing users to perform actions directly from the Table. The [triggeredRow](/reference/widgets/table#triggeredrow-object) reference property retrieves data from the corresponding row, making it easy to reference that specific entry.

- **Checkbox:** Represents a binary value (True/False) and displays checked and unchecked states. You can interact with this column to toggle values. If the Editable property is enabled, you can modify the state directly. If the Editable property is disabled, selecting the checkbox is not possible.

- **Icon Button**: A button that displays an icon instead of text. You can configure the onClick event to trigger specific actions. The `triggeredRow` reference property retrieves data from the associated row, similar to the Button type.

- **Image**: Displays images by interpreting the cell value as an image source URL or base64 data. If the data is invalid, the cell displays `Invalid Image`.

- **Menu Button**: A set of buttons that expands into a menu when interacted with. You can dynamically add menu items by setting the [Menu items source](/reference/widgets/table/column-settings#menu-items-source-string) to Dynamic, referencing `{{currentRow}}` in the Source Data property for easy integration with the Table's data. 

- **Number**: Designed for numeric data entry, this column type supports inline editing, allowing modification of values directly within the Table. 

- **Plain Text**: Displays readable characters for clear understanding. This column type supports inline editing, allowing direct text updates when the Editable property is enabled.

- **Switch**: A toggle feature that allows you to turn an item on or off, representing binary values. This column type supports inline editing, allowing direct text updates when the Editable property is enabled.

- **URL**: Treats the cell value as a hyperlink, allowing clicks on the cell to open the corresponding URL in a new browser tab. Ensure to include both the domain and suffix of the URL for proper functionality. The cell links `http`, `https`, `mailto`, `tel`, `sms`, and `ftp` URLs, and relative URLs. A value with any other scheme, such as `javascript:` or a desktop app link like `slack://`, shows as plain text.

- **Video**: Displays videos directly within the Table. You can add videos by providing a source file path or URL from supported platforms like YouTube, Facebook, Twitch, and others, enhancing multimedia engagement.

- **Date**: Supports custom formatting options for date and time information. You can format and display the date using the Date Format and Display Format properties. This column type supports inline editing, allowing direct text updates when the Editable property is enabled.

- **Select**: Enables choosing from a predefined list of options. The Options property should be an array of objects. This column type supports inline editing, allowing direct text updates when the Editable property is enabled. See [Select properties](/reference/widgets/table/column-settings#select-properties).

- **HTML:** The HTML column type allows you to display custom UI elements like formatted text, icons, or embedded components by rendering raw HTML content in table cells. You can provide HTML directly from your datasource or use [Computed values](/reference/widgets/table/column-settings#html-formatting) with `{{}}` bindings for multi-line content. For styling, you can use inline styles, as the` <style>` tag is not supported. This column type does not support inline editing or event handling.


</dd>

### Computed value

<dd>

This property allows you to display and manipulate Table data using JavaScript expressions. The `currentRow` property is automatically generated when data is added to the Table, representing the current row's data. 

#### Display value

To display a date of birth in a column named `dob`, use: 

```js
{{currentRow['dob']}}
```

#### Conditional formatting

<dd>

<ZoomImage src="/img/table-col-mr-example.png" alt="Display images on Table row selection" caption="Formatting Column" />

</dd>


If you want to add a prefix like `Mr`. or `Mrs.` to names in the name column based on the `gender` column, you can use a computed value:

```js
{{currentRow.gender === "male" ? "Mr " + currentRow.name : "Mrs " + currentRow.name}}
```

The code uses a ternary operator to add a prefix of `Mr.` or `Mrs.` to the name column based on the value of the gender column in the current row.


<dd>


</dd>

#### HTML Formatting

<ZoomImage src="/img/html-table.png" alt="Display images on Table row selection" caption="HTML Column" />


If you want to display multiple custom tags for order status, order type, and order date, change the column type to HTML and add code like:

```html
{{ 
    `<div style="display: flex; align-items: center; flex-wrap: wrap;">
        <span style="background-color: #4CAF50; color: white; padding: 5px; border-radius: 5px; margin-right: 8px;">${{currentRow.orderStatus}}</span>
        <span style="background-color: #FF9800; color: white; padding: 5px; border-radius: 5px; margin-right: 8px;">Order Type: {{currentRow.orderType}}</span>
        <span style="font-size: 12px; color: #888;">Order Date: {{currentRow.orderDate}}</span>
    </div>`
}}
```



</dd>

#### Currency `string`

<dd>

This property allows you to specify the currency type for the column. You can select from a list of countries and their corresponding currencies. Additionally, by enabling the *JS* option, you can use `ISO 4217` currency codes, which are three-letter codes assigned to each currency for international identification.

</dd>

#### Decimals Allowed `number`

<dd>

This property defines the maximum number of decimal places permitted. You can set it to `0`, `1`, or `2`, depending on the level of precision required for the numeric value. This setting is only applicable when the column type is set to Currency.

</dd>

#### Notation `string`


<dd>

This property determines how the currency is displayed. It offers two options:

- **Standard**: Displays the full currency value (for example, $1,000.00).

- **Compact**: Displays the currency in a shorter format (for example, $1K for 1,000).

This setting is applicable only when the column type is set to Currency.



</dd>


#### Date Format `string`
<dd> 

This property specifies how incoming date data is formatted in the **Computed Value** property. For instance, if the incoming date is in the format `YYYY-MM-DD HH:mm` and matches the **Date Format** property, the date displays correctly. If the formats do not match, the column shows `Invalid date`. This setting applies only when the column type is set to Date.

</dd>


#### Display Format `string`

<dd> 

This property determines how the date appears to the user. For example, if the incoming date is in the format `YYYY-MM-DD` and you want to display it as `DD/MM/YYYY`, the date shows up in the selected format. This setting applies only when the column type is set to Date.

</dd>


### Basic

#### Text

<dd>

This property specifies the label for the column type. For instance, when the column type is set to Button, you can use this property to define the Button's label.

</dd>

#### Menu items source `string`

<dd>

This property allows you to specify the source of the menu items.

Options:

- **Static:** When the Static option is selected, the **Menu Items** property becomes visible, enabling you to add and manage the menu items directly from the UI. Click the ⚙️ gear icon to access the configuration options. For more information, see [Menu Items](/reference/widgets/menu/menu-items).

- **Dynamic:** With the Dynamic source, menu items are populated by binding a query to the **Source data**. To configure the properties of the menu items, click the **Configure Menu Item** button. The menu items do not display until configured using the `currentItem` or `currentIndex` property.

</dd>

#### Source data `array`

<dd>

This property is used to provide the data for dynamic menus. It accepts an array of values that can be defined statically or derived from any query.

*Example*:

```js
{{[
  { "label": "Admin", "value": "admin" },
  { "label": "Editor", "value": "editor" },
  { "label": "Viewer", "value": "viewer" }
]}}
```

Once you have configured the **Source Data**, you need to configure the **Menu items** to display the data. You can reference the menu item using `{{currentItem.label}}` to dynamically populate the menu based on the specified values.



</dd>



#### Configure menu items `string`

<dd>


This property allows you to configure the menu items defined in the **Source Data** property. When you click on the **Configure** button, you can update the styles and label properties.

To display the menu items, you need to set the label property using either [currentItem](/reference/widgets/menu/menu-items#currentitem-object) or [currentIndex](/reference/widgets/menu/menu-items#currentindex-number) to reference the corresponding values.

*Example:*

```js
{{currentItem.label}}
```

<dd>

<ZoomImage src="/img/menu-item-column.png" alt="" caption="" />

</dd>


</dd>

#### Icon

<dd>

This property specifies the icon displayed on the button. You can also use JavaScript to dynamically set the icon. Appsmith uses icons from the [Blueprintjs](https://blueprintjs.com/docs/#icons) library.


</dd>

### General

#### Visible `boolean`

<dd>

This property controls the visibility of the column. If set to false, the entire column is hidden from view in the Table.

</dd>

#### Cell Wrapping `boolean`

<dd>

This property allows the content of the cell to be wrapped, enabling the display of longer text within the cell without overflowing.

</dd>

#### Header Wrapping `boolean`

<dd>

This property allows the column title to wrap onto multiple lines instead of being cut off. When enabled, the title wraps onto as many lines as it needs, and the header row grows taller to fit it. The sort arrow, column menu, edit icon, and resize handle stay in place and aren't pushed below the title.

This property is available for every column type and is turned off by default, so headers display on a single line unless you enable it.

<ZoomImage
  src="/img/table-header-wrapping.png"
  alt="Table with Header Wrapping enabled on a column with a long title"
  caption="Header Wrapping enabled on the Estimated delivery date and shipping window column"
/>

</dd>

#### Editable `boolean`

<dd>

You can enable the **Editable** property by selecting the option in the individual column settings of the Table. By enabling inline editing and marking specific columns as Editable, users can update data directly from the UI by double-clicking on the desired cell.

Additionally, you can control this property conditionally by clicking on JS next to the Editable option. For more information on all the editable properties, including validation, settings, and related events, see [Inline Editing](/reference/widgets/table/editable).

*Example:* To allow only certain users to edit the Table, open the column settings, click JS next to the **Editable** property, and add your code:

```javascript
{{appsmith.user.email === 'john@appsmith.com' ? true : false}}
```

This code checks if the email of the logged-in user is `john@appsmith.com`. If it is, the property is set to `true`, making the column editable. If it is not, the property is set to `false`, keeping the column non-editable.

For more information on setting up queries to edit or add rows using inline editing, see [Edit Table Data Inline.](/reference/widgets/table/inline-editing).



<ZoomImage
  src="/img/new-editable.png" 
  alt=""
  caption=""
/>


</dd>



####  Column Freeze `boolean`

<dd>

This property allows you to freeze or unfreeze a column, keeping it fixed to the left or right of the Table as users scroll horizontally.

</dd>

#### Disabled `boolean`

<dd>

This property disables user input for the column. While the column remains visible, users will not be able to interact or make changes to it.

</dd>


### Select properties

These properties become available only when the column type is set to Select. They enable you to customize the behavior and appearance of the select column


#### Options `array`

<dd>

This property defines the options to be displayed in the select dropdown. It should be provided as an array of objects, where each object contains a `label` and a `value`. 

*Example:* If you want to create a gender selection dropdown, you could define the options as follows:



```js
{{[
  {"label": "Male", "value": "male"},
  {"label": "Female", "value": "female"}
]}}
```



</dd>

#### Placeholder `string`

<dd>

The placeholder is instructional text shown in an input field when it is empty. It indicates what type of information is expected, helping users understand how to fill out the field. 

</dd>

#### Filterable `boolean`

<dd>

This property allows you to add a search bar to the dropdown list, enabling users to quickly find options by typing in the input field. This setting is only available when the column type is set to Select.

</dd>

#### Reset filter text on close `boolean`

<dd>

When enabled, this property clears any text typed in the dropdown's search bar when the dropdown closes. This ensures the input field is empty for future searches when the dropdown is reopened.

</dd>

#### Server Side Filtering `boolean`

<dd> 

This property enables server-side filtering of the dropdown data. When set to `true`, the application sends filter queries to the server based on user input, retrieving only the relevant options. This is beneficial for large datasets, improving performance and reducing loading times by fetching only necessary items as users type. 

</dd>

## Style

Style properties let you customize the appearance of each column, including text alignment, colors, and fonts.

### Text formatting

#### Text size `string`

<dd>

Specifies the size of the text in the column. Options include Small (S), Medium (M), Large (L), and Extra Large (XL).

</dd>

#### Emphasis `string`

<dd>

Specifies the text styling options for the column. You can choose from **Bold**, **Italic**, and **Underline**, and select multiple options if needed to apply different styles.

</dd>

#### Text/Horizontal alignment `string`

<dd>

Controls the horizontal alignment of text/button within the column. Options include **Left**, **Center**, and **Right** alignment. 

</dd>

#### Vertical alignment `string`

<dd>

Sets the vertical alignment of the text/button within the column. Options include **Top**, **Middle**, and **Bottom** alignment. 

</dd>

#### Border Radius
  <dd>
    Allows you to apply rounded corners to cells within the column.
  </dd>
  
  #### Box Shadow
  <dd>
    Adds a shadow effect to the cells in the column, giving them a raised appearance.
  </dd>
  
  #### Button Variant
  <dd>
    Specifies the visual style for buttons in the column, such as primary, secondary, or custom styles.
  </dd>
  
  #### Button Color
  <dd>
    Sets the background color of buttons within the column.
  </dd>
  
  #### Cell Background (Column Color)
  <dd>

You can style each column type from the style property pane, including options to change column color. However, if you need more advanced customization, such as changing Table color/column color, you can use the `currentRow` and `currentIndex` references to create custom color expressions. These expressions enable you to conditionally change color and style of individual cells based on their content, offering more flexibility than simply applying a static style to an entire column.

*Example:* You have a column named `status` that reflects `approved` and `pending` values. You can set the color for these values using the following expression in the **Cell Background** property:

```js
{{currentRow.status === "approved" ? "#22c55e" : "#facc15"}}
```
If you want to keep the same background color for an entire row, you can use the same custom style expression in each column **Cell Background** property.

<ZoomImage src="/img/cell-color.png" alt="Display images on Table row selection" caption="Color Formatting" />



  </dd>

  #### Text Color

  <dd>

This property allows you to define the color of the text displayed in the column. By customizing text color, you can improve readability and emphasize important information for users.

*Example:* To display the status of a project with different colors, you can use the following code:

```js
{{ currentRow.status === "completed" ? "#28a745" : currentRow.status === "in-progress" ? "#ffc107" : "#dc3545" }}
```

  </dd>
  
  #### Image Size

  <dd>

This property adjusts the size of images within an Image column type. You can choose from predefined sizes such as Small, Medium, or Large, ensuring that the images fit well within the layout of the Table without disrupting the overall design.

  </dd>
  




