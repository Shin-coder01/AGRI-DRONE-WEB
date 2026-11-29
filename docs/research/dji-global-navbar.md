# DJI Global Navbar Reference

## Scope

- Source page: https://www.dji.com/global
- Local component: `src/components/Navbar.jsx` and `src/components/Navbar.css`
- Scope is the shared site header and its navigation states.

## Extracted structure and styles

- Source header: `nav#site-header.dui-navbar.site-header.collapsed`
- White 64px header with a centered 1200px content container.
- Brand mark at the left, product and support categories in the middle, utility actions at the right.
- Visible categories include Camera Drones, Handheld, Enterprise, Agriculture, Support, and Where to Buy.
- Desktop category links are 14px, dark, vertically centered, with a 2px underline that fades in on hover.
- Search, account, and store controls use 40px interaction targets.
- The dropdown wrapper starts below the 64px header, spans the viewport, and uses a soft downward shadow with a 300ms transition.
- Source markup marks top-level category links for hover and click interactions.

## AgriDroneWorld adaptation

- Keep AgriDroneWorld's drone mark and React Router destinations; do not copy DJI's logo or assets.
- Use Drones, Reviews, Guides, and Accessories as the product categories.
- Keep Search, Region, and the existing AI or drone-finder action at the right.
- Apply the user's existing MENU typography to navigation labels: DM Mono, uppercase, and the current letter spacing.
- Keep the current full-screen mobile menu and its accessible close/focus behavior.

## Evidence limits

The page HTML and DJI's published header CSS were fetched directly. No source screenshot or interactive browser capture is available in this session, so rendered comparison is limited to the extracted structure, styles, and hover metadata.
