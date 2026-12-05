import {
  SegoeIcon,
  type SegoeIconName,
  type SegoeIconProps,
} from "./segoe-icon";

function glyph(icon: SegoeIconName) {
  return function FontIcon(props: Omit<SegoeIconProps, "icon">) {
    return <SegoeIcon size={16} {...props} icon={icon} />;
  };
}

// Semantic aliases for the Segoe icon font.
export const Check = glyph("CheckMark");
export const Minus = glyph("Remove");
export const X = glyph("Cancel");
export const ChevronDown = glyph("ChevronDown");
export const ChevronRight = glyph("ChevronRight");
export const ArrowDown = glyph("Down");
export const ArrowUp = glyph("Up");
export const Eye = glyph("View");
export const EyeOff = glyph("Hide");
export const Bold = glyph("Bold");
export const Italic = glyph("Italic");
export const Underline = glyph("Underline");
export const Save = glyph("Save");
export const Copy = glyph("Copy");
export const Code = glyph("Code");
export const FileText = glyph("Document");
export const Search = glyph("Search");
export const Sun = glyph("Brightness");
export const Moon = glyph("QuietHours");
export const Monitor = glyph("TVMonitor");
export const Contrast = glyph("Contrast");
export const Layers = glyph("MapLayers");
export const Palette = glyph("Color");
