---
title: Responsive Widgets (PREVIEW)
sidebar_label: Overview
hide_title: true
description: Responsive Widgets build apps that adapt to the screen width. Reference for every widget, grouped by purpose.
---

<!-- vale off -->

<div className="tag-wrapper">
 <h1>Responsive Widgets (PREVIEW)</h1>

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

Responsive Widgets are the widgets you use in a Responsive app. A Responsive app does not use a fixed grid. It arranges widgets in sections, zones, and rows, and adapts the layout to the screen width.

Responsive Widgets are separate from the [classic widgets](/reference/widgets) used in fixed-layout apps. Some have the same name, such as Table or Button, but their properties differ. Use the pages in this section for Responsive apps only.

## Availability

Responsive apps need Appsmith v2.7.3 or later and a Business or Enterprise plan. If you use an earlier version, upgrade Appsmith.

Business trials include Responsive apps. During the trial, the create menu marks **Responsive application** with a **Paid** tag, because you need a paid plan after the trial ends.

Appsmith adds a **Responsive Samples** workspace the next time your instance restarts. You can view and fork the apps in it, but you can't edit them.

## How a Responsive page is laid out

- A **[Section](/reference/responsive-widgets/section)** is a full-width band of the page. Sections stack from top to bottom.
- A **[Zone](/reference/responsive-widgets/zone)** is a column inside a section. A section holds up to four zones side by side. Zone widths are set in twelfths of the section width.
- Inside a zone, widgets stack in rows from top to bottom. A large widget, such as a Table or Chart, takes a row of its own.
- On small screens, zones stack on top of each other.
- Keyboard order follows reading order: sections top to bottom, zones left to right, then rows and widgets.

## Theme

Set a Responsive app's colors, dimensions, font, maximum width, and background in **App settings > Theme**.

An administrator can set one theme for every Responsive app in the organization. To set it, see [Responsive App Theme](/getting-started/setup/instance-configuration/responsive-app-theme). To learn which apps follow it and which values it accepts, see [Organization Theme](/reference/responsive-widgets/organization-theme). When an app follows that theme, the **Theme** settings show the banner **This app uses the organization theme**, and the theme controls are read-only.

- **Customize** switches the app to its own theme. The app keeps the values it shows, and you can then change them.
- **Reset to organization theme** shows when the app uses its own theme and the organization theme is on. It replaces the app's own theme with the organization theme. Appsmith asks you to confirm, and you cannot undo it.

<ZoomImage
  src="/img/responsive-app-theme-app-settings.png"
  alt="Theme in App Settings of a Responsive app, showing the This app uses the organization theme banner, the Customize button, and read-only theme controls"
  caption="An app that follows the organization theme"
/>

Use **Font** to pick **System font** or one of the fonts bundled with Appsmith: Inter, Roboto, Open Sans, Montserrat, Nunito, Raleway, Work Sans, DM Sans, Source Sans 3, or Plus Jakarta Sans.

### Adjust app width and spacing

Three theme settings control how wide a Responsive app is and how much space its widgets take. They apply to the whole app, not to one page or widget.

| Setting | Values | What it changes |
| --- | --- | --- |
| Maximum app width | `UNLIMITED`, `LARGE` (default), or `MEDIUM` | How wide the content can grow. With `LARGE` or `MEDIUM`, the content stops at that width on a wide screen and the rest of the window stays empty. `UNLIMITED` fills the window. |
| Density | `0.8`, `1` (default), or `1.2` | The gaps and padding between and inside sections, zones, and widgets. A lower value packs the layout tighter; a higher value adds space. |
| Sizing | `0.8`, `1` (default), or `1.2` | The size of widgets and text. |

To change them:

1. Open the app in the editor and go to **App settings > Theme**.
2. Change **App max width**, **Density**, or **Sizing**. The canvas updates as you change them.
3. Deploy the app. The deployed app keeps the old values until you deploy.

If the app follows the [organization theme](/reference/responsive-widgets/organization-theme), it shows the organization's values while that theme is turned on. To give one app its own width or spacing, switch the app to its own theme first.

Zones and sections already adapt to the width they get, so making an app wider doesn't need any layout changes. To change the space a single zone takes, change its width in its [Section](/reference/responsive-widgets/section) instead.

#### Apps built with the Appsmith MCP server

When the MCP server builds a Responsive app, the app spec's `theme` can set `density`. The server's theme update tool can't change maximum app width, density, or sizing yet, so change them in the editor as described above.

## Custom styling

Every Responsive Widget except Custom has a **Custom styling** section in the **Style** tab. Use it to change the widget's colors, border, and corners, and to add custom CSS that applies to that widget only. See [Custom styling](/reference/responsive-widgets/custom-styling).

## Widgets

### Layout and containers

[Section](/reference/responsive-widgets/section), [Zone](/reference/responsive-widgets/zone), [Modal](/reference/responsive-widgets/modal), [Sheet](/reference/responsive-widgets/sheet), [Card](/reference/responsive-widgets/card), [Tabs](/reference/responsive-widgets/tabs)

### Text input

[Input](/reference/responsive-widgets/input), [Email Input](/reference/responsive-widgets/email-input), [Password Input](/reference/responsive-widgets/password-input), [Number Input](/reference/responsive-widgets/number-input), [Multiline Input](/reference/responsive-widgets/multiline-input), [Phone Input](/reference/responsive-widgets/phone-input), [Currency Input](/reference/responsive-widgets/currency-input), [Search](/reference/responsive-widgets/search)

### Selection

[Select](/reference/responsive-widgets/select), [ComboBox](/reference/responsive-widgets/combobox), [MultiSelect](/reference/responsive-widgets/multiselect), [Tree Select](/reference/responsive-widgets/tree-select), [Checkbox](/reference/responsive-widgets/checkbox), [Checkbox Group](/reference/responsive-widgets/checkbox-group), [Radio Group](/reference/responsive-widgets/radio-group), [Switch](/reference/responsive-widgets/switch), [Switch Group](/reference/responsive-widgets/switch-group)

### Pickers and ranges

[Slider](/reference/responsive-widgets/slider), [Rating](/reference/responsive-widgets/rating), [ColorPicker](/reference/responsive-widgets/color-picker), [DatePicker](/reference/responsive-widgets/datepicker), [DateRangePicker](/reference/responsive-widgets/date-range-picker)

### Buttons and links

[Button](/reference/responsive-widgets/button), [Icon Button](/reference/responsive-widgets/icon-button), [Menu Button](/reference/responsive-widgets/menu-button), [Inline Buttons](/reference/responsive-widgets/inline-buttons), [Toolbar Buttons](/reference/responsive-widgets/toolbar-buttons), [FAB](/reference/responsive-widgets/fab), [Link](/reference/responsive-widgets/link)

### Text and display

[Heading](/reference/responsive-widgets/heading), [Paragraph](/reference/responsive-widgets/paragraph), [Markdown](/reference/responsive-widgets/markdown), [Code](/reference/responsive-widgets/code), [Divider](/reference/responsive-widgets/divider), [Badge](/reference/responsive-widgets/badge), [Avatar](/reference/responsive-widgets/avatar), [TagGroup](/reference/responsive-widgets/tag-group), [Chip Group](/reference/responsive-widgets/chip-group), [KeyValue](/reference/responsive-widgets/key-value), [Stats](/reference/responsive-widgets/stats), [Progress](/reference/responsive-widgets/progress)

### Media

[Image](/reference/responsive-widgets/image), [Media](/reference/responsive-widgets/media), [Embed](/reference/responsive-widgets/embed), [Carousel](/reference/responsive-widgets/carousel)

### Data

[Table](/reference/responsive-widgets/table), [List](/reference/responsive-widgets/list), [Text List](/reference/responsive-widgets/text-list), [Tree](/reference/responsive-widgets/tree), [Chart](/reference/responsive-widgets/chart), [Map Chart](/reference/responsive-widgets/map-chart)

### Capture, chat, and custom

[File Upload](/reference/responsive-widgets/file-upload), [Signature](/reference/responsive-widgets/signature), [Code Scanner](/reference/responsive-widgets/code-scanner), [Rich Text Editor](/reference/responsive-widgets/rich-text-editor), [Chat](/reference/responsive-widgets/chat), [Custom](/reference/responsive-widgets/custom)
