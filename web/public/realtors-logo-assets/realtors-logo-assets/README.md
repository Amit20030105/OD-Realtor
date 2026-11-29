# Realtors Logo (Transparent)

The logo has been extracted from the provided image and exported as a transparent PNG, retaining the original green color.

## Files
- `realtors-logo-transparent.png` — ready-to-use transparent logo
- `realtors-logo-transparent-2x.png` — 2x size for higher-resolution display

## React usage
Copy this folder into your React project's `src/assets/` directory, or just copy the PNG file there.

```jsx
import logo from "./assets/realtors-logo-transparent.png";

export default function HeaderLogo() {
  return <img src={logo} alt="Realtors" style={{ width: 180, height: "auto" }} />;
}
```

For Vite/React, the same import pattern works.
