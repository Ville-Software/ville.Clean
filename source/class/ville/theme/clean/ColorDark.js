/* ************************************************************************

    SQville / Ville Software

   Copyright:
     None

   License:
     MIT

   Authors:
     * Chris Eskew (sqville@gmail.com)

************************************************************************ */

/**
 * Clean Dark color theme (`ville.theme.CleanDark`) — Semantic UI-inspired dark charcoal palette
 * with full key parity against `ville.theme.clean.Color` for Qooxdoo v7.9 & v8.
 */
qx.Theme.define("ville.theme.clean.ColorDark",
{
  colors :
  {
    // main
    "background" : "#161718",
    "light-background" : "#1f2a38",

    // backgrounds
    "background-selected" : "#2b6cb0",
    "background-selected-disabled" : "#34373b",
    "background-selected-dark" : "#22558c",
    "background-disabled" : "#1b1c1d",
    "background-disabled-checked" : "#3a3d42",
    "background-pane" : "#222426",
    "background-invalid" : "#2d1a1b",
    "background-group-item" : "#2b2e31",

    // checkbox
    "checkbox-selected" : "#6694E3",

    // tabview
    "tabview-unselected" : "#5ca4e6",
    "tabview-button-border" : "rgba(255, 255, 255, 0.16)",
    "tabview-label-active-disabled" : "rgba(255, 255, 255, 0.36)",
    "tabviewspacebar-bar-selected" : "#6694E3",
    "tabview-text-normal" : "rgba(255, 255, 255, 0.72)",
    "tabviewspot-button-checked" : "#2e3134",
    "tabviewspot-button-hovered" : "#26292c",

    // combobox
    "combobox-hovered" : "#2b2e31",
    "combobox-item-selected" : "#32363a",

    // list
    "group-item-" : "#222426",

    // text colors
    "link" : "#6ba8ff",
    "group-item" : "#ffffff",

    // scrollbar
    "scrollbar-bright" : "#2b2e31",
    "scrollbar-dark" : "#1d1f21",

    // form
    "button" : "rgba(255, 255, 255, 0.85)",
    "button-border" : "rgba(255, 255, 255, 0.16)",
    "button-border-hovered" : "rgba(255, 255, 255, 0.28)",
    "invalid" : "#f25555",
    "border-invalid" : "rgba(242, 85, 85, 0.55)",

    "button-box-bright" : "#2e3134",
    "button-box-bright-hovered" : "#3b3f43",
    "button-box-dark" : "#24272a",
    "button-box-bright-pressed" : "#1f2225",
    "button-box-bright-checked" : "#2b6cb0",
    "button-box-dark-pressed" : "#1c1e21",
    "border-lead" : "rgba(255, 255, 255, 0.24)",
    "button-text" : "rgba(255, 255, 255, 0.9)",
    "button-text-hovered" : "#ffffff",
    "button-text-pressed" : "#ffffff",
    "button-focus-shadow" : "rgba(77, 163, 255, 0.5)",

    // textfield focus
    "textfield-selected" : "#4da3ff",
    "textfield-selected-darker" : "rgba(255, 255, 255, 0.35)",

    // progressbar
    "progressbar-base" : "#2b2e31",
    "progressbar-gray" : "#70757b",
    "progressbar-complete" : "#2ecc40",
    "progressbar-warning" : "#fbbd08",
    "progressbar-error" : "#f25555",

    // inline vector / CSS icons
    "ville-icon-base" : "rgba(255, 255, 255, 0.9)",
    "ville-arrow-gray" : "rgba(255, 255, 255, 0.72)",
    "ville-arrow-med-gray" : "rgba(255, 255, 255, 0.82)",

    // window
    "window-border" : "rgba(255, 255, 255, 0.2)",
    "window-border-inner" : "#222426",
    "window-minimize-button" : "rgba(255, 255, 255, 0.58)",
    "window-minimize-button-hovered" : "#ffffff",

    // group box
    "white-box-border" : "rgba(255, 255, 255, 0.16)",
    "box-border-blue" : "#4ea1e0",
    "box-border-orange" : "#e89268",
    "box-border-green" : "#48cd4a",

    // shadows
    "shadow" : "rgba(0, 0, 0, 0.55)",
    "shadow-light" : "rgba(0, 0, 0, 0.36)",

    // borders
    "border-main" : "#6694E3",
    "border-light" : "rgba(255, 255, 255, 0.14)",
    "border-light-darker" : "rgba(255, 255, 255, 0.24)",
    "border-light-shadow" : "rgba(0, 0, 0, 0.35)",
    "border-super-light" : "rgba(255, 255, 255, 0.08)",

    // separator
    "border-separator" : "rgba(255, 255, 255, 0.16)",

    // text
    "text-combobox-listitem" : "rgba(255, 255, 255, 0.72)",
    "text" : "rgba(255, 255, 255, 0.9)",
    "text-darker" : "#ffffff",
    "text-disabled" : "rgba(255, 255, 255, 0.38)",
    "text-selected" : "#ffffff",
    "text-placeholder" : "rgba(255, 255, 255, 0.45)",

    // tooltip
    "tooltip" : "#2b2e31",
    "tooltip-text" : "rgba(255, 255, 255, 0.92)",

    // table
    "table-border" : "rgba(255, 255, 255, 0.14)",
    "table-header" : "#1d1f21",
    "table-focus-indicator" : "#6694E3",

    // used in table code
    "table-header-cell" : "#1d1f21",
    "table-row-background-focused-selected" : "#2b6cb0",
    "table-row-background-focused" : "#23364a",
    "table-row-background-selected" : "#22558c",
    "table-row-background-even" : "#1f2022",
    "table-row-background-odd" : "#222426",
    "table-row-selected" : "#ffffff",
    "table-row" : "rgba(255, 255, 255, 0.9)",
    "table-row-line" : "rgba(255, 255, 255, 0.08)",
    "table-column-line" : "rgba(255, 255, 255, 0.08)",

    // used in progressive code
    "progressive-table-header" : "#1d1f21",
    "progressive-table-row-background-even" : "#1f2022",
    "progressive-table-row-background-odd" : "#222426",
    "progressive-progressbar-background" : "#2b2e31",
    "progressive-progressbar-indicator-done" : "#6694E3",
    "progressive-progressbar-indicator-undone" : "#161718",
    "progressive-progressbar-percent-background" : "#2b2e31",
    "progressive-progressbar-percent-text" : "#ffffff"
  }
});
