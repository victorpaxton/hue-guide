// NativeWind 5 ships className prop types but no stylesheet module declaration,
// so the side-effect `import "../global.css"` in app/_layout.tsx needs this.
declare module "*.css";
